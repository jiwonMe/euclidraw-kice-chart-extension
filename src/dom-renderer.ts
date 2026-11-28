import React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { KiceChart, kiceBaseCss } from 'kice-chart/react';
import type { DerivedGeometry } from './alid-types';
import { DEFAULT_CHART_HEIGHT, DEFAULT_CHART_WIDTH, resolveKiceChartProps, type KiceChartAspectProps } from './model';
import { renderKiceChartSvg } from './svg-renderer';

interface MountedEntry {
  root: Root;
  mountNode: HTMLDivElement;
  gen: number;
}

const mountedRoots = new WeakMap<object, MountedEntry>();
const injectedDocs = new WeakSet<Document>();

let globalReplayCounter = 0;
const replayListeners = new Set<() => void>();

/** Triggers animation replay across mounted KICE charts in the canvas. */
export function triggerKiceChartReplay(): number {
  globalReplayCounter += 1;
  for (const listener of replayListeners) listener();
  return globalReplayCounter;
}

function ensureDocumentCss(doc: Document | null | undefined): void {
  if (!doc || typeof doc.createElement !== 'function' || injectedDocs.has(doc)) return;
  try {
    if (!doc.getElementById?.('kice-chart-extension-css')) {
      const style = doc.createElement('style');
      style.id = 'kice-chart-extension-css';
      style.textContent = [
        kiceBaseCss,
        '[data-role="kice-chart-mount"] .kc-root { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }',
        '[data-role="kice-chart-mount"] .kc-svg { width: 100%; height: 100%; max-width: 100%; max-height: 100%; display: block; }',
      ].join('\n');
      (doc.head ?? doc.documentElement)?.appendChild?.(style);
    }
    injectedDocs.add(doc);
  } catch {
    // Ignore read-only synthetic documents
  }
}

function KiceCanvasIsland({
  resolved,
  entityId,
}: {
  resolved: ReturnType<typeof resolveKiceChartProps>;
  entityId: string;
}) {
  const [replayKey, setReplayKey] = React.useState(globalReplayCounter);

  React.useEffect(() => {
    const onReplay = () => setReplayKey(globalReplayCounter);
    replayListeners.add(onReplay);
    return () => {
      replayListeners.delete(onReplay);
    };
  }, []);

  const idPrefix = `kc_${String(entityId).replace(/[^a-zA-Z0-9_-]/g, '_')}`;
  return React.createElement(KiceChart, {
    spec: resolved.spec,
    idPrefix,
    animate: resolved.animate,
    tooltip: resolved.tooltip,
    duration: resolved.animationDuration,
    easing: resolved.animationEasing,
    animateOnView: false,
    replayKey,
    style: { width: '100%', height: '100%' },
  });
}

/**
 * Interactive DOM island renderer for `diagram.kice-chart.chart`.
 * Only styles its own child mount node — never touches the host wrapper's transform/bounds.
 */
export function renderKiceChartDom(
  hostEl: HTMLElement | { innerHTML: string } | null | undefined,
  props: Partial<KiceChartAspectProps> | undefined,
  derived: DerivedGeometry | undefined,
  entityId = 'chart',
): () => void {
  if (!hostEl) return () => {};

  const geom: DerivedGeometry = derived ?? {
    x: 0,
    y: 0,
    width: DEFAULT_CHART_WIDTH,
    height: DEFAULT_CHART_HEIGHT,
    rotation: 0,
  };
  const width = Math.max(160, Math.round(Number.isFinite(geom.width) ? geom.width : DEFAULT_CHART_WIDTH));
  const height = Math.max(120, Math.round(Number.isFinite(geom.height) ? geom.height : DEFAULT_CHART_HEIGHT));
  const resolved = resolveKiceChartProps(props, { width, height });

  const el = hostEl as HTMLElement;
  if (el.dataset) {
    el.dataset.kiceChartType = resolved.chartType;
    el.dataset.kiceRenderMode = resolved.renderMode;
    el.dataset.kiceColorScheme = resolved.colorScheme;
    el.dataset.kiceThemePreset = resolved.themePreset;
  }

  const doc = el.ownerDocument;
  // Static print mode OR lightweight non-DOM test container -> pure SVG output
  if (resolved.renderMode === 'print' || !doc || typeof doc.createElement !== 'function') {
    const oldRoot = mountedRoots.get(el);
    if (oldRoot) {
      try {
        oldRoot.root.unmount();
      } catch {
        // Ignore unmount errors
      }
      mountedRoots.delete(el);
    }
    const { svg } = renderKiceChartSvg(props, { ...geom, x: 0, y: 0, rotation: 0 }, entityId);
    const markup = `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
    el.innerHTML = markup;
    return () => {
      if (el.innerHTML === markup) el.innerHTML = '';
    };
  }

  ensureDocumentCss(doc);

  let entry = mountedRoots.get(el);
  if (!entry || !el.contains?.(entry.mountNode)) {
    const mountNode = doc.createElement('div');
    mountNode.dataset.role = 'kice-chart-mount';
    el.replaceChildren(mountNode);
    const root = createRoot(mountNode);
    entry = { root, mountNode, gen: 0 };
    mountedRoots.set(el, entry);
  }

  const bg = resolved.backgroundColor === 'transparent' ? 'transparent' : resolved.backgroundColor;
  entry.mountNode.style.cssText =
    `width:${width}px;height:${height}px;box-sizing:border-box;position:relative;overflow:visible;` +
    `display:flex;align-items:center;justify-content:center;background:${bg};user-select:none;`;

  const renderGen = ++entry.gen;
  entry.root.render(React.createElement(KiceCanvasIsland, { resolved, entityId }));

  return () => {
    const current = entry;
    queueMicrotask(() => {
      if (!current) return;
      if (current.gen === renderGen || !el.contains?.(current.mountNode)) {
        try {
          if (mountedRoots.get(el) === current) current.root.unmount();
        } catch {
          // Ignore unmount errors on detached hosts
        }
        if (mountedRoots.get(el) === current) {
          mountedRoots.delete(el);
        }
      }
    });
  };
}
