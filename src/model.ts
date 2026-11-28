import {
  KICE_CHART_TYPES,
  kicePrintTheme,
  resolveKiceTheme,
  validateKiceSpec,
  type KiceAxisSpec,
  type KiceChartSpec,
  type KiceFrameStyle,
  type KiceLegendPosition,
  type KiceMarkerShape,
  type KiceTheme,
  type KiceThemePreset,
  type KiceValidationIssue,
} from 'kice-chart';
import type { CanonicalBounds, CanonicalTransform, DerivedGeometry, WorldReadView } from './alid-types';
import { findDefaultPresetForType, findPresetById, KICE_PRESETS, type KiceChartPreset } from './presets';

export type KiceChartType = KiceChartSpec['type'];
export type KiceRenderMode = 'interactive' | 'print';
export type KiceColorScheme = 'light' | 'dark';
export type KiceFrameOption = 'auto' | 'box' | 'axes' | 'u' | 'none';
export type KiceGridOption = 'auto' | 'on' | 'off';
export type KiceGridDashOption = 'auto' | 'fine' | 'medium' | 'wide' | 'solid';
export type KiceTickDirOption = 'auto' | 'in' | 'out' | 'cross' | 'none';
export type KiceLegendPosOption = 'auto' | KiceLegendPosition;
export type KiceBarOrientationOption = 'auto' | 'vertical' | 'horizontal';
export type KiceBarLayoutOption = 'auto' | 'grouped' | 'stacked' | 'percent';
export type KiceLineCurveOption = 'auto' | 'linear' | 'smooth' | 'step-open';
export type KiceMarkerOption = 'auto' | KiceMarkerShape;
export type KiceAnimationEasingOption = 'spring' | 'easeOut' | 'easeInOut' | 'linear';

export interface KiceChartAspectProps {
  chartType: KiceChartType;
  presetId: string;
  // Text & axis labels
  title: string;
  caption: string;
  source: string;
  xAxisLabel: string;
  yAxisLabel: string;
  xUnit: string;
  yUnit: string;
  // Theme & appearance
  colorScheme: KiceColorScheme;
  themePreset: KiceThemePreset;
  renderMode: KiceRenderMode;
  backgroundColor: string;
  // Frame, axes, grid & legend
  frameStyle: KiceFrameOption;
  showGrid: KiceGridOption;
  gridDash: KiceGridDashOption;
  tickDir: KiceTickDirOption;
  legendPosition: KiceLegendPosOption;
  // Typography & stroke graphics
  fontScale: number;
  dataStrokeWidth: number;
  frameStrokeWidth: number;
  // Bar / Line / Marker options
  barOrientation: KiceBarOrientationOption;
  barLayout: KiceBarLayoutOption;
  showValues: boolean;
  barWidthRatio: number;
  lineCurve: KiceLineCurveOption;
  markerShape: KiceMarkerOption;
  // Animation & interaction
  animate: boolean;
  tooltip: boolean;
  animationDuration: number;
  animationEasing: KiceAnimationEasingOption;
  // Full canonical spec JSON
  specJson: string;
}

export const DEFAULT_CHART_WIDTH = 480;
export const DEFAULT_CHART_HEIGHT = 290;
export const MIN_CHART_WIDTH = 160;
export const MIN_CHART_HEIGHT = 120;

export const KICE_TYPE_SET = new Set<string>(KICE_CHART_TYPES);

export const QUICK_TYPE_OPTIONS = Object.freeze([
  { label: '막대', value: 'kice-bar' },
  { label: '원·도넛', value: 'kice-pie' },
  { label: '선·운동', value: 'kice-line' },
  { label: '산점도', value: 'kice-scatter' },
  { label: '상평형', value: 'kice-phase' },
  { label: '준위', value: 'kice-energy-level' },
] as const);

const DARK_THEME_TOKENS = Object.freeze({
  paper: '#151619',
  ink: '#F4F4F5',
  inkMuted: '#A1A1AA',
  grid: '#52525B',
  fills: {
    white: '#1B1C20',
    light: '#2E3038',
    mid: '#525663',
    dark: '#A1A1AA',
    black: '#F4F4F5',
  },
});

const GRID_DASH_MAP: Record<Exclude<KiceGridDashOption, 'auto'>, string> = {
  fine: '2.5 2',
  medium: '4 3',
  wide: '6 4',
  solid: 'none',
};

export function createPropsFromPreset(
  preset: KiceChartPreset,
  overrides: Partial<
    Pick<
      KiceChartAspectProps,
      'colorScheme' | 'themePreset' | 'renderMode' | 'animate' | 'tooltip' | 'backgroundColor' | 'animationDuration' | 'animationEasing'
    >
  > = {},
): KiceChartAspectProps {
  const spec = preset.spec as KiceChartSpec & {
    xAxis?: KiceAxisSpec;
    yAxis?: KiceAxisSpec;
    showValues?: boolean;
    barWidthRatio?: number;
  };
  const colorScheme = overrides.colorScheme ?? 'light';
  return {
    chartType: preset.type,
    presetId: preset.id,
    title: spec.title ?? '',
    caption: spec.caption ?? '',
    source: spec.source ?? '',
    xAxisLabel: spec.xAxis?.label ?? '',
    yAxisLabel: spec.yAxis?.label ?? '',
    xUnit: spec.xAxis?.unit ?? '',
    yUnit: spec.yAxis?.unit ?? '',
    colorScheme,
    themePreset: overrides.themePreset ?? 'kice-print',
    renderMode: overrides.renderMode ?? 'interactive',
    backgroundColor: overrides.backgroundColor ?? (colorScheme === 'dark' ? '#151619' : '#FFFFFF'),
    frameStyle: 'auto',
    showGrid: 'auto',
    gridDash: 'auto',
    tickDir: 'auto',
    legendPosition: 'auto',
    fontScale: 1,
    dataStrokeWidth: 0,
    frameStrokeWidth: 0,
    barOrientation: 'auto',
    barLayout: 'auto',
    showValues: Boolean(spec.showValues),
    barWidthRatio: spec.barWidthRatio ?? 0.85,
    lineCurve: 'auto',
    markerShape: 'auto',
    animate: overrides.animate ?? true,
    tooltip: overrides.tooltip ?? true,
    animationDuration: overrides.animationDuration ?? 800,
    animationEasing: overrides.animationEasing ?? 'spring',
    specJson: JSON.stringify(preset.spec, null, 2),
  };
}

export const CHART_DEFAULTS: KiceChartAspectProps = Object.freeze(createPropsFromPreset(KICE_PRESETS[0]!));

export function normalizeChartType(raw: unknown): KiceChartType {
  if (typeof raw === 'string' && KICE_TYPE_SET.has(raw)) return raw as KiceChartType;
  return 'kice-bar';
}

export function normalizeThemePreset(raw: unknown): KiceThemePreset {
  return raw === 'kice-gothic' ? 'kice-gothic' : 'kice-print';
}

export function normalizeRenderMode(raw: unknown): KiceRenderMode {
  return raw === 'print' ? 'print' : 'interactive';
}

export function normalizeColorScheme(raw: unknown): KiceColorScheme {
  return raw === 'dark' ? 'dark' : 'light';
}

export function normalizeEasing(raw: unknown): KiceAnimationEasingOption {
  if (raw === 'easeOut' || raw === 'easeInOut' || raw === 'linear') return raw;
  return 'spring';
}

const HEX_COLOR_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function sanitizeBackgroundColor(raw: unknown, scheme: KiceColorScheme = 'light'): string {
  const fallback = scheme === 'dark' ? DARK_THEME_TOKENS.paper : '#FFFFFF';
  if (typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (trimmed === '') return fallback;
  if (trimmed === 'transparent') return 'transparent';
  if (HEX_COLOR_RE.test(trimmed)) return trimmed;
  return fallback;
}

function finiteOr(v: unknown, fallback: number): number {
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}

function positiveOr(v: unknown, fallback: number): number {
  return typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : fallback;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/**
 * Pure geometry derivation reading only declared canonical inputs (core.transform, core.bounds).
 */
export function deriveChartGeometry(
  props: Partial<KiceChartAspectProps> | undefined,
  entityId: string,
  view: WorldReadView,
): DerivedGeometry {
  const transform = (view.getCanonical(entityId, 'core.transform') ?? {}) as CanonicalTransform;
  const bounds = (view.getCanonical(entityId, 'core.bounds') ?? {}) as CanonicalBounds;
  const preset = findPresetById(props?.presetId) ?? findDefaultPresetForType(normalizeChartType(props?.chartType));

  return {
    x: finiteOr(transform.x, 0),
    y: finiteOr(transform.y, 0),
    width: Math.max(MIN_CHART_WIDTH, positiveOr(bounds.width, preset.defaultWidth)),
    height: Math.max(MIN_CHART_HEIGHT, positiveOr(bounds.height, preset.defaultHeight)),
    rotation: finiteOr(transform.rotation, 0),
  };
}

export interface ResolvedKiceChart {
  spec: KiceChartSpec;
  baseSpec: KiceChartSpec;
  chartType: KiceChartType;
  preset: KiceChartPreset;
  colorScheme: KiceColorScheme;
  themePreset: KiceThemePreset;
  renderMode: KiceRenderMode;
  animate: boolean;
  tooltip: boolean;
  animationDuration: number;
  animationEasing: KiceAnimationEasingOption;
  backgroundColor: string;
  usingFallback: boolean;
  validationErrors: KiceValidationIssue[];
}

function scaleFontSizes(base: KiceTheme['fontSize'], scale: number): KiceTheme['fontSize'] {
  if (Math.abs(scale - 1) < 0.005) return base;
  const s = (v: number) => Math.round(v * scale * 10) / 10;
  return {
    title: s(base.title),
    axisLabel: s(base.axisLabel),
    unit: s(base.unit),
    tick: s(base.tick),
    dataLabel: s(base.dataLabel),
    legend: s(base.legend),
    footnote: s(base.footnote),
    caption: s(base.caption),
  };
}

function applyAxisOverrides(
  axis: KiceAxisSpec | undefined,
  opts: { label?: string; unit?: string; showGrid: KiceGridOption; tickDir: KiceTickDirOption },
): KiceAxisSpec | undefined {
  const hasChange =
    opts.label !== undefined
    || opts.unit !== undefined
    || opts.showGrid !== 'auto'
    || opts.tickDir !== 'auto';
  if (!hasChange) return axis;
  const next: KiceAxisSpec = { ...(axis ?? {}) };
  if (opts.label !== undefined && opts.label !== (axis?.label ?? '')) {
    next.label = opts.label || undefined;
  }
  if (opts.unit !== undefined && opts.unit !== (axis?.unit ?? '')) {
    next.unit = opts.unit || undefined;
  }
  if (opts.showGrid === 'on') next.grid = true;
  else if (opts.showGrid === 'off') next.grid = false;
  if (opts.tickDir !== 'auto') next.tickDir = opts.tickDir;
  return next;
}

/**
 * Resolve canonical aspect props into a validated, ready-to-render KiceChartSpec
 * with all graphic, dark-mode, typography, stroke, and animation overrides applied.
 */
export function resolveKiceChartProps(
  rawProps?: Partial<KiceChartAspectProps>,
  frameSize?: { width: number; height: number },
): ResolvedKiceChart {
  const props = rawProps ?? {};
  const chartType = normalizeChartType(props.chartType);
  const preset = findPresetById(props.presetId) ?? findDefaultPresetForType(chartType);
  const colorScheme = normalizeColorScheme(props.colorScheme);
  const themePreset = normalizeThemePreset(props.themePreset);
  const renderMode = normalizeRenderMode(props.renderMode);
  const animate = props.animate !== false;
  const tooltip = props.tooltip !== false;
  const animationDuration = clamp(Math.round(finiteOr(props.animationDuration, 800)), 150, 2500);
  const animationEasing = normalizeEasing(props.animationEasing);

  // If backgroundColor is still default white while user switched to dark mode, automatically switch to dark paper
  const rawBg = props.backgroundColor;
  const effectiveBgInput =
    colorScheme === 'dark' && (rawBg === undefined || rawBg === '#FFFFFF' || rawBg === '#ffffff')
      ? DARK_THEME_TOKENS.paper
      : colorScheme === 'light' && rawBg === DARK_THEME_TOKENS.paper
        ? '#FFFFFF'
        : rawBg;
  const backgroundColor = sanitizeBackgroundColor(effectiveBgInput, colorScheme);

  let baseSpec: KiceChartSpec = preset.spec;
  let usingFallback = true;
  let validationErrors: KiceValidationIssue[] = [];

  if (typeof props.specJson === 'string' && props.specJson.trim().length > 0) {
    try {
      const parsed: unknown = JSON.parse(props.specJson);
      const check = validateKiceSpec(parsed);
      if (check.valid) {
        const typed = parsed as KiceChartSpec;
        if (typed.type === chartType) {
          baseSpec = typed;
          usingFallback = false;
        } else {
          baseSpec = findDefaultPresetForType(chartType).spec;
        }
      } else {
        validationErrors = check.errors;
      }
    } catch (error) {
      validationErrors = [{ path: '$', message: error instanceof Error ? error.message : 'Invalid JSON' }];
    }
  }

  // Resolve theme with dark mode, fontScale, gridDash, and stroke overrides
  const resolvedBaseTheme = resolveKiceTheme(baseSpec.theme ?? themePreset);
  const fontScale = clamp(finiteOr(props.fontScale, 1), 0.65, 1.6);
  const dataStrokeOverride = finiteOr(props.dataStrokeWidth, 0);
  const frameStrokeOverride = finiteOr(props.frameStrokeWidth, 0);
  const gridDashOpt: KiceGridDashOption =
    props.gridDash === 'fine' || props.gridDash === 'medium' || props.gridDash === 'wide' || props.gridDash === 'solid'
      ? props.gridDash
      : 'auto';

  const nextTheme: Partial<KiceTheme> = {
    ...resolvedBaseTheme,
    ...(colorScheme === 'dark'
      ? {
          paper: backgroundColor === 'transparent' ? 'none' : backgroundColor,
          ink: DARK_THEME_TOKENS.ink,
          inkMuted: DARK_THEME_TOKENS.inkMuted,
          grid: DARK_THEME_TOKENS.grid,
          fills: { ...DARK_THEME_TOKENS.fills },
        }
      : {
          paper: backgroundColor === 'transparent' ? 'none' : backgroundColor,
          ink: resolvedBaseTheme.ink || kicePrintTheme.ink,
          fills: { ...resolvedBaseTheme.fills },
        }),
    ...(themePreset === 'kice-gothic' ? { defaultVoice: 'gothic' as const } : {}),
    ...(gridDashOpt !== 'auto' ? { gridDash: GRID_DASH_MAP[gridDashOpt] } : {}),
    fontSize: scaleFontSizes(resolvedBaseTheme.fontSize, fontScale),
    stroke: {
      ...resolvedBaseTheme.stroke,
      ...(dataStrokeOverride > 0 ? { dataLine: dataStrokeOverride } : {}),
      ...(frameStrokeOverride > 0
        ? {
            frame: frameStrokeOverride,
            axis: Math.round((frameStrokeOverride + 0.05) * 100) / 100,
            barOutline: Math.round(frameStrokeOverride * 0.8 * 100) / 100,
          }
        : {}),
    },
  };

  const frameStyleOpt: KiceFrameOption =
    props.frameStyle === 'box' || props.frameStyle === 'axes' || props.frameStyle === 'u' || props.frameStyle === 'none'
      ? props.frameStyle
      : 'auto';
  const showGridOpt: KiceGridOption = props.showGrid === 'on' || props.showGrid === 'off' ? props.showGrid : 'auto';
  const tickDirOpt: KiceTickDirOption =
    props.tickDir === 'in' || props.tickDir === 'out' || props.tickDir === 'cross' || props.tickDir === 'none'
      ? props.tickDir
      : 'auto';
  const legendPosOpt: KiceLegendPosOption = props.legendPosition && props.legendPosition !== 'auto' ? props.legendPosition : 'auto';

  const nextWidth =
    frameSize && Number.isFinite(frameSize.width) && frameSize.width > 0
      ? Math.max(MIN_CHART_WIDTH, Math.round(frameSize.width))
      : undefined;
  const nextHeight =
    frameSize && Number.isFinite(frameSize.height) && frameSize.height > 0
      ? Math.max(MIN_CHART_HEIGHT, Math.round(frameSize.height))
      : undefined;

  const baseW = (baseSpec as { width?: number }).width ?? preset.defaultWidth;
  const baseH = (baseSpec as { height?: number }).height ?? preset.defaultHeight;

  const nextSpec: Record<string, unknown> = {
    ...baseSpec,
    theme: nextTheme,
    ...(nextWidth !== undefined ? { width: nextWidth } : {}),
    ...(nextHeight !== undefined ? { height: nextHeight } : {}),
    ...(typeof props.title === 'string' ? { title: props.title || undefined } : {}),
    ...(typeof props.caption === 'string' ? { caption: props.caption || undefined } : {}),
    ...(typeof props.source === 'string' ? { source: props.source || undefined } : {}),
    ...(frameStyleOpt !== 'auto' ? { frame: frameStyleOpt as KiceFrameStyle } : {}),
  };

  // Scale explicit plotRect proportionally when frame is resized
  const rawPlotRect = (baseSpec as { plotRect?: { x: number; y: number; w: number; h: number } }).plotRect;
  if (rawPlotRect && nextWidth !== undefined && nextHeight !== undefined && baseW > 0 && baseH > 0) {
    const sx = nextWidth / baseW;
    const sy = nextHeight / baseH;
    nextSpec.plotRect = {
      x: Math.round(rawPlotRect.x * sx * 10) / 10,
      y: Math.round(rawPlotRect.y * sy * 10) / 10,
      w: Math.max(40, Math.round(rawPlotRect.w * sx * 10) / 10),
      h: Math.max(40, Math.round(rawPlotRect.h * sy * 10) / 10),
    };
  }

  if (legendPosOpt !== 'auto') {
    const prevLegend = (baseSpec as { legend?: Record<string, unknown> }).legend ?? {};
    nextSpec.legend = { ...prevLegend, position: legendPosOpt };
  }

  // Axis overrides for Cartesian chart types
  if ('xAxis' in baseSpec || 'yAxis' in baseSpec || ['kice-bar', 'kice-line', 'kice-scatter', 'kice-combo', 'kice-phase', 'kice-area', 'kice-ts-diagram', 'kice-contour', 'kice-polarity-strip'].includes(baseSpec.type)) {
    const curX = (baseSpec as { xAxis?: KiceAxisSpec }).xAxis;
    const curY = (baseSpec as { yAxis?: KiceAxisSpec }).yAxis;
    const updatedX = applyAxisOverrides(curX, {
      label: typeof props.xAxisLabel === 'string' ? props.xAxisLabel : undefined,
      unit: typeof props.xUnit === 'string' ? props.xUnit : undefined,
      showGrid: showGridOpt,
      tickDir: tickDirOpt,
    });
    const updatedY = applyAxisOverrides(curY, {
      label: typeof props.yAxisLabel === 'string' ? props.yAxisLabel : undefined,
      unit: typeof props.yUnit === 'string' ? props.yUnit : undefined,
      showGrid: showGridOpt,
      tickDir: tickDirOpt,
    });
    if (updatedX !== undefined) nextSpec.xAxis = updatedX;
    if (updatedY !== undefined) nextSpec.yAxis = updatedY;
  }

  // Chart-specific graphic overrides
  if (baseSpec.type === 'kice-bar') {
    if (props.barOrientation === 'vertical' || props.barOrientation === 'horizontal') {
      nextSpec.orientation = props.barOrientation;
    }
    if (props.barLayout === 'grouped' || props.barLayout === 'stacked' || props.barLayout === 'percent') {
      nextSpec.layout = props.barLayout;
    }
    if (typeof props.showValues === 'boolean') {
      nextSpec.showValues = props.showValues;
    }
    if (typeof props.barWidthRatio === 'number' && Number.isFinite(props.barWidthRatio) && props.barWidthRatio > 0) {
      nextSpec.barWidthRatio = clamp(props.barWidthRatio, 0.25, 1.0);
    }
  } else if (baseSpec.type === 'kice-line') {
    const curveOpt = props.lineCurve && props.lineCurve !== 'auto' ? props.lineCurve : undefined;
    const markerOpt = props.markerShape && props.markerShape !== 'auto' ? props.markerShape : undefined;
    if (curveOpt || markerOpt || dataStrokeOverride > 0) {
      nextSpec.series = baseSpec.series.map(s => ({
        ...s,
        ...(curveOpt && !s.wave ? { curve: curveOpt } : {}),
        ...(markerOpt ? { marker: markerOpt } : {}),
        ...(dataStrokeOverride > 0 ? { strokeWidth: dataStrokeOverride } : {}),
      }));
    }
  } else if (baseSpec.type === 'kice-scatter') {
    const markerOpt = props.markerShape && props.markerShape !== 'auto' ? props.markerShape : undefined;
    if (markerOpt || dataStrokeOverride > 0) {
      nextSpec.series = baseSpec.series.map(s => ({
        ...s,
        ...(markerOpt && s.interactive !== false ? { marker: markerOpt } : {}),
        ...(dataStrokeOverride > 0 && s.connect ? { strokeWidth: dataStrokeOverride } : {}),
      }));
    }
  } else if (baseSpec.type === 'kice-pie') {
    if (typeof props.showValues === 'boolean') {
      nextSpec.showValues = props.showValues;
    }
  } else if (baseSpec.type === 'kice-panel') {
    // Propagate dark/light colorScheme theme & resize scaling to child panels cleanly
    const sx = nextWidth !== undefined && baseW > 0 ? nextWidth / baseW : 1;
    const sy = nextHeight !== undefined && baseH > 0 ? nextHeight / baseH : 1;
    const cols = baseSpec.columns ?? Math.max(1, baseSpec.panels.length);
    const rows = Math.max(1, Math.ceil(baseSpec.panels.length / cols));
    const gap = baseSpec.gap ?? 14;
    const pad = 16;
    const cellW = nextWidth !== undefined ? Math.max(110, Math.floor((nextWidth - pad * 2 - gap * Math.max(0, cols - 1)) / cols)) : undefined;
    const cellH = nextHeight !== undefined ? Math.max(90, Math.floor((nextHeight - pad * 2 - 28 - gap * Math.max(0, rows - 1)) / rows)) : undefined;

    nextSpec.panels = baseSpec.panels.map(child => {
      const childRec = child as { width?: number; height?: number };
      const scaledW = childRec.width !== undefined ? Math.max(110, Math.round(childRec.width * sx)) : cellW;
      const scaledH = childRec.height !== undefined ? Math.max(90, Math.round(childRec.height * sy)) : cellH;
      return {
        ...child,
        ...(nextWidth !== undefined && scaledW !== undefined ? { width: scaledW } : {}),
        ...(nextHeight !== undefined && scaledH !== undefined ? { height: scaledH } : {}),
        theme: {
          ...resolveKiceTheme(child.theme ?? baseSpec.theme ?? themePreset),
          ...(colorScheme === 'dark'
            ? {
                paper: backgroundColor === 'transparent' ? 'none' : backgroundColor,
                ink: DARK_THEME_TOKENS.ink,
                inkMuted: DARK_THEME_TOKENS.inkMuted,
                grid: DARK_THEME_TOKENS.grid,
                fills: { ...DARK_THEME_TOKENS.fills },
              }
            : {}),
        },
      };
    });
  }

  return {
    spec: nextSpec as unknown as KiceChartSpec,
    baseSpec,
    chartType: baseSpec.type,
    preset,
    colorScheme,
    themePreset,
    renderMode,
    animate,
    tooltip,
    animationDuration,
    animationEasing,
    backgroundColor,
    usingFallback,
    validationErrors,
  };
}
