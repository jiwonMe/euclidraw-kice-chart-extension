import { validateKiceSpec, type KiceChartSpec } from 'kice-chart';
import metadata from '../extension.json' with { type: 'json' };
import type { HostContext } from './alid-types';
import { renderKiceChartDom, triggerKiceChartReplay } from './dom-renderer';
import { CHART_ASPECT_ID, COMMAND_NAMES, EXTENSION_ID, STUDIO_PANEL_ID, createPackageManifest, settingsSchema } from './manifest';
import {
  CHART_DEFAULTS,
  createPropsFromPreset,
  DEFAULT_CHART_HEIGHT,
  DEFAULT_CHART_WIDTH,
  deriveChartGeometry,
  normalizeChartType,
  normalizeColorScheme,
  normalizeRenderMode,
  normalizeThemePreset,
  QUICK_TYPE_OPTIONS,
  resolveKiceChartProps,
  sanitizeBackgroundColor,
  type KiceChartAspectProps,
} from './model';
import { createStudioPanelSpec } from './panel';
import { findDefaultPresetForType, findPresetById, KICE_PRESETS } from './presets';
import { renderKiceChartSvg } from './svg-renderer';
import { planKiceChartChanges, registerKiceChartTools } from './tools';

const CHART_ICON = Object.freeze({
  paths: Object.freeze(['M3 3v14h14', 'M6 13l3-4 3 2 4-6']),
});

const COMMAND_LABELS: Record<string, string> = Object.freeze({
  'insert-chart': 'KICE 차트 추가',
  'set-chart-type': 'KICE 차트 유형 변경',
  'update-spec': 'KICE 차트 JSON 스펙 업데이트',
  'reset-preset': 'KICE 프리셋 초기화',
  'toggle-render-mode': '인터랙티브 / 인쇄 SVG 전환',
  'toggle-color-scheme': '라이트 / 다크 색상 모드 전환',
  'toggle-theme': 'KICE 인쇄 / 고딕 테마 전환',
  'replay-animation': 'KICE 차트 애니메이션 다시 재생',
});

export const kiceChartAspect = Object.freeze({
  id: CHART_ASPECT_ID,
  label: 'KICE 차트',
  summary: '수능·평가원 스타일 22종(35/35 유형) 인터랙티브·인쇄 통계·과학 도표',
  layout: true,
  dependsOnCanonical: ['core.transform', 'core.bounds', CHART_ASPECT_ID],
  dependsOnComputed: [],
  defaults: CHART_DEFAULTS,
  textFields: ['title', 'caption', 'source', 'xAxisLabel', 'yAxisLabel', 'xUnit', 'yUnit'],
  textSearchFields: ['title', 'caption', 'source', 'xAxisLabel', 'yAxisLabel'],
  derive: deriveChartGeometry,
  renderDom: renderKiceChartDom,
  renderSvg: renderKiceChartSvg,
  ui: {
    controls: [
      // Selection Bar (compact quick actions)
      {
        id: 'kice-chart.type.selection',
        kind: 'segmented',
        field: 'chartType',
        label: '차트 유형',
        placement: 'selection-bar',
        options: QUICK_TYPE_OPTIONS,
      },
      {
        id: 'kice-chart.scheme.selection',
        kind: 'segmented',
        field: 'colorScheme',
        label: '색상',
        placement: 'selection-bar',
        options: [
          { label: '라이트', value: 'light' },
          { label: '다크', value: 'dark' },
        ],
      },
      {
        id: 'kice-chart.mode.selection',
        kind: 'segmented',
        field: 'renderMode',
        label: '표시',
        placement: 'selection-bar',
        options: [
          { label: '인터랙티브', value: 'interactive' },
          { label: '인쇄 SVG', value: 'print' },
        ],
      },

      // Inspector Section 1: 차트 유형 & 텍스트
      {
        id: 'kice-chart.type.inspector',
        kind: 'segmented',
        field: 'chartType',
        label: '빠른 차트 전환',
        section: '도판 기본',
        placement: 'inspector',
        options: QUICK_TYPE_OPTIONS,
      },
      {
        id: 'kice-chart.title.inspector',
        kind: 'text',
        field: 'title',
        label: '도판 제목',
        section: '도판 기본',
        placement: 'inspector',
      },
      {
        id: 'kice-chart.caption.inspector',
        kind: 'text',
        field: 'caption',
        label: '하단 부제 ((가)/(나))',
        section: '도판 기본',
        placement: 'inspector',
      },
      {
        id: 'kice-chart.source.inspector',
        kind: 'text',
        field: 'source',
        label: '출처',
        section: '도판 기본',
        placement: 'inspector',
      },

      // Inspector Section 2: 테마 및 색상
      {
        id: 'kice-chart.scheme.inspector',
        kind: 'segmented',
        field: 'colorScheme',
        label: '색상 모드',
        description: '시험지 인쇄(라이트) 또는 다크 화면 모드로 전환합니다.',
        section: '테마 및 표시',
        placement: 'inspector',
        options: [
          { label: '라이트', value: 'light' },
          { label: '다크', value: 'dark' },
        ],
      },
      {
        id: 'kice-chart.theme.inspector',
        kind: 'segmented',
        field: 'themePreset',
        label: '서체 프리셋',
        section: '테마 및 표시',
        placement: 'inspector',
        options: [
          { label: '평가원 인쇄', value: 'kice-print' },
          { label: '고딕', value: 'kice-gothic' },
        ],
      },
      {
        id: 'kice-chart.mode.inspector',
        kind: 'segmented',
        field: 'renderMode',
        label: '렌더 방식',
        section: '테마 및 표시',
        placement: 'inspector',
        options: [
          { label: '인터랙티브', value: 'interactive' },
          { label: '인쇄 SVG', value: 'print' },
        ],
      },
      {
        id: 'kice-chart.background.inspector',
        kind: 'color',
        field: 'backgroundColor',
        label: '배경색',
        section: '테마 및 표시',
        placement: 'inspector',
      },

      // Inspector Section 3: 축·단위
      {
        id: 'kice-chart.xaxis-label.inspector',
        kind: 'text',
        field: 'xAxisLabel',
        label: 'X축 제목',
        section: '축 및 단위',
        placement: 'inspector',
      },
      {
        id: 'kice-chart.xaxis-unit.inspector',
        kind: 'text',
        field: 'xUnit',
        label: 'X축 단위',
        section: '축 및 단위',
        placement: 'inspector',
      },
      {
        id: 'kice-chart.yaxis-label.inspector',
        kind: 'text',
        field: 'yAxisLabel',
        label: 'Y축 제목',
        section: '축 및 단위',
        placement: 'inspector',
      },
      {
        id: 'kice-chart.yaxis-unit.inspector',
        kind: 'text',
        field: 'yUnit',
        label: 'Y축 단위',
        section: '축 및 단위',
        placement: 'inspector',
      },

      // Inspector Section 4: 프레임·격자·범례
      {
        id: 'kice-chart.frame-style.inspector',
        kind: 'segmented',
        field: 'frameStyle',
        label: '프레임 형태',
        section: '프레임·격자·범례',
        placement: 'inspector',
        options: [
          { label: '자동', value: 'auto' },
          { label: '박스', value: 'box' },
          { label: '화살축', value: 'axes' },
          { label: 'U자', value: 'u' },
          { label: '없음', value: 'none' },
        ],
      },
      {
        id: 'kice-chart.grid.inspector',
        kind: 'segmented',
        field: 'showGrid',
        label: '격자선',
        section: '프레임·격자·범례',
        placement: 'inspector',
        options: [
          { label: '자동', value: 'auto' },
          { label: '켜기', value: 'on' },
          { label: '끄기', value: 'off' },
        ],
      },
      {
        id: 'kice-chart.grid-dash.inspector',
        kind: 'segmented',
        field: 'gridDash',
        label: '격자 점선',
        section: '프레임·격자·범례',
        placement: 'inspector',
        options: [
          { label: '자동', value: 'auto' },
          { label: '조밀', value: 'fine' },
          { label: '보통', value: 'medium' },
          { label: '성김', value: 'wide' },
          { label: '실선', value: 'solid' },
        ],
      },
      {
        id: 'kice-chart.tick-dir.inspector',
        kind: 'segmented',
        field: 'tickDir',
        label: '눈금 방향',
        section: '프레임·격자·범례',
        placement: 'inspector',
        options: [
          { label: '자동', value: 'auto' },
          { label: '안쪽', value: 'in' },
          { label: '바깥', value: 'out' },
          { label: '십자', value: 'cross' },
          { label: '없음', value: 'none' },
        ],
      },
      {
        id: 'kice-chart.legend-pos.inspector',
        kind: 'segmented',
        field: 'legendPosition',
        label: '범례 위치',
        section: '프레임·격자·범례',
        placement: 'inspector',
        options: [
          { label: '자동', value: 'auto' },
          { label: '우상', value: 'top-right' },
          { label: '좌상', value: 'top-left' },
          { label: '아래', value: 'bottom' },
          { label: '숨김', value: 'none' },
        ],
      },

      // Inspector Section 5: 세부 그래픽 (글꼴·선 두께·막대·선·표지)
      {
        id: 'kice-chart.font-scale.inspector',
        kind: 'slider',
        field: 'fontScale',
        label: '글꼴 배율',
        description: '제목·축·눈금·데이터 라벨 크기를 일괄 조절합니다.',
        section: '세부 그래픽',
        placement: 'inspector',
        min: 0.65,
        max: 1.6,
        step: 0.05,
      },
      {
        id: 'kice-chart.data-stroke.inspector',
        kind: 'slider',
        field: 'dataStrokeWidth',
        label: '데이터 선 두께',
        description: '0이면 차트 기본 두께를 사용합니다.',
        section: '세부 그래픽',
        placement: 'inspector',
        min: 0,
        max: 4.5,
        step: 0.1,
      },
      {
        id: 'kice-chart.frame-stroke.inspector',
        kind: 'slider',
        field: 'frameStrokeWidth',
        label: '축·테두리 두께',
        description: '0이면 평가원 기본 두께를 사용합니다.',
        section: '세부 그래픽',
        placement: 'inspector',
        min: 0,
        max: 2.5,
        step: 0.1,
      },
      {
        id: 'kice-chart.bar-orient.inspector',
        kind: 'segmented',
        field: 'barOrientation',
        label: '막대 방향',
        section: '세부 그래픽',
        placement: 'inspector',
        options: [
          { label: '자동', value: 'auto' },
          { label: '세로', value: 'vertical' },
          { label: '가로', value: 'horizontal' },
        ],
      },
      {
        id: 'kice-chart.bar-layout.inspector',
        kind: 'segmented',
        field: 'barLayout',
        label: '막대 배치',
        section: '세부 그래픽',
        placement: 'inspector',
        options: [
          { label: '자동', value: 'auto' },
          { label: '묶음', value: 'grouped' },
          { label: '누적', value: 'stacked' },
          { label: '100%', value: 'percent' },
        ],
      },
      {
        id: 'kice-chart.bar-width.inspector',
        kind: 'slider',
        field: 'barWidthRatio',
        label: '막대 폭 비율',
        section: '세부 그래픽',
        placement: 'inspector',
        min: 0.25,
        max: 1.0,
        step: 0.05,
      },
      {
        id: 'kice-chart.show-values.inspector',
        kind: 'toggle',
        field: 'showValues',
        label: '값 라벨 표시',
        section: '세부 그래픽',
        placement: 'inspector',
      },
      {
        id: 'kice-chart.line-curve.inspector',
        kind: 'segmented',
        field: 'lineCurve',
        label: '선 연결',
        section: '세부 그래픽',
        placement: 'inspector',
        options: [
          { label: '자동', value: 'auto' },
          { label: '직선', value: 'linear' },
          { label: '곡선', value: 'smooth' },
          { label: '계단', value: 'step-open' },
        ],
      },
      {
        id: 'kice-chart.marker-shape.inspector',
        kind: 'segmented',
        field: 'markerShape',
        label: '표지 모양',
        section: '세부 그래픽',
        placement: 'inspector',
        options: [
          { label: '자동', value: 'auto' },
          { label: '없음', value: 'none' },
          { label: '●', value: 'circle-solid' },
          { label: '○', value: 'circle-hollow' },
          { label: '■', value: 'square-solid' },
          { label: '▲', value: 'triangle-solid' },
        ],
      },

      // Inspector Section 6: 애니메이션 및 인터랙션
      {
        id: 'kice-chart.animate.inspector',
        kind: 'toggle',
        field: 'animate',
        label: '입장·전환 애니메이션',
        section: '애니메이션 및 인터랙션',
        sectionCollapsed: true,
        placement: 'inspector',
      },
      {
        id: 'kice-chart.tooltip.inspector',
        kind: 'toggle',
        field: 'tooltip',
        label: '호버·키보드 툴팁',
        section: '애니메이션 및 인터랙션',
        sectionCollapsed: true,
        placement: 'inspector',
      },
      {
        id: 'kice-chart.anim-duration.inspector',
        kind: 'slider',
        field: 'animationDuration',
        label: '재생 시간(ms)',
        section: '애니메이션 및 인터랙션',
        sectionCollapsed: true,
        placement: 'inspector',
        min: 200,
        max: 2000,
        step: 50,
      },
      {
        id: 'kice-chart.anim-easing.inspector',
        kind: 'segmented',
        field: 'animationEasing',
        label: '가속 곡선',
        section: '애니메이션 및 인터랙션',
        sectionCollapsed: true,
        placement: 'inspector',
        options: [
          { label: '스프링', value: 'spring' },
          { label: '부드럽게', value: 'easeOut' },
          { label: '완만', value: 'easeInOut' },
          { label: '선형', value: 'linear' },
        ],
      },
    ],
    panels: [createStudioPanelSpec()],
  },
});

function getActiveSurface(context: HostContext) {
  return context.services?.get('canvas.active-tool-surface')?.get?.() ?? null;
}

function getSelectedChartIds(context: HostContext, explicitEntityId?: unknown): string[] {
  if (typeof explicitEntityId === 'string' && explicitEntityId) {
    return context.world?.getCanonical?.(explicitEntityId, CHART_ASPECT_ID) ? [explicitEntityId] : [];
  }
  const surface = getActiveSurface(context);
  const selected = surface?.selection?.getSelection?.() ?? [];
  return selected.filter(id => Boolean(context.world?.getCanonical?.(id, CHART_ASPECT_ID)));
}

function withHistoryGroup<T>(context: HostContext, fn: () => T): T {
  const history = getActiveSurface(context)?.host?.history;
  history?.begin?.();
  try {
    const result = fn();
    history?.commit?.();
    return result;
  } catch (error) {
    history?.abort?.();
    throw error;
  }
}

function writeCanonicalPatch(context: HostContext, caller: string, entityId: string, patch: Partial<KiceChartAspectProps>): void {
  const world = context.world;
  if (typeof world.applyCanonicalTransaction === 'function') {
    world.applyCanonicalTransaction(caller, [
      { id: entityId, aspect: CHART_ASPECT_ID, patch: patch as Record<string, unknown> },
    ]);
  } else if (typeof world.patchCanonical === 'function') {
    world.patchCanonical(entityId, CHART_ASPECT_ID, patch as Record<string, unknown>);
  } else if (typeof world.setCanonical === 'function') {
    const current = (world.getCanonical(entityId, CHART_ASPECT_ID) ?? CHART_DEFAULTS) as Record<string, unknown>;
    world.setCanonical(entityId, CHART_ASPECT_ID, { ...current, ...patch });
  }
}

function readPreference(context: HostContext, key: string, fallback: string): string {
  try {
    const val = context.services?.get('extensions.preferences')?.get?.(key);
    return typeof val === 'string' && val ? val : fallback;
  } catch {
    return fallback;
  }
}

const plugin = {
  ...createPackageManifest(metadata),
  title: metadata.title,
  summary: metadata.summary,
  aspects: [kiceChartAspect],
  ui: {
    controls: [
      {
        id: 'kice-chart.insert.shelf',
        kind: 'action',
        label: 'KICE 차트 추가',
        icon: CHART_ICON,
        commandSymbol: `${EXTENSION_ID}:insert-chart`,
        placement: 'tool-shelf',
        requiresSelection: false,
      },
      {
        id: 'kice-chart.replay.selection',
        kind: 'action',
        label: '↻ 재생',
        commandSymbol: `${EXTENSION_ID}:replay-animation`,
        placement: 'selection-bar',
        requiresSelection: true,
      },
    ],
    panels: [createStudioPanelSpec()],
  },
  activate(context: HostContext) {
    let active = true;
    const disposers: (() => void)[] = [];

    const ensureActive = () => {
      if (!active) throw new Error('비활성화된 KICE 차트 확장 API입니다.');
    };

    const insertChart = (rawArgs: Record<string, unknown> = {}): string => {
      ensureActive();
      const creation = context.services?.get('canvas.creation');
      if (!creation || typeof creation.create !== 'function') {
        throw new Error('canvas.creation 서비스를 찾을 수 없습니다.');
      }
      const preset =
        findPresetById(typeof rawArgs.presetId === 'string' ? rawArgs.presetId : undefined)
        ?? findDefaultPresetForType(normalizeChartType(rawArgs.chartType ?? 'kice-bar'));
      const colorScheme = normalizeColorScheme(rawArgs.colorScheme ?? readPreference(context, 'defaultColorScheme', 'light'));
      const themePreset = normalizeThemePreset(rawArgs.themePreset ?? readPreference(context, 'defaultThemePreset', 'kice-print'));
      const renderMode = normalizeRenderMode(rawArgs.renderMode ?? readPreference(context, 'defaultRenderMode', 'interactive'));

      const props = createPropsFromPreset(preset, {
        colorScheme,
        themePreset,
        renderMode,
        animate: typeof rawArgs.animate === 'boolean' ? rawArgs.animate : true,
        tooltip: typeof rawArgs.tooltip === 'boolean' ? rawArgs.tooltip : true,
        backgroundColor: sanitizeBackgroundColor(rawArgs.backgroundColor, colorScheme),
      });

      if (typeof rawArgs.specJson === 'string' && rawArgs.specJson.trim()) {
        const parsed: unknown = JSON.parse(rawArgs.specJson);
        const check = validateKiceSpec(parsed);
        if (!check.valid) throw new Error(`Invalid KICE spec: ${check.errors[0]?.message ?? 'unknown error'}`);
        const typed = parsed as KiceChartSpec & { xAxis?: { label?: string; unit?: string }; yAxis?: { label?: string; unit?: string } };
        props.chartType = typed.type;
        props.specJson = JSON.stringify(typed, null, 2);
        props.title = typed.title ?? '';
        props.caption = typed.caption ?? '';
        props.source = typed.source ?? '';
        props.xAxisLabel = typed.xAxis?.label ?? '';
        props.yAxisLabel = typed.yAxis?.label ?? '';
        props.xUnit = typed.xAxis?.unit ?? '';
        props.yUnit = typed.yAxis?.unit ?? '';
      }
      if (typeof rawArgs.title === 'string') props.title = rawArgs.title;
      if (typeof rawArgs.caption === 'string') props.caption = rawArgs.caption;
      if (typeof rawArgs.source === 'string') props.source = rawArgs.source;

      const hasExplicitX = typeof rawArgs.x === 'number' && Number.isFinite(rawArgs.x);
      const hasExplicitY = typeof rawArgs.y === 'number' && Number.isFinite(rawArgs.y);
      const width = typeof rawArgs.width === 'number' && Number.isFinite(rawArgs.width) && rawArgs.width > 0
        ? Math.round(rawArgs.width)
        : preset.defaultWidth || DEFAULT_CHART_WIDTH;
      const height = typeof rawArgs.height === 'number' && Number.isFinite(rawArgs.height) && rawArgs.height > 0
        ? Math.round(rawArgs.height)
        : preset.defaultHeight || DEFAULT_CHART_HEIGHT;

      return creation.create({
        caller: `${EXTENSION_ID}:insert-chart`,
        aspects: { [CHART_ASPECT_ID]: props as unknown as Record<string, unknown> },
        ...(hasExplicitX ? { x: rawArgs.x as number } : {}),
        ...(hasExplicitY ? { y: rawArgs.y as number } : {}),
        width,
        height,
      });
    };

    const setChartType = (rawArgs: Record<string, unknown> = {}): string[] => {
      ensureActive();
      const targetIds = getSelectedChartIds(context, rawArgs.entityId);
      if (targetIds.length === 0) return [];
      const preset =
        findPresetById(typeof rawArgs.presetId === 'string' ? rawArgs.presetId : undefined)
        ?? findDefaultPresetForType(normalizeChartType(rawArgs.chartType));

      return withHistoryGroup(context, () => {
        for (const id of targetIds) {
          const cur = (context.world.getCanonical(id, CHART_ASPECT_ID) ?? CHART_DEFAULTS) as Partial<KiceChartAspectProps>;
          const colorScheme = normalizeColorScheme(cur.colorScheme);
          const next = createPropsFromPreset(preset, {
            colorScheme,
            themePreset: normalizeThemePreset(cur.themePreset),
            renderMode: normalizeRenderMode(cur.renderMode),
            animate: cur.animate !== false,
            tooltip: cur.tooltip !== false,
            backgroundColor: sanitizeBackgroundColor(cur.backgroundColor, colorScheme),
            animationDuration: cur.animationDuration,
            animationEasing: cur.animationEasing,
          });
          writeCanonicalPatch(context, `${EXTENSION_ID}:set-chart-type`, id, next);
        }
        return targetIds;
      });
    };

    const updateSpec = (rawArgs: Record<string, unknown> = {}): string[] => {
      ensureActive();
      const targetIds = getSelectedChartIds(context, rawArgs.entityId);
      if (targetIds.length === 0 || typeof rawArgs.specJson !== 'string') return [];
      const parsed: unknown = JSON.parse(rawArgs.specJson);
      const check = validateKiceSpec(parsed);
      if (!check.valid) throw new Error(`Invalid KICE spec: ${check.errors.map(e => `${e.path}: ${e.message}`).join('; ')}`);
      const typed = parsed as KiceChartSpec & { xAxis?: { label?: string; unit?: string }; yAxis?: { label?: string; unit?: string } };
      const formatted = JSON.stringify(typed, null, 2);

      return withHistoryGroup(context, () => {
        for (const id of targetIds) {
          writeCanonicalPatch(context, `${EXTENSION_ID}:update-spec`, id, {
            chartType: typed.type,
            specJson: formatted,
            title: typed.title ?? '',
            caption: typed.caption ?? '',
            source: typed.source ?? '',
            xAxisLabel: typed.xAxis?.label ?? '',
            yAxisLabel: typed.yAxis?.label ?? '',
            xUnit: typed.xAxis?.unit ?? '',
            yUnit: typed.yAxis?.unit ?? '',
          });
        }
        return targetIds;
      });
    };

    const resetPreset = (rawArgs: Record<string, unknown> = {}): string[] => {
      ensureActive();
      const targetIds = getSelectedChartIds(context, rawArgs.entityId);
      if (targetIds.length === 0) return [];
      return withHistoryGroup(context, () => {
        for (const id of targetIds) {
          const cur = (context.world.getCanonical(id, CHART_ASPECT_ID) ?? CHART_DEFAULTS) as Partial<KiceChartAspectProps>;
          const preset = findPresetById(cur.presetId) ?? findDefaultPresetForType(normalizeChartType(cur.chartType));
          const colorScheme = normalizeColorScheme(cur.colorScheme);
          writeCanonicalPatch(
            context,
            `${EXTENSION_ID}:reset-preset`,
            id,
            createPropsFromPreset(preset, { colorScheme }),
          );
        }
        return targetIds;
      });
    };

    const toggleRenderMode = (rawArgs: Record<string, unknown> = {}): string[] => {
      ensureActive();
      const targetIds = getSelectedChartIds(context, rawArgs.entityId);
      if (targetIds.length === 0) return [];
      return withHistoryGroup(context, () => {
        for (const id of targetIds) {
          const cur = (context.world.getCanonical(id, CHART_ASPECT_ID) ?? CHART_DEFAULTS) as Partial<KiceChartAspectProps>;
          writeCanonicalPatch(context, `${EXTENSION_ID}:toggle-render-mode`, id, {
            renderMode: cur.renderMode === 'print' ? 'interactive' : 'print',
          });
        }
        return targetIds;
      });
    };

    const toggleColorScheme = (rawArgs: Record<string, unknown> = {}): string[] => {
      ensureActive();
      const targetIds = getSelectedChartIds(context, rawArgs.entityId);
      if (targetIds.length === 0) return [];
      return withHistoryGroup(context, () => {
        for (const id of targetIds) {
          const cur = (context.world.getCanonical(id, CHART_ASPECT_ID) ?? CHART_DEFAULTS) as Partial<KiceChartAspectProps>;
          const nextScheme = normalizeColorScheme(cur.colorScheme) === 'dark' ? 'light' : 'dark';
          writeCanonicalPatch(context, `${EXTENSION_ID}:toggle-color-scheme`, id, {
            colorScheme: nextScheme,
            backgroundColor: nextScheme === 'dark' ? '#151619' : '#FFFFFF',
          });
        }
        return targetIds;
      });
    };

    const toggleTheme = (rawArgs: Record<string, unknown> = {}): string[] => {
      ensureActive();
      const targetIds = getSelectedChartIds(context, rawArgs.entityId);
      if (targetIds.length === 0) return [];
      return withHistoryGroup(context, () => {
        for (const id of targetIds) {
          const cur = (context.world.getCanonical(id, CHART_ASPECT_ID) ?? CHART_DEFAULTS) as Partial<KiceChartAspectProps>;
          writeCanonicalPatch(context, `${EXTENSION_ID}:toggle-theme`, id, {
            themePreset: cur.themePreset === 'kice-gothic' ? 'kice-print' : 'kice-gothic',
          });
        }
        return targetIds;
      });
    };

    const replayAnimation = (): number => {
      ensureActive();
      return triggerKiceChartReplay();
    };

    const handlers: Record<string, (args?: Record<string, unknown>) => unknown> = {
      'insert-chart': insertChart,
      'set-chart-type': setChartType,
      'update-spec': updateSpec,
      'reset-preset': resetPreset,
      'toggle-render-mode': toggleRenderMode,
      'toggle-color-scheme': toggleColorScheme,
      'toggle-theme': toggleTheme,
      'replay-animation': replayAnimation,
    };

    try {
      for (const name of COMMAND_NAMES) {
        const run = handlers[name];
        if (!run) continue;
        const label = COMMAND_LABELS[name] ?? name;
        disposers.push(
          context.commands.register({
            id: `${EXTENSION_ID}:${name}`,
            title: label,
            summary: label,
            shortcutScope: 'canvas',
            run,
          }),
        );
      }

      disposers.push(registerKiceChartTools(context));
    } catch (error) {
      active = false;
      for (const d of disposers.reverse()) {
        try {
          d();
        } catch {
          // Ignore cleanup failure
        }
      }
      throw error;
    }

    const dispose = () => {
      if (!active) return;
      active = false;
      for (const d of disposers.splice(0).reverse()) {
        try {
          d();
        } catch {
          // Ignore cleanup failure
        }
      }
    };

    return {
      api: {
        insertChart,
        setChartType,
        updateSpec,
        resetPreset,
        toggleRenderMode,
        toggleColorScheme,
        toggleTheme,
        replayAnimation,
      },
      dispose,
    };
  },
};

export {
  CHART_ASPECT_ID,
  CHART_DEFAULTS,
  COMMAND_NAMES,
  EXTENSION_ID,
  KICE_PRESETS,
  STUDIO_PANEL_ID,
  createPackageManifest,
  planKiceChartChanges,
  resolveKiceChartProps,
  settingsSchema,
};
export * from './data-bridge';

export default plugin;
