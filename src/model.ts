import {
  KICE_CHART_TYPES,
  validateKiceSpec,
  type KiceChartSpec,
  type KiceThemePreset,
  type KiceValidationIssue,
} from 'kice-chart';
import type { CanonicalBounds, CanonicalTransform, DerivedGeometry, WorldReadView } from './alid-types';
import { findDefaultPresetForType, findPresetById, KICE_PRESETS, type KiceChartPreset } from './presets';

export type KiceChartType = KiceChartSpec['type'];
export type KiceRenderMode = 'interactive' | 'print';

export interface KiceChartAspectProps {
  chartType: KiceChartType;
  presetId: string;
  title: string;
  caption: string;
  source: string;
  themePreset: KiceThemePreset;
  renderMode: KiceRenderMode;
  animate: boolean;
  tooltip: boolean;
  backgroundColor: string;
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

export function createPropsFromPreset(
  preset: KiceChartPreset,
  overrides: Partial<Pick<KiceChartAspectProps, 'themePreset' | 'renderMode' | 'animate' | 'tooltip' | 'backgroundColor'>> = {},
): KiceChartAspectProps {
  return {
    chartType: preset.type,
    presetId: preset.id,
    title: preset.spec.title ?? '',
    caption: preset.spec.caption ?? '',
    source: preset.spec.source ?? '',
    themePreset: overrides.themePreset ?? 'kice-print',
    renderMode: overrides.renderMode ?? 'interactive',
    animate: overrides.animate ?? true,
    tooltip: overrides.tooltip ?? true,
    backgroundColor: overrides.backgroundColor ?? '#FFFFFF',
    specJson: JSON.stringify(preset.spec, null, 2),
  };
}

export const CHART_DEFAULTS: KiceChartAspectProps = Object.freeze(createPropsFromPreset(KICE_PRESETS[0]!));

export function normalizeChartType(raw: unknown): KiceChartType {
  if (typeof raw === 'string' && KICE_TYPE_SET.has(raw)) {
    return raw as KiceChartType;
  }
  return 'kice-bar';
}

export function normalizeThemePreset(raw: unknown): KiceThemePreset {
  return raw === 'kice-gothic' ? 'kice-gothic' : 'kice-print';
}

export function normalizeRenderMode(raw: unknown): KiceRenderMode {
  return raw === 'print' ? 'print' : 'interactive';
}

const HEX_COLOR_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function sanitizeBackgroundColor(raw: unknown): string {
  if (typeof raw !== 'string') return '#FFFFFF';
  const trimmed = raw.trim();
  if (trimmed === '' || trimmed === 'transparent') return trimmed || '#FFFFFF';
  if (HEX_COLOR_RE.test(trimmed)) return trimmed;
  return '#FFFFFF';
}

function finiteOr(v: unknown, fallback: number): number {
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}

function positiveOr(v: unknown, fallback: number): number {
  return typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : fallback;
}

/**
 * Pure geometry derivation reading only declared canonical inputs (core.transform, core.bounds).
 * Guarantees finite, deterministic output even when imported bounds are missing or invalid.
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
  chartType: KiceChartType;
  preset: KiceChartPreset;
  themePreset: KiceThemePreset;
  renderMode: KiceRenderMode;
  animate: boolean;
  tooltip: boolean;
  backgroundColor: string;
  usingFallback: boolean;
  validationErrors: KiceValidationIssue[];
}

/**
 * Resolve canonical aspect props into a validated, ready-to-render KiceChartSpec.
 * Never throws: malformed JSON or invalid specs gracefully fall back to the chartType preset.
 */
export function resolveKiceChartProps(rawProps?: Partial<KiceChartAspectProps>): ResolvedKiceChart {
  const props = rawProps ?? {};
  const chartType = normalizeChartType(props.chartType);
  const preset = findPresetById(props.presetId) ?? findDefaultPresetForType(chartType);
  const themePreset = normalizeThemePreset(props.themePreset);
  const renderMode = normalizeRenderMode(props.renderMode);
  const animate = props.animate !== false;
  const tooltip = props.tooltip !== false;
  const backgroundColor = sanitizeBackgroundColor(props.backgroundColor);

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
      validationErrors = [
        {
          path: '$',
          message: error instanceof Error ? error.message : 'Invalid JSON',
        },
      ];
    }
  }

  const mergedTheme =
    typeof baseSpec.theme === 'object' && baseSpec.theme !== null
      ? { ...baseSpec.theme, paper: backgroundColor === 'transparent' ? 'none' : backgroundColor }
      : themePreset === 'kice-gothic'
        ? { defaultVoice: 'gothic' as const, paper: backgroundColor === 'transparent' ? 'none' : backgroundColor }
        : backgroundColor !== '#FFFFFF'
          ? { paper: backgroundColor === 'transparent' ? 'none' : backgroundColor }
          : baseSpec.theme;

  const spec: KiceChartSpec = {
    ...baseSpec,
    ...(typeof props.title === 'string' ? { title: props.title || undefined } : {}),
    ...(typeof props.caption === 'string' ? { caption: props.caption || undefined } : {}),
    ...(typeof props.source === 'string' ? { source: props.source || undefined } : {}),
    ...(mergedTheme !== undefined ? { theme: mergedTheme } : {}),
  };

  return {
    spec,
    chartType: spec.type,
    preset,
    themePreset,
    renderMode,
    animate,
    tooltip,
    backgroundColor,
    usingFallback,
    validationErrors,
  };
}
