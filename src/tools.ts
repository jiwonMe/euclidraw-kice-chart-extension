import { KICE_CHART_TYPES, KICE_TAXONOMY, validateKiceSpec, type KiceChartSpec } from 'kice-chart';
import type { CanonicalPatchOp, HostContext, WorldReadView } from './alid-types';
import { CHART_ASPECT_ID, EXTENSION_ID } from './manifest';
import {
  CHART_DEFAULTS,
  createPropsFromPreset,
  DEFAULT_CHART_HEIGHT,
  DEFAULT_CHART_WIDTH,
  KICE_TYPE_SET,
  MIN_CHART_HEIGHT,
  MIN_CHART_WIDTH,
  normalizeChartType,
  normalizeColorScheme,
  normalizeEasing,
  normalizeRenderMode,
  normalizeThemePreset,
  resolveKiceChartProps,
  sanitizeBackgroundColor,
  type KiceChartAspectProps,
} from './model';
import { findDefaultPresetForType, findPresetById, KICE_FAMILIES, KICE_PRESETS } from './presets';

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

export interface PlannedAction {
  action: 'create' | 'update' | 'move' | 'delete';
  id?: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  patch?: Record<string, unknown>;
}

function sanitizePatch(rawPatch: unknown, existing: Partial<KiceChartAspectProps> = CHART_DEFAULTS): Partial<KiceChartAspectProps> {
  if (!isPlainObject(rawPatch)) {
    throw new Error('INVALID_INPUT: patch must be a JSON object');
  }
  const clean: Partial<KiceChartAspectProps> = {};

  if (rawPatch.presetId !== undefined) {
    if (typeof rawPatch.presetId !== 'string') throw new Error('INVALID_INPUT: presetId must be a string');
    const preset = findPresetById(rawPatch.presetId);
    if (!preset) throw new Error(`INVALID_INPUT: unknown presetId "${rawPatch.presetId}"`);
    Object.assign(clean, createPropsFromPreset(preset));
  }

  if (rawPatch.chartType !== undefined) {
    if (typeof rawPatch.chartType !== 'string' || !KICE_TYPE_SET.has(rawPatch.chartType)) {
      throw new Error(`INVALID_INPUT: unsupported chartType "${String(rawPatch.chartType)}"`);
    }
    clean.chartType = rawPatch.chartType as KiceChartSpec['type'];
  }

  if (rawPatch.spec !== undefined || rawPatch.specJson !== undefined) {
    const rawSpec = rawPatch.spec !== undefined ? rawPatch.spec : JSON.parse(String(rawPatch.specJson));
    const check = validateKiceSpec(rawSpec);
    if (!check.valid) {
      throw new Error(`INVALID_INPUT: invalid KiceChartSpec (${check.errors.map(e => `${e.path}: ${e.message}`).join('; ')})`);
    }
    const typed = rawSpec as KiceChartSpec;
    clean.chartType = typed.type;
    clean.specJson = JSON.stringify(typed, null, 2);
    if (typed.title !== undefined && rawPatch.title === undefined) clean.title = typed.title;
    if (typed.caption !== undefined && rawPatch.caption === undefined) clean.caption = typed.caption;
    if (typed.source !== undefined && rawPatch.source === undefined) clean.source = typed.source;
  }

  for (const field of ['title', 'caption', 'source', 'xAxisLabel', 'yAxisLabel', 'xUnit', 'yUnit'] as const) {
    if (rawPatch[field] !== undefined) {
      if (typeof rawPatch[field] !== 'string' || (rawPatch[field] as string).length > 400) {
        throw new Error(`INVALID_INPUT: ${field} must be a string <= 400 chars`);
      }
      clean[field] = rawPatch[field] as string;
    }
  }

  if (rawPatch.colorScheme !== undefined) {
    if (rawPatch.colorScheme !== 'light' && rawPatch.colorScheme !== 'dark') {
      throw new Error('INVALID_INPUT: colorScheme must be "light" or "dark"');
    }
    clean.colorScheme = normalizeColorScheme(rawPatch.colorScheme);
  }
  if (rawPatch.themePreset !== undefined) {
    if (rawPatch.themePreset !== 'kice-print' && rawPatch.themePreset !== 'kice-gothic') {
      throw new Error('INVALID_INPUT: themePreset must be "kice-print" or "kice-gothic"');
    }
    clean.themePreset = normalizeThemePreset(rawPatch.themePreset);
  }
  if (rawPatch.renderMode !== undefined) {
    if (rawPatch.renderMode !== 'interactive' && rawPatch.renderMode !== 'print') {
      throw new Error('INVALID_INPUT: renderMode must be "interactive" or "print"');
    }
    clean.renderMode = normalizeRenderMode(rawPatch.renderMode);
  }
  if (rawPatch.animate !== undefined) {
    if (typeof rawPatch.animate !== 'boolean') throw new Error('INVALID_INPUT: animate must be boolean');
    clean.animate = rawPatch.animate;
  }
  if (rawPatch.tooltip !== undefined) {
    if (typeof rawPatch.tooltip !== 'boolean') throw new Error('INVALID_INPUT: tooltip must be boolean');
    clean.tooltip = rawPatch.tooltip;
  }
  if (rawPatch.showValues !== undefined) {
    if (typeof rawPatch.showValues !== 'boolean') throw new Error('INVALID_INPUT: showValues must be boolean');
    clean.showValues = rawPatch.showValues;
  }
  if (rawPatch.backgroundColor !== undefined) {
    clean.backgroundColor = sanitizeBackgroundColor(rawPatch.backgroundColor, clean.colorScheme ?? existing.colorScheme);
  }
  for (const numField of ['fontScale', 'dataStrokeWidth', 'frameStrokeWidth', 'barWidthRatio', 'animationDuration'] as const) {
    if (rawPatch[numField] !== undefined) {
      if (typeof rawPatch[numField] !== 'number' || !Number.isFinite(rawPatch[numField] as number)) {
        throw new Error(`INVALID_INPUT: ${numField} must be a finite number`);
      }
      clean[numField] = rawPatch[numField] as number;
    }
  }
  if (rawPatch.animationEasing !== undefined) {
    clean.animationEasing = normalizeEasing(rawPatch.animationEasing);
  }
  for (const enumField of ['frameStyle', 'showGrid', 'gridDash', 'tickDir', 'legendPosition', 'barOrientation', 'barLayout', 'lineCurve', 'markerShape'] as const) {
    if (rawPatch[enumField] !== undefined && typeof rawPatch[enumField] === 'string') {
      (clean as Record<string, unknown>)[enumField] = rawPatch[enumField];
    }
  }

  // If chartType changed without an explicit spec/presetId, supply default preset spec
  if (clean.chartType && clean.chartType !== existing.chartType && clean.specJson === undefined) {
    const preset = findDefaultPresetForType(clean.chartType);
    clean.presetId = preset.id;
    clean.specJson = JSON.stringify(preset.spec, null, 2);
  }

  return clean;
}

/**
 * Pure planner translating batch chart actions into host `CanonicalPatchOp[]`
 * without mutating the world directly.
 */
export function planKiceChartChanges(world: WorldReadView, actions: unknown): CanonicalPatchOp[] {
  if (!Array.isArray(actions) || actions.length === 0 || actions.length > 50) {
    throw new Error('INVALID_INPUT: actions must be a non-empty array of at most 50 items');
  }

  const snapshot = world.exportCanonicalSnapshot?.() ?? {};
  const aliases = new Map<string, string>();
  const ops: CanonicalPatchOp[] = [];

  for (const raw of actions) {
    if (!isPlainObject(raw)) throw new Error('INVALID_INPUT: each action must be an object');
    if (raw.action === 'create') {
      if (raw.id !== undefined) {
        if (typeof raw.id !== 'string' || !raw.id.trim() || aliases.has(raw.id) || Object.hasOwn(snapshot, raw.id)) {
          throw new Error('INVALID_INPUT: duplicate or invalid create alias');
        }
      }
      const generated = `kice-chart-${globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)}`;
      aliases.set((raw.id as string | undefined) ?? generated, generated);
    }
  }

  let createIdx = 0;
  const createdIds = [...aliases.values()];
  const resolveId = (rawId: unknown): string => {
    if (typeof rawId !== 'string' || !rawId.trim()) throw new Error('INVALID_INPUT: entity id is required');
    return aliases.get(rawId) ?? rawId;
  };

  for (const raw of actions as PlannedAction[]) {
    const kind = raw.action;
    if (kind === 'delete') {
      const id = resolveId(raw.id);
      if (!world.getCanonical(id, CHART_ASPECT_ID) && !createdIds.includes(id)) {
        throw new Error(`INVALID_INPUT: unknown KICE chart entity "${id}"`);
      }
      ops.push({ id, delete: true });
      continue;
    }

    if (kind === 'move') {
      const id = resolveId(raw.id);
      if (!world.getCanonical(id, CHART_ASPECT_ID) && !createdIds.includes(id)) {
        throw new Error(`INVALID_INPUT: unknown KICE chart entity "${id}"`);
      }
      if (raw.x !== undefined || raw.y !== undefined) {
        const curT = (world.getCanonical(id, 'core.transform') ?? { x: 0, y: 0, rotation: 0 }) as Record<string, number>;
        const nx = raw.x ?? curT.x ?? 0;
        const ny = raw.y ?? curT.y ?? 0;
        if (!Number.isFinite(nx) || !Number.isFinite(ny)) throw new Error('INVALID_INPUT: invalid x/y');
        ops.push({ id, aspect: 'core.transform', patch: { x: nx, y: ny, rotation: curT.rotation ?? 0 } });
      }
      if (raw.width !== undefined || raw.height !== undefined) {
        const curB = (world.getCanonical(id, 'core.bounds') ?? { width: DEFAULT_CHART_WIDTH, height: DEFAULT_CHART_HEIGHT }) as Record<string, number>;
        const nw = raw.width ?? curB.width ?? DEFAULT_CHART_WIDTH;
        const nh = raw.height ?? curB.height ?? DEFAULT_CHART_HEIGHT;
        if (!Number.isFinite(nw) || !Number.isFinite(nh) || nw < MIN_CHART_WIDTH || nh < MIN_CHART_HEIGHT) {
          throw new Error('INVALID_INPUT: invalid width/height');
        }
        ops.push({ id, aspect: 'core.bounds', patch: { width: Math.round(nw), height: Math.round(nh) } });
      }
      continue;
    }

    if (kind === 'create') {
      const id = raw.id ? resolveId(raw.id) : createdIds[createIdx++]!;
      const sanitized = sanitizePatch(raw.patch ?? {}, CHART_DEFAULTS);
      const preset =
        findPresetById(sanitized.presetId) ?? findDefaultPresetForType(normalizeChartType(sanitized.chartType));
      const merged: KiceChartAspectProps = {
        ...createPropsFromPreset(preset),
        ...sanitized,
      };
      const x = raw.x ?? 80;
      const y = raw.y ?? 80;
      const width = raw.width ?? preset.defaultWidth;
      const height = raw.height ?? preset.defaultHeight;
      if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(width) || !Number.isFinite(height)) {
        throw new Error('INVALID_INPUT: invalid create geometry');
      }
      ops.push({ id, aspect: 'core.transform', patch: { x, y, rotation: 0 } });
      ops.push({ id, aspect: 'core.bounds', patch: { width: Math.max(MIN_CHART_WIDTH, Math.round(width)), height: Math.max(MIN_CHART_HEIGHT, Math.round(height)) } });
      ops.push({ id, aspect: CHART_ASPECT_ID, patch: merged as unknown as Record<string, unknown> });
      continue;
    }

    if (kind === 'update') {
      const id = resolveId(raw.id);
      const existing = world.getCanonical(id, CHART_ASPECT_ID) as Partial<KiceChartAspectProps> | undefined;
      if (!existing && !createdIds.includes(id)) {
        throw new Error(`INVALID_INPUT: unknown KICE chart entity "${id}"`);
      }
      const sanitized = sanitizePatch(raw.patch ?? {}, existing ?? CHART_DEFAULTS);
      ops.push({ id, aspect: CHART_ASPECT_ID, patch: sanitized as unknown as Record<string, unknown> });
      continue;
    }

    throw new Error(`INVALID_INPUT: unsupported action "${String(kind)}"`);
  }

  if (ops.length > 150) {
    throw new Error('INVALID_INPUT: operation budget exceeded');
  }
  return ops;
}

/**
 * Registers KICE Chart read-only and proposal tools with alid's `workspace.tools` service.
 */
export function registerKiceChartTools(context: HostContext): () => void {
  const tools = context.services?.get('workspace.tools');
  if (!tools) return () => {};

  const { world } = context;
  const disposers: (() => void)[] = [];

  const registerTool = (
    name: string,
    description: string,
    properties: Record<string, unknown>,
    required: string[],
    execute: (input: Record<string, unknown>) => unknown,
  ) => {
    disposers.push(
      tools.register({
        id: `${EXTENSION_ID}:${name}`,
        description,
        inputSchema: { type: 'object', properties, required },
        execute: async (input, meta) => {
          meta?.signal?.throwIfAborted?.();
          return execute(input ?? {});
        },
      }),
    );
  };

  try {
    if (typeof tools.registerDescriptor === 'function') {
      disposers.push(
        tools.registerDescriptor({
          aspect: CHART_ASPECT_ID,
          description: `수능·평가원 22종(35/35 유형) 통계·과학 도표(KICE Chart). 생성·수정은 반드시 ${EXTENSION_ID}:plan-changes 도구로 제안(prepareChange)하세요.`,
          fields: {
            chartType: `Allowed (${KICE_CHART_TYPES.length} types): ${KICE_CHART_TYPES.join(', ')}`,
            presetId: `Optional preset id (${KICE_PRESETS.map(p => p.id).join(', ')})`,
            title: 'string: 도판 상단 제목 (예: 〈작물별 재배 면적〉)',
            caption: 'string: 도판 하단 부제 (예: (가), (나))',
            source: 'string: 출처 (예: (기상청), (통계청))',
            themePreset: 'Allowed: kice-print, kice-gothic',
            renderMode: 'Allowed: interactive, print',
            animate: 'boolean: 입장/전환 애니메이션 활성화 여부',
            tooltip: 'boolean: 호버/키보드 툴팁 활성화 여부',
            backgroundColor: 'string: #rrggbb 또는 transparent',
            specJson: 'string: 전체 KiceChartSpec JSON 문자열',
          },
        }),
      );
    }

    registerTool(
      'catalog',
      'KICE 차트 22종 프리셋 및 평가원 35개 분류 체계 조회 (읽기 전용).',
      { family: { type: 'string' }, query: { type: 'string' } },
      [],
      ({ family = 'all', query = '' }) => {
        const q = String(query ?? '').trim().toLowerCase();
        const presets = KICE_PRESETS.filter(p => {
          if (family && family !== 'all' && p.family !== family) return false;
          if (!q) return true;
          return p.name.toLowerCase().includes(q) || p.type.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q);
        });
        return {
          totalTypes: KICE_CHART_TYPES.length,
          families: KICE_FAMILIES,
          presets: presets.map(p => ({
            id: p.id,
            type: p.type,
            family: p.family,
            name: p.name,
            summary: p.summary,
            defaultWidth: p.defaultWidth,
            defaultHeight: p.defaultHeight,
          })),
          taxonomyCount: KICE_TAXONOMY.length,
        };
      },
    );

    registerTool(
      'validate',
      'KiceChartSpec JSON 문자열을 검증하고 오류 경로를 반환합니다 (읽기 전용).',
      { specJson: { type: 'string' } },
      ['specJson'],
      ({ specJson }) => {
        try {
          const parsed: unknown = JSON.parse(String(specJson ?? ''));
          return validateKiceSpec(parsed);
        } catch (error) {
          return {
            valid: false,
            errors: [{ path: '$', message: error instanceof Error ? error.message : 'Invalid JSON' }],
          };
        }
      },
    );

    registerTool(
      'search',
      '현재 캔버스에 배치된 KICE 차트 엔티티 목록과 스펙 요약 조회 (읽기 전용).',
      { query: { type: 'string' } },
      [],
      ({ query = '' }) => {
        const q = String(query ?? '').trim().toLowerCase();
        const entities: unknown[] = [];
        for (const id of world.listEntityIds?.() ?? []) {
          if (world.isAlive && !world.isAlive(id)) continue;
          const props = world.getCanonical(id, CHART_ASPECT_ID) as Partial<KiceChartAspectProps> | undefined;
          if (!props) continue;
          const resolved = resolveKiceChartProps(props);
          const hay = `${id} ${resolved.chartType} ${resolved.spec.title ?? ''} ${resolved.spec.caption ?? ''}`.toLowerCase();
          if (q && !hay.includes(q)) continue;
          entities.push({
            id,
            chartType: resolved.chartType,
            presetId: resolved.preset.id,
            title: resolved.spec.title ?? '',
            caption: resolved.spec.caption ?? '',
            renderMode: resolved.renderMode,
            themePreset: resolved.themePreset,
            transform: world.getCanonical(id, 'core.transform'),
            bounds: world.getCanonical(id, 'core.bounds'),
          });
        }
        return { total: entities.length, entities };
      },
    );

    registerTool(
      'plan-changes',
      'KICE 차트 생성·수정·이동·삭제 승인 제안 생성. actions는 JSON 배열 문자열입니다.',
      { actions: { type: 'string' } },
      ['actions'],
      ({ actions }) => {
        if (typeof tools.prepareChange !== 'function') {
          throw new Error('Host update required: workspace.tools.prepareChange is unavailable');
        }
        let parsed: unknown;
        try {
          parsed = JSON.parse(String(actions ?? ''));
        } catch (error) {
          throw new Error(`INVALID_INPUT: actions must be valid JSON (${error instanceof Error ? error.message : String(error)})`);
        }
        const ops = planKiceChartChanges(world, parsed);
        return tools.prepareChange(ops);
      },
    );
  } catch (error) {
    for (const d of disposers.reverse()) {
      try {
        d();
      } catch {
        // Ignore cleanup errors
      }
    }
    throw error;
  }

  return () => {
    for (const d of disposers.splice(0).reverse()) {
      try {
        d();
      } catch {
        // Ignore cleanup errors
      }
    }
  };
}
