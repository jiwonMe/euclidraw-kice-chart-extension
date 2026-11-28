import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import { describe, expect, it, vi } from 'vitest';
import type { CanonicalPatchOp, CommandRegistration, HostContext, WorldMutateView } from '../alid-types';
import { CHART_ASPECT_ID, EXTENSION_ID, createPackageManifest } from '../manifest';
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
      { action: 'create', id: 'bar1', x: 100, y: 120, patch: { chartType: 'kice-bar', title: '테스트' } },
      { action: 'move', id: 'bar1', x: 200, y: 240, width: 520, height: 320 },
    ]);
    expect(ops.length).toBe(5);
    expect(() => planKiceChartChanges(world, [])).toThrow(/INVALID_INPUT/);
    expect(() => planKiceChartChanges(world, [{ action: 'delete', id: 'missing' }])).toThrow(/INVALID_INPUT/);
  });
});
