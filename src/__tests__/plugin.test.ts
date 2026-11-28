import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import { describe, expect, it, vi } from 'vitest';
import type { CanonicalPatchOp, CommandRegistration, HostContext, WorldMutateView } from '../alid-types';
import { CHART_CAPABILITIES, getChartCapabilities } from '../capabilities';
import { parseDelimitedText, parsePasteGrid, specToTable, tableToCsv, tableToSpec } from '../data-bridge';
import { CHART_ASPECT_ID, EXTENSION_ID, INSPECTOR_PANEL_ID, createPackageManifest } from '../manifest';
import { resolveKiceChartProps } from '../model';
import { KICE_PRESETS } from '../presets';
import { planKiceChartChanges } from '../tools';
// @ts-expect-error ESM script module without d.ts
import { validateConfig, validateRange } from '../../scripts/validate-config.mjs';
// @ts-expect-error Built single-file distribution bundle verified by tests
import builtPlugin from '../../dist/plugin.js';

const manifest = JSON.parse(await readFile(new URL('../../alid.extension.json', import.meta.url), 'utf8'));
const config = JSON.parse(await readFile(new URL('../../extension.json', import.meta.url), 'utf8'));
const aspect = builtPlugin.aspects[0];
const geometry = { x: 24, y: 32, width: 460, height: 280, rotation: 0.25 };

describe('alid install manifest & config contract', () => {
  it('committed alid.extension.json matches and SHA-256 hashes dist/plugin.js', async () => {
    expect(manifest.apiVersion).toBe(2);
    expect(manifest.id).toBe(builtPlugin.id);
    expect(manifest.id).toBe(EXTENSION_ID);
    for (const key of ['version', 'engine', 'dependencies', 'optionalDependencies', 'conflicts', 'provides']) {
      expect(manifest[key]).toEqual(builtPlugin[key]);
    }
    expect(manifest.provides.aspects).toEqual([CHART_ASPECT_ID]);
    expect(manifest.aspectIds).toEqual(builtPlugin.aspects.map((a: { id: string }) => a.id));
    expect(manifest.entry).toBe('dist/plugin.js');

    const bundleBytes = await readFile(new URL('../../dist/plugin.js', import.meta.url));
    expect(manifest.sha256).toBe(createHash('sha256').update(bundleBytes).digest('hex'));
  });

  it('validates strict SemVer ranges and rejects unsafe extension configs', () => {
    expect(createPackageManifest(validateConfig({ ...config, id: 'custom.exam-charts' })).provides.aspects).toEqual([
      'custom.exam-charts.chart',
    ]);
    for (const badId of ['core.override', 'computed.override', 'script.override', 'a.__proto__']) {
      expect(() => validateConfig({ ...config, id: badId })).toThrow();
    }
    for (const badVer of ['01.0.0', '1.0', '1.0.0-beta.1']) {
      expect(() => validateConfig({ ...config, version: badVer })).toThrow();
    }
    for (const okRange of ['*', '^0.1.1', '~1.2.3', '>=0.1.0 <0.2.0', '^0.1.0 || ^1.0.0']) {
      expect(() => validateRange(okRange)).not.toThrow();
    }
    for (const badRange of ['', '1.0.0-beta', 'latest', '1.0.0 - 2.0.0']) {
      expect(() => validateRange(badRange)).toThrow();
    }
  });
});

describe('built plugin activation, commands, and disposal', () => {
  it('registers commands & workspace tools without mutating document on activate, creates explicitly, and cleans up on dispose', async () => {
    const registeredCommands = new Map<string, CommandRegistration>();
    const registeredTools = new Map<string, { execute: (i: Record<string, unknown>) => Promise<unknown> }>();
    let unregisteredCmds = 0;
    let unregisteredTools = 0;
    let createdReq: Record<string, unknown> | undefined;
    const entities = new Map<string, Record<string, Record<string, unknown>>>();

    const world: WorldMutateView = {
      getCanonical: (id, asp) => entities.get(id)?.[asp],
      listEntityIds: () => entities.keys(),
      isAlive: id => entities.has(id),
      exportCanonicalSnapshot: () => Object.fromEntries(entities.entries()),
      patchCanonical: (id, asp, patch) => {
        const cur = entities.get(id) ?? {};
        cur[asp] = { ...(cur[asp] ?? {}), ...patch };
        entities.set(id, cur);
      },
    };

    const host: HostContext = {
      world,
      services: {
        get: (name: string) => {
          if (name === 'canvas.creation') {
            return {
              create: (req: Record<string, unknown>) => {
                createdReq = req;
                const id = 'kice-chart-1';
                entities.set(id, {
                  'core.transform': { x: req.x ?? 80, y: req.y ?? 80, rotation: 0 },
                  'core.bounds': { width: req.width, height: req.height },
                  ...(req.aspects as Record<string, Record<string, unknown>>),
                });
                return id;
              },
            };
          }
          if (name === 'canvas.active-tool-surface') {
            return { get: () => ({ selection: { getSelection: () => [...entities.keys()] } }) };
          }
          if (name === 'workspace.tools') {
            return {
              register: (spec: { id: string; execute: (i: Record<string, unknown>) => Promise<unknown> }) => {
                registeredTools.set(spec.id, spec);
                return () => {
                  unregisteredTools++;
                };
              },
              registerDescriptor: () => () => {
                unregisteredTools++;
              },
              prepareChange: (ops: CanonicalPatchOp[]) => ({ proposal: ops }),
            };
          }
          return undefined;
        },
      } as HostContext['services'],
      commands: {
        register: (cmd: CommandRegistration) => {
          if (!cmd.id.includes(':') || !cmd.title || !cmd.summary || typeof cmd.run !== 'function') {
            throw new Error('Commands require a SymbolId, title, summary, and implementation.');
          }
          registeredCommands.set(cmd.id, cmd);
          return () => {
            unregisteredCmds++;
          };
        },
      },
    };

    const { api, dispose } = builtPlugin.activate(host);

    // Activation must NOT mutate the document
    expect(createdReq).toBeUndefined();
    expect(entities.size).toBe(0);
    expect([...registeredCommands.keys()]).toEqual(manifest.capabilities.commands);

    // Explicit creation via command
    const createdId = registeredCommands.get(`${EXTENSION_ID}:insert-chart`)!.run({ presetId: 'line-wave-periodic' });
    expect(createdId).toBe('kice-chart-1');
    expect(createdReq).toBeDefined();
    expect(Object.hasOwn(createdReq!.aspects as Record<string, unknown>, 'core.transform')).toBe(false);

    // Workspace tools: catalog, search, validate, plan-changes
    const cat = (await registeredTools.get(`${EXTENSION_ID}:catalog`)!.execute({})) as { presets: unknown[]; taxonomyCount: number };
    expect(cat.presets.length).toBe(KICE_PRESETS.length);
    expect(cat.taxonomyCount).toBe(35);

    const found = (await registeredTools.get(`${EXTENSION_ID}:search`)!.execute({})) as { total: number };
    expect(found.total).toBe(1);

    const planned = (await registeredTools.get(`${EXTENSION_ID}:plan-changes`)!.execute({
      actions: JSON.stringify([{ action: 'create', id: 'c1', patch: { chartType: 'kice-phase' } }]),
    })) as { proposal: CanonicalPatchOp[] };
    expect(planned.proposal.length).toBe(3);

    // Disposal is idempotent and guards stale API calls
    dispose();
    dispose();
    expect(unregisteredCmds).toBe(manifest.capabilities.commands.length);
    expect(unregisteredTools).toBe(5);
    expect(() => api.insertChart()).toThrow(/비활성화/);
  });

  it('toolbar shelf, inspector controls, and workbench studio panels satisfy alid WorkbenchRegistry validation', () => {
    const shelf = builtPlugin.ui.controls[0];
    expect(shelf.placement).toBe('tool-shelf');
    expect(shelf.requiresSelection).toBe(false);
    expect(shelf.commandSymbol).toBe(`${EXTENSION_ID}:insert-chart`);

    for (const control of aspect.ui.controls) {
      if (control.field) {
        expect(Object.hasOwn(aspect.defaults, control.field)).toBe(true);
      }
    }

    // Verify exact alid kernel validateWorkbenchUi panel contract
    for (const panel of [...builtPlugin.ui.panels, ...aspect.ui.panels]) {
      expect(typeof panel.panelId).toBe('string');
      expect(panel.panelId.includes('.')).toBe(true);
      expect(typeof panel.title).toBe('string');
      expect(panel.title.length).toBeGreaterThan(0);
      expect(['left', 'right', 'bottom']).toContain(panel.defaultZone);
      expect(typeof panel.mount).toBe('function');
      if (panel.navigation) {
        expect(['document', 'application']).toContain(panel.navigation.group);
      }
    }
  });
});

describe('pure derive, offscreen SVG rendering, DOM mounting, and security escaping', () => {
  it('derive reads only declared canonical inputs and returns finite geometry for invalid bounds', () => {
    const reads: [string, string][] = [];
    const transform = Object.freeze({ x: 24, y: 32, rotation: 0.25 });
    const bounds = Object.freeze({ width: 460, height: 280 });
    const derived = aspect.derive(aspect.defaults, 'c-1', {
      getCanonical(id: string, name: string) {
        reads.push([id, name]);
        return name === 'core.transform' ? transform : bounds;
      },
    });
    expect(derived).toEqual(geometry);
    expect(reads).toEqual([
      ['c-1', 'core.transform'],
      ['c-1', 'core.bounds'],
    ]);
    expect(Object.hasOwn(derived, 'zOrder')).toBe(false);

    const fallback = aspect.derive(aspect.defaults, 'c-bad', {
      getCanonical: () => ({ x: Infinity, y: NaN, rotation: Infinity, width: -10, height: NaN }),
    });
    expect(fallback.x).toBe(0);
    expect(fallback.y).toBe(0);
    expect(fallback.rotation).toBe(0);
    expect(fallback.width).toBeGreaterThanOrEqual(160);
    expect(fallback.height).toBeGreaterThanOrEqual(120);
  });

  it('renders clean offscreen publication SVG for all 26 presets and safely escapes malicious text & colors', () => {
    for (const preset of KICE_PRESETS) {
      const props = {
        ...aspect.defaults,
        chartType: preset.type,
        presetId: preset.id,
        title: preset.spec.title ?? '',
        caption: preset.spec.caption ?? '',
        source: preset.spec.source ?? '',
        specJson: JSON.stringify(preset.spec),
      };
      const out = aspect.renderSvg(props, geometry, preset.id);
      expect(Object.keys(out)).toEqual(['svg']);
      expect(out.svg, preset.id).toContain('<svg ');
      expect(out.svg, preset.id).toContain(`data-kice-chart-type="${preset.type}"`);
    }

    const malicious = {
      ...aspect.defaults,
      title: '"><script>alert(1)</script>',
      caption: '<img src=x onerror=alert(1)>',
      backgroundColor: 'url(https://evil.invalid/track)',
    };
    const safeOut = aspect.renderSvg(malicious, geometry, 'xss-test');
    expect(safeOut.svg).toContain('&lt;script&gt;');
    expect(safeOut.svg).not.toContain('<script>');
    expect(safeOut.svg).not.toContain('evil.invalid');
    expect(safeOut.svg).toMatch(/translate\(24,32\) rotate\(/);
  });

  it('mounts both print SVG mode (no DOM) and interactive React mode (JSDOM) cleanly', async () => {
    const fakeHost = { innerHTML: '' };
    const cleanupStatic = aspect.renderDom(fakeHost, { ...aspect.defaults, renderMode: 'print' }, geometry, 'static-1');
    expect(fakeHost.innerHTML).toContain('<svg ');
    cleanupStatic();
    expect(fakeHost.innerHTML).toBe('');

    const dom = new JSDOM('<!doctype html><html><head></head><body><div id="host"></div></body></html>');
    vi.stubGlobal('window', dom.window);
    vi.stubGlobal('document', dom.window.document);
    try {
      const hostEl = dom.window.document.getElementById('host')!;
      const cleanupInteractive = aspect.renderDom(
        hostEl,
        { ...aspect.defaults, renderMode: 'interactive', animate: false },
        geometry,
        'interactive-1',
      );
      await new Promise(resolve => setTimeout(resolve, 25));
      expect(hostEl.querySelector('[data-role="kice-chart-mount"]')).not.toBeNull();
      expect(hostEl.querySelector('svg.kc-svg')).not.toBeNull();
      cleanupInteractive();
      await new Promise(resolve => setTimeout(resolve, 15));
    } finally {
      vi.unstubAllGlobals();
      dom.window.close();
    }
  });

  it('planKiceChartChanges validates actions and never mutates the world', () => {
    const world = { getCanonical: () => undefined, exportCanonicalSnapshot: () => ({}) };
    const ops = planKiceChartChanges(world, [
      { action: 'create', id: 'bar1', x: 100, y: 120, patch: { chartType: 'kice-bar', title: '테스트', colorScheme: 'dark' } },
      { action: 'move', id: 'bar1', x: 200, y: 240, width: 520, height: 320 },
    ]);
    expect(ops.length).toBe(5);
    expect(() => planKiceChartChanges(world, [])).toThrow(/INVALID_INPUT/);
    expect(() => planKiceChartChanges(world, [{ action: 'delete', id: 'missing' }])).toThrow(/INVALID_INPUT/);
  });

  it('supports dark mode and all detailed graphic inspector overrides cleanly', () => {
    const darkResolved = resolveKiceChartProps({
      ...aspect.defaults,
      colorScheme: 'dark',
      fontScale: 1.25,
      dataStrokeWidth: 2.6,
      frameStrokeWidth: 1.4,
      frameStyle: 'axes',
      showGrid: 'on',
      gridDash: 'fine',
      tickDir: 'out',
      legendPosition: 'bottom',
      xAxisLabel: '연도',
      xUnit: '년',
      yAxisLabel: '비율',
      yUnit: '%',
      barOrientation: 'horizontal',
      barLayout: 'stacked',
      barWidthRatio: 0.7,
      showValues: true,
      animationDuration: 1200,
      animationEasing: 'easeOut',
    });

    expect(darkResolved.colorScheme).toBe('dark');
    expect(darkResolved.backgroundColor).toBe('#151619');
    expect(darkResolved.animationDuration).toBe(1200);
    expect(darkResolved.animationEasing).toBe('easeOut');
    const barSpec = darkResolved.spec as {
      orientation?: string;
      layout?: string;
      showValues?: boolean;
      barWidthRatio?: number;
      frame?: string;
      theme?: { ink?: string; paper?: string; gridDash?: string; stroke?: { dataLine?: number; frame?: number } };
      xAxis?: { label?: string; unit?: string; grid?: boolean; tickDir?: string };
      yAxis?: { label?: string; unit?: string };
      legend?: { position?: string };
    };
    expect(barSpec.orientation).toBe('horizontal');
    expect(barSpec.layout).toBe('stacked');
    expect(barSpec.showValues).toBe(true);
    expect(barSpec.barWidthRatio).toBe(0.7);
    expect(barSpec.frame).toBe('axes');
    expect(barSpec.theme?.ink).toBe('#F4F4F5');
    expect(barSpec.theme?.paper).toBe('#151619');
    expect(barSpec.theme?.gridDash).toBe('2.5 2');
    expect(barSpec.theme?.stroke?.dataLine).toBe(2.6);
    expect(barSpec.theme?.stroke?.frame).toBe(1.4);
    expect(barSpec.xAxis?.label).toBe('연도');
    expect(barSpec.xAxis?.unit).toBe('년');
    expect(barSpec.xAxis?.grid).toBe(true);
    expect(barSpec.xAxis?.tickDir).toBe('out');
    expect(barSpec.yAxis?.label).toBe('비율');
    expect(barSpec.yAxis?.unit).toBe('%');
    expect(barSpec.legend?.position).toBe('bottom');

    const darkSvg = aspect.renderSvg({ ...aspect.defaults, colorScheme: 'dark' }, geometry, 'dark-1');
    expect(darkSvg.svg).toContain('data-kice-color-scheme="dark"');
    expect(darkSvg.svg).toContain('#151619');
    expect(darkSvg.svg).toContain('#F4F4F5');
  });

  it('converts specs to/from Excel tables, CSV, and Excel TSV clipboard grids', () => {
    const barPreset = KICE_PRESETS.find(p => p.type === 'kice-bar')!;
    const table = specToTable(barPreset.spec);
    expect(table.editable).toBe(true);
    expect(table.canAddColumns).toBe(true);
    expect(table.rows.length).toBeGreaterThan(0);

    // Roundtrip CSV
    const csv = tableToCsv(table);
    const parsedCsv = parseDelimitedText(csv);
    expect(parsedCsv.ok).toBe(true);
    if (parsedCsv.ok) {
      expect(parsedCsv.columns).toEqual(table.columns);
      expect(parsedCsv.rows).toEqual(table.rows);
    }

    // Excel TSV import
    const tsv = '범주\tA국\tB국\n2020\t40\t60\n2025\t55\t45';
    const parsedTsv = parseDelimitedText(tsv);
    expect(parsedTsv.ok).toBe(true);
    if (parsedTsv.ok) {
      const updated = tableToSpec(barPreset.spec, {
        ...table,
        columns: parsedTsv.columns,
        rows: parsedTsv.rows,
      });
      expect(updated.type).toBe('kice-bar');
      if (updated.type === 'kice-bar') {
        expect(updated.categories).toEqual(['2020', '2025']);
        expect(updated.series[0]?.label).toBe('A국');
        expect(updated.series[0]?.values).toEqual([40, 55]);
        expect(updated.series[1]?.values).toEqual([60, 45]);
      }
    }

    // Multi-cell Excel clipboard paste grid
    expect(parsePasteGrid('10\t20\n30\t40')).toEqual([
      ['10', '20'],
      ['30', '40'],
    ]);
  });

  it('reflows chart width & height dynamically when the frame is resized', async () => {
    const wide = { x: 0, y: 0, width: 680, height: 410, rotation: 0 };
    const compact = { x: 0, y: 0, width: 280, height: 190, rotation: 0 };

    for (const preset of KICE_PRESETS) {
      const props = {
        ...aspect.defaults,
        chartType: preset.type,
        presetId: preset.id,
        specJson: JSON.stringify(preset.spec),
      };
      const outWide = aspect.renderSvg(props, wide, `wide-${preset.id}`);
      const outCompact = aspect.renderSvg(props, compact, `compact-${preset.id}`);
      expect(outWide.svg, `${preset.id} wide`).toContain('viewBox="0 0 680 410"');
      expect(outCompact.svg, `${preset.id} compact`).toContain('viewBox="0 0 280 190"');
    }

    // Interactive DOM mount updates live SVG viewBox across frame resize without remounting
    const dom = new JSDOM('<!doctype html><html><head></head><body><div id="host"></div></body></html>');
    vi.stubGlobal('window', dom.window);
    vi.stubGlobal('document', dom.window.document);
    try {
      const hostEl = dom.window.document.getElementById('host')!;
      const cleanup1 = aspect.renderDom(hostEl, { ...aspect.defaults, animate: false }, compact, 'resize-live');
      await new Promise(resolve => setTimeout(resolve, 25));
      expect(hostEl.querySelector('svg.kc-svg')?.getAttribute('viewBox')).toBe('0 0 280 190');

      const cleanup2 = aspect.renderDom(hostEl, { ...aspect.defaults, animate: false }, wide, 'resize-live');
      await new Promise(resolve => setTimeout(resolve, 25));
      expect(hostEl.querySelector('svg.kc-svg')?.getAttribute('viewBox')).toBe('0 0 680 410');

      cleanup1();
      cleanup2();
      await new Promise(resolve => setTimeout(resolve, 15));
    } finally {
      vi.unstubAllGlobals();
      dom.window.close();
    }
  });

  it('mounts embedded inspectorFor panel with type-aware dynamic section visibility across chart types', async () => {
    expect(Object.keys(CHART_CAPABILITIES).length).toBe(23);
    const inspectorPanel = aspect.ui.panels.find((p: { panelId: string }) => p.panelId === INSPECTOR_PANEL_ID);
    expect(inspectorPanel).toBeDefined();
    expect(inspectorPanel.inspectorFor).toBe(CHART_ASPECT_ID);
    expect(inspectorPanel.navigation).toBeUndefined();

    const dom = new JSDOM('<!doctype html><html><head></head><body><div id="insp"></div></body></html>');
    vi.stubGlobal('window', dom.window);
    vi.stubGlobal('document', dom.window.document);
    try {
      const mountAndRead = async (chartType: string) => {
        const preset = KICE_PRESETS.find(p => p.type === chartType)!;
        const props = {
          ...aspect.defaults,
          chartType: preset.type,
          presetId: preset.id,
          specJson: JSON.stringify(preset.spec),
        };
        const hostEl = dom.window.document.getElementById('insp')!;
        hostEl.innerHTML = '';
        const cleanup = inspectorPanel.mount(hostEl, {
          world: { getCanonical: (id: string, a: string) => (id === 'e1' && a === CHART_ASPECT_ID ? props : undefined) },
          getSelectedIds: () => ['e1'],
          executeCommand: async () => {},
        });
        await new Promise(resolve => setTimeout(resolve, 25));
        const text = hostEl.textContent ?? '';
        cleanup();
        await new Promise(resolve => setTimeout(resolve, 15));
        return text;
      };

      const barText = await mountAndRead('kice-bar');
      expect(barText).toContain(getChartCapabilities('kice-bar').specificSectionTitle);
      expect(barText).toContain('축 세부 설정');
      expect(barText).toContain('프레임·격자·범례');
      expect(barText).toContain('주석·보조선');
      expect(barText).not.toContain('원·도넛 세부 설정');

      const pieText = await mountAndRead('kice-pie');
      expect(pieText).toContain('원·도넛 세부 설정');
      expect(pieText).toContain('범례 설정');
      expect(pieText).not.toContain('축 세부 설정');
      expect(pieText).not.toContain('주석·보조선');
      expect(pieText).not.toContain('막대 세부 설정');

      const energyText = await mountAndRead('kice-energy-level');
      expect(energyText).toContain('준위·전이 세부 설정');
      expect(energyText).not.toContain('축 세부 설정');
      expect(energyText).not.toContain('프레임·격자·범례');

      const tableText = await mountAndRead('kice-table');
      expect(tableText).toContain('자료 표 서체·행 높이');
      expect(tableText).not.toContain('애니메이션·인터랙션');
      expect(tableText).not.toContain('축 세부 설정');
    } finally {
      vi.unstubAllGlobals();
      dom.window.close();
    }
  });
});
