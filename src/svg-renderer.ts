import { escXml, renderKiceChart } from 'kice-chart';
import type { DerivedGeometry } from './alid-types';
import { DEFAULT_CHART_HEIGHT, DEFAULT_CHART_WIDTH, resolveKiceChartProps, type KiceChartAspectProps } from './model';

function safeEntityPrefix(entityId: string): string {
  const cleaned = String(entityId || 'chart').replace(/[^a-zA-Z0-9_-]/g, '_');
  return `kc_${cleaned}`;
}

/**
 * Pure zero-DOM publication SVG renderer for `diagram.kice-chart.chart`.
 * Renders identically whether the entity is offscreen or never mounted in DOM.
 */
export function renderKiceChartSvg(
  props: Partial<KiceChartAspectProps> | undefined,
  derived: DerivedGeometry | undefined,
  entityId = 'chart',
): { svg: string } {
  const geom: DerivedGeometry = derived ?? {
    x: 0,
    y: 0,
    width: DEFAULT_CHART_WIDTH,
    height: DEFAULT_CHART_HEIGHT,
    rotation: 0,
  };
  const x = Number.isFinite(geom.x) ? geom.x : 0;
  const y = Number.isFinite(geom.y) ? geom.y : 0;
  const width = Math.max(160, Math.round(Number.isFinite(geom.width) ? geom.width : DEFAULT_CHART_WIDTH));
  const height = Math.max(120, Math.round(Number.isFinite(geom.height) ? geom.height : DEFAULT_CHART_HEIGHT));
  const rotationDeg = Number.isFinite(geom.rotation) ? (geom.rotation * 180) / Math.PI : 0;

  const resolved = resolveKiceChartProps(props, { width, height });
  const idPrefix = safeEntityPrefix(entityId);
  const rendered = renderKiceChart(resolved.spec, { idPrefix, skipValidation: true });

  // Strip outer <svg ...>...</svg> tag to embed inside the host's positioned <svg> viewport cleanly
  const innerMatch = /^<svg[^>]*>([\s\S]*)<\/svg>$/.exec(rendered.svg.trim());
  const innerMarkup = innerMatch ? innerMatch[1] : '';
  const viewBox = `0 0 ${rendered.width} ${rendered.height}`;

  const transformAttr =
    Math.abs(rotationDeg) > 1e-6
      ? `translate(${x},${y}) rotate(${rotationDeg},${width / 2},${height / 2})`
      : `translate(${x},${y})`;

  const bgFill = resolved.backgroundColor === 'transparent' ? 'none' : resolved.backgroundColor;
  const bgRect =
    bgFill !== 'none'
      ? `<rect width="${width}" height="${height}" fill="${escXml(bgFill)}"/>`
      : '';

  const svg =
    `<g transform="${transformAttr}" data-kice-chart-type="${escXml(resolved.chartType)}" data-kice-color-scheme="${escXml(resolved.colorScheme)}">` +
    bgRect +
    `<svg width="${width}" height="${height}" viewBox="${escXml(viewBox)}" preserveAspectRatio="xMidYMid meet">` +
    innerMarkup +
    `</svg>` +
    `</g>`;

  return { svg };
}
