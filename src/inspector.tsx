import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type {
  KiceAnnotation,
  KiceAreaSpec,
  KiceAxisSpec,
  KiceBarSpec,
  KiceChartSpec,
  KiceComboSpec,
  KiceContourSpec,
  KiceElevationZoneSpec,
  KiceEnergyBandSpec,
  KiceEnergyLevelSpec,
  KiceFrameSides,
  KiceLegendPosition,
  KiceLineSpec,
  KiceNumberLineSpec,
  KicePanelSpec,
  KicePhaseSpec,
  KicePiePlot,
  KicePieSpec,
  KicePolarityStripSpec,
  KicePolarSpec,
  KicePyramidSpec,
  KiceReactionPathSpec,
  KiceScatterSpec,
  KiceSpectrumSpec,
  KiceTableSpec,
  KiceTernarySpec,
  KiceTreemapSpec,
  KiceTSDiagramSpec,
  KiceWindBarbSpec,
} from 'kice-chart';
import type { ExtensionPanelSpec, PanelHostContext, WorldReadView } from './alid-types';
import {
  CHART_CAPABILITIES,
  getChartCapabilities,
  KICE_CURVE_OPTIONS,
  KICE_FILL_OPTIONS,
  KICE_LINE_STYLE_OPTIONS,
  KICE_MARKER_OPTIONS,
} from './capabilities';
import { CHART_ASPECT_ID, EXTENSION_ID, INSPECTOR_PANEL_ID } from './manifest';
import { resolveKiceChartProps, type KiceChartAspectProps, type KiceChartType } from './model';
import { KICE_PRESETS } from './presets';

const INSPECTOR_ICON = Object.freeze({
  paths: Object.freeze(['M4 6h12', 'M4 10h12', 'M4 14h12', 'M8 4v4', 'M13 8v4', 'M7 12v4']),
});

function readSelectedChart(
  world: WorldReadView | undefined,
  selectedIds: readonly string[] | undefined,
): { id: string; props: Partial<KiceChartAspectProps> } | null {
  if (!world || !Array.isArray(selectedIds)) return null;
  for (const id of selectedIds) {
    const props = world.getCanonical(id, CHART_ASPECT_ID) as Partial<KiceChartAspectProps> | undefined;
    if (props) return { id, props };
  }
  return null;
}

const s = {
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '8px 0',
    fontSize: '11.5px',
    lineHeight: 1.4,
    color: 'var(--alid-text, inherit)',
    fontFamily: 'var(--alid-font, inherit)',
  } as React.CSSProperties,
  section: {
    border: '1px solid var(--alid-border-subtle, #e4e4e7)',
    borderRadius: 'var(--alid-radius-small, 6px)',
    background: 'var(--alid-bg-elevated, var(--alid-bg-surface, transparent))',
    overflow: 'hidden',
  } as React.CSSProperties,
  secHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    padding: '7px 10px',
    border: 'none',
    background: 'var(--alid-bg-muted, rgba(128,128,128,0.06))',
    color: 'var(--alid-text, inherit)',
    fontWeight: 600,
    fontSize: '11.5px',
    cursor: 'pointer',
    textAlign: 'left',
  } as React.CSSProperties,
  secBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '7px',
    padding: '9px 10px',
    borderTop: '1px solid var(--alid-border-subtle, #e4e4e7)',
  } as React.CSSProperties,
  row: {
    display: 'grid',
    gridTemplateColumns: '86px minmax(0, 1fr)',
    alignItems: 'center',
    gap: '6px',
  } as React.CSSProperties,
  label: {
    fontSize: '11px',
    color: 'var(--alid-text-secondary, var(--alid-text-muted, #71717a))',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  } as React.CSSProperties,
  input: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '4px 6px',
    borderRadius: 'var(--alid-control-radius, 4px)',
    border: '1px solid var(--alid-border-strong, #d4d4d8)',
    background: 'var(--alid-bg-surface, transparent)',
    color: 'var(--alid-text, inherit)',
    fontSize: '11.5px',
    outline: 'none',
  } as React.CSSProperties,
  select: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '4px 6px',
    borderRadius: 'var(--alid-control-radius, 4px)',
    border: '1px solid var(--alid-border-strong, #d4d4d8)',
    background: 'var(--alid-bg-surface, transparent)',
    color: 'var(--alid-text, inherit)',
    fontSize: '11.5px',
    outline: 'none',
  } as React.CSSProperties,
  segWrap: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '2px',
    padding: '2px',
    borderRadius: 'var(--alid-control-radius, 4px)',
    background: 'var(--alid-bg-muted, rgba(128,128,128,0.1))',
    border: '1px solid var(--alid-border-subtle, #e4e4e7)',
  } as React.CSSProperties,
  subCard: {
    padding: '7px 8px',
    borderRadius: '4px',
    border: '1px solid var(--alid-border-subtle, #e4e4e7)',
    background: 'var(--alid-bg-surface, transparent)',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  } as React.CSSProperties,
  btn: {
    padding: '3px 7px',
    borderRadius: 'var(--alid-control-radius, 4px)',
    border: '1px solid var(--alid-border-strong, #d4d4d8)',
    background: 'var(--alid-bg-muted, transparent)',
    color: 'var(--alid-text, inherit)',
    cursor: 'pointer',
    fontSize: '11px',
  } as React.CSSProperties,
  badge: {
    fontSize: '10px',
    padding: '1px 6px',
    borderRadius: '999px',
    background: 'var(--alid-accent-soft, rgba(0,143,240,0.12))',
    color: 'var(--alid-accent, #008FF0)',
    fontWeight: 600,
  } as React.CSSProperties,
};

function Section({
  title,
  badge,
  defaultOpen = true,
  children,
}: {
  title: string;
  badge?: string;
  defaultOpen?: boolean;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return React.createElement(
    'section',
    { style: s.section },
    React.createElement(
      'button',
      { type: 'button', onClick: () => setOpen(v => !v), style: s.secHead },
      React.createElement(
        'span',
        { style: { display: 'inline-flex', alignItems: 'center', gap: '6px' } },
        title,
        badge ? React.createElement('span', { style: s.badge }, badge) : null,
      ),
      React.createElement('span', { style: { fontSize: '10px', color: 'var(--alid-text-muted, #71717a)' } }, open ? '▾' : '▸'),
    ),
    open ? React.createElement('div', { style: s.secBody }, children) : null,
  );
}

function Row({ label, children }: { label: string; children?: React.ReactNode }) {
  return React.createElement(
    'div',
    { style: s.row },
    React.createElement('span', { style: s.label, title: label }, label),
    React.createElement('div', { style: { minWidth: 0 } }, children),
  );
}

function Seg({
  value,
  options,
  onChange,
}: {
  value: string;
  options: readonly { label: string; value: string }[];
  onChange: (v: string) => void;
}) {
  return React.createElement(
    'div',
    { style: s.segWrap },
    ...options.map(opt => {
      const active = value === opt.value;
      return React.createElement(
        'button',
        {
          key: opt.value,
          type: 'button',
          onClick: () => onChange(opt.value),
          style: {
            flex: '1 1 auto',
            padding: '3px 6px',
            border: 'none',
            borderRadius: '3px',
            fontSize: '10.5px',
            fontWeight: active ? 600 : 500,
            cursor: 'pointer',
            background: active ? 'var(--alid-accent, #008FF0)' : 'transparent',
            color: active ? 'var(--alid-accent-contrast, #ffffff)' : 'var(--alid-text-secondary, inherit)',
            whiteSpace: 'nowrap',
          },
        },
        opt.label,
      );
    }),
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: string }) {
  return React.createElement(
    'label',
    { style: { display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '11px' } },
    React.createElement('input', {
      type: 'checkbox',
      checked,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.checked),
    }),
    label ? React.createElement('span', null, label) : null,
  );
}

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  suffix = '',
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  onChange: (v: number) => void;
}) {
  return React.createElement(
    Row,
    { label },
    React.createElement(
      'div',
      { style: { display: 'flex', alignItems: 'center', gap: '6px' } },
      React.createElement('input', {
        type: 'range',
        min,
        max,
        step,
        value,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => onChange(Number(e.target.value)),
        style: { flex: 1, minWidth: 0 },
      }),
      React.createElement(
        'span',
        {
          style: {
            fontFamily: 'var(--alid-font-mono, monospace)',
            fontSize: '10.5px',
            minWidth: '38px',
            textAlign: 'right',
            color: 'var(--alid-text-muted, #71717a)',
          },
        },
        `${Number(value.toFixed(2))}${suffix}`,
      ),
    ),
  );
}

function NumInput({
  value,
  placeholder,
  step,
  onChange,
}: {
  value: number | undefined;
  placeholder?: string;
  step?: number;
  onChange: (v: number | undefined) => void;
}) {
  return React.createElement('input', {
    type: 'number',
    step: step ?? 'any',
    value: value === undefined || !Number.isFinite(value) ? '' : String(value),
    placeholder: placeholder ?? '자동',
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.trim();
      if (!raw) onChange(undefined);
      else {
        const n = Number(raw);
        if (Number.isFinite(n)) onChange(n);
      }
    },
    style: { ...s.input, fontFamily: 'var(--alid-font-mono, monospace)' },
  });
}

function Select({
  value,
  options,
  onChange,
}: {
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (v: string) => void;
}) {
  return React.createElement(
    'select',
    {
      value,
      onChange: (e: React.ChangeEvent<HTMLSelectElement>) => onChange(e.target.value),
      style: s.select,
    },
    ...options.map(o => React.createElement('option', { key: o.value, value: o.value }, o.label)),
  );
}

function parseNumberList(raw: string): number[] | undefined {
  const nums = raw
    .split(/[\s,]+/)
    .map(t => Number(t.trim()))
    .filter(n => Number.isFinite(n));
  return nums.length > 0 ? nums : undefined;
}

function AxisEditor({
  axis,
  isY,
  onChange,
}: {
  axis: KiceAxisSpec;
  isY: boolean;
  onChange: (next: KiceAxisSpec) => void;
}) {
  const patch = (p: Partial<KiceAxisSpec>) => onChange({ ...axis, ...p });
  const domMin = axis.domain?.[0];
  const domMax = axis.domain?.[1];

  return React.createElement(
    'div',
    { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
    React.createElement(
      Row,
      { label: '축 제목' },
      React.createElement('input', {
        type: 'text',
        value: axis.label ?? '',
        placeholder: '예: 시간, $E_k$',
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => patch({ label: e.target.value || undefined }),
        style: s.input,
      }),
    ),
    React.createElement(
      Row,
      { label: '단위' },
      React.createElement('input', {
        type: 'text',
        value: axis.unit ?? '',
        placeholder: '예: (℃), (%), (s)',
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => patch({ unit: e.target.value || undefined }),
        style: s.input,
      }),
    ),
    React.createElement(
      Row,
      { label: '범위 [최소, 최대]' },
      React.createElement(
        'div',
        { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } },
        React.createElement(NumInput, {
          value: domMin,
          placeholder: '최소',
          onChange: v => {
            if (v === undefined && domMax === undefined) patch({ domain: undefined });
            else patch({ domain: [v ?? 0, domMax ?? (v ?? 0) + 10] });
          },
        }),
        React.createElement(NumInput, {
          value: domMax,
          placeholder: '최대',
          onChange: v => {
            if (domMin === undefined && v === undefined) patch({ domain: undefined });
            else patch({ domain: [domMin ?? 0, v ?? (domMin ?? 0) + 10] });
          },
        }),
      ),
    ),
    React.createElement(
      Row,
      { label: '눈금 간격 / 보조' },
      React.createElement(
        'div',
        { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } },
        React.createElement(NumInput, {
          value: axis.step,
          placeholder: '간격(자동)',
          onChange: v => patch({ step: v && v > 0 ? v : undefined }),
        }),
        React.createElement(NumInput, {
          value: axis.minorSubdivisions,
          placeholder: '보조분할(0)',
          step: 1,
          onChange: v => patch({ minorSubdivisions: v && v >= 2 ? Math.round(v) : undefined }),
        }),
      ),
    ),
    React.createElement(
      Row,
      { label: '척도 / 눈금' },
      React.createElement(
        'div',
        { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } },
        React.createElement(Select, {
          value: axis.scale ?? 'linear',
          options: [
            { value: 'linear', label: '선형(linear)' },
            { value: 'log', label: '로그(log)' },
          ],
          onChange: v => patch({ scale: v as 'linear' | 'log' }),
        }),
        React.createElement(Select, {
          value: axis.tickDir ?? 'in',
          options: [
            { value: 'in', label: '눈금: 안쪽' },
            { value: 'out', label: '눈금: 바깥' },
            { value: 'cross', label: '눈금: 십자' },
            { value: 'none', label: '눈금: 없음' },
          ],
          onChange: v => patch({ tickDir: v as KiceAxisSpec['tickDir'] }),
        }),
      ),
    ),
    React.createElement(
      Row,
      { label: '제목 방향·정렬' },
      React.createElement(
        'div',
        { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } },
        React.createElement(Select, {
          value: axis.labelLayout?.orientation ?? (isY && axis.verticalStack !== false ? 'vertical' : 'horizontal'),
          options: [
            { value: 'vertical', label: '세로쓰기' },
            { value: 'horizontal', label: '가로쓰기' },
          ],
          onChange: v =>
            patch({
              verticalStack: v === 'vertical',
              labelLayout: { ...(axis.labelLayout ?? {}), orientation: v as 'vertical' | 'horizontal' },
            }),
        }),
        React.createElement(Select, {
          value: axis.labelLayout?.align ?? 'center',
          options: [
            { value: 'top', label: '끝(화살표)' },
            { value: 'center', label: '중앙' },
            { value: 'bottom', label: '하단' },
          ],
          onChange: v => patch({ labelLayout: { ...(axis.labelLayout ?? {}), align: v as 'top' | 'center' | 'bottom' } }),
        }),
      ),
    ),
    React.createElement(
      'div',
      { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 8px', paddingTop: '2px' } },
      React.createElement(Toggle, { checked: Boolean(axis.grid), onChange: v => patch({ grid: v }), label: '주 격자선' }),
      React.createElement(Toggle, { checked: Boolean(axis.minorGrid), onChange: v => patch({ minorGrid: v }), label: '보조 격자선' }),
      React.createElement(Toggle, { checked: Boolean(axis.reverse), onChange: v => patch({ reverse: v }), label: '역방향 축' }),
      React.createElement(Toggle, { checked: Boolean(axis.axisBreak), onChange: v => patch({ axisBreak: v }), label: '축 생략 (≈)' }),
      React.createElement(Toggle, { checked: Boolean(axis.crossZero), onChange: v => patch({ crossZero: v }), label: '0 관통축' }),
      React.createElement(Toggle, { checked: Boolean(axis.arrow), onChange: v => patch({ arrow: v }), label: '끝 화살표' }),
      React.createElement(Toggle, { checked: Boolean(axis.arrowStart), onChange: v => patch({ arrowStart: v }), label: '양방향 화살표' }),
      React.createElement(Toggle, { checked: Boolean(axis.showOrigin), onChange: v => patch({ showOrigin: v }), label: '원점 0 표시' }),
      React.createElement(Toggle, { checked: Boolean(axis.hideLabels), onChange: v => patch({ hideLabels: v }), label: '눈금값 숨김' }),
      React.createElement(Toggle, { checked: Boolean(axis.hideZero), onChange: v => patch({ hideZero: v }), label: '0 눈금 숨김' }),
    ),
  );
}

function AnnotationsEditor({
  annotations,
  onChange,
}: {
  annotations: KiceAnnotation[];
  onChange: (next: KiceAnnotation[]) => void;
}) {
  const add = (ann: KiceAnnotation) => onChange([...annotations, ann]);
  const remove = (idx: number) => onChange(annotations.filter((_, i) => i !== idx));
  const update = (idx: number, next: KiceAnnotation) => onChange(annotations.map((a, i) => (i === idx ? next : a)));

  return React.createElement(
    'div',
    { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
    React.createElement(
      'div',
      { style: { display: 'flex', flexWrap: 'wrap', gap: '4px' } },
      React.createElement('button', { type: 'button', style: s.btn, onClick: () => add({ kind: 'dropline', x: 1, y: 1 }) }, '+ 보조선'),
      React.createElement('button', { type: 'button', style: s.btn, onClick: () => add({ kind: 'hline', value: 0, label: '기준선' }) }, '+ 가로선'),
      React.createElement('button', { type: 'button', style: s.btn, onClick: () => add({ kind: 'vline', value: 1, label: 't₁' }) }, '+ 세로선'),
      React.createElement('button', { type: 'button', style: s.btn, onClick: () => add({ kind: 'span', from: 0, to: 1, label: '구간' }) }, '+ 구간'),
      React.createElement('button', { type: 'button', style: s.btn, onClick: () => add({ kind: 'xband', from: 0, to: 1, label: '구간음영' }) }, '+ 음영띠'),
      React.createElement('button', { type: 'button', style: s.btn, onClick: () => add({ kind: 'callout', x: 1, y: 1, text: 'A' }) }, '+ 콜아웃'),
    ),
    annotations.length === 0
      ? React.createElement('div', { style: { fontSize: '11px', color: 'var(--alid-text-muted, #71717a)' } }, '등록된 보조선·주석이 없습니다.')
      : null,
    ...annotations.map((ann, idx) =>
      React.createElement(
        'div',
        { key: idx, style: s.subCard },
        React.createElement(
          'div',
          { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
          React.createElement('strong', { style: { fontSize: '11px' } }, `#${idx + 1} ${ann.kind}`),
          React.createElement('button', { type: 'button', style: s.btn, onClick: () => remove(idx) }, '삭제'),
        ),
        ann.kind === 'dropline'
          ? React.createElement(
              'div',
              { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } },
              React.createElement(NumInput, { value: typeof ann.x === 'number' ? ann.x : undefined, placeholder: 'x', onChange: v => update(idx, { ...ann, x: v ?? 0 }) }),
              React.createElement(NumInput, { value: ann.y, placeholder: 'y', onChange: v => update(idx, { ...ann, y: v ?? 0 }) }),
              React.createElement('input', { type: 'text', value: ann.xLabel ?? '', placeholder: 'X축 표기', onChange: (e: React.ChangeEvent<HTMLInputElement>) => update(idx, { ...ann, xLabel: e.target.value || undefined }), style: s.input }),
              React.createElement('input', { type: 'text', value: ann.yLabel ?? '', placeholder: 'Y축 표기', onChange: (e: React.ChangeEvent<HTMLInputElement>) => update(idx, { ...ann, yLabel: e.target.value || undefined }), style: s.input }),
            )
          : ann.kind === 'hline' || ann.kind === 'vline'
            ? React.createElement(
                'div',
                { style: { display: 'grid', gridTemplateColumns: '76px 1fr', gap: '4px' } },
                React.createElement(NumInput, { value: typeof ann.value === 'number' ? ann.value : undefined, placeholder: '값', onChange: v => update(idx, { ...ann, value: v ?? 0 }) }),
                React.createElement('input', { type: 'text', value: ann.label ?? '', placeholder: '라벨', onChange: (e: React.ChangeEvent<HTMLInputElement>) => update(idx, { ...ann, label: e.target.value || undefined }), style: s.input }),
              )
            : ann.kind === 'span'
              ? React.createElement(
                  'div',
                  { style: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px' } },
                  React.createElement(NumInput, { value: typeof ann.from === 'number' ? ann.from : undefined, placeholder: '시작', onChange: v => update(idx, { ...ann, from: v ?? 0 }) }),
                  React.createElement(NumInput, { value: typeof ann.to === 'number' ? ann.to : undefined, placeholder: '끝', onChange: v => update(idx, { ...ann, to: v ?? 1 }) }),
                  React.createElement('input', { type: 'text', value: ann.label ?? '', placeholder: '라벨', onChange: (e: React.ChangeEvent<HTMLInputElement>) => update(idx, { ...ann, label: e.target.value || undefined }), style: s.input }),
                )
              : ann.kind === 'xband' || ann.kind === 'yband'
                ? React.createElement(
                    'div',
                    { style: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px' } },
                    React.createElement(NumInput, { value: ann.from, placeholder: '시작', onChange: v => update(idx, { ...ann, from: v ?? 0 }) }),
                    React.createElement(NumInput, { value: ann.to, placeholder: '끝', onChange: v => update(idx, { ...ann, to: v ?? 1 }) }),
                    React.createElement('input', { type: 'text', value: ann.label ?? '', placeholder: '라벨', onChange: (e: React.ChangeEvent<HTMLInputElement>) => update(idx, { ...ann, label: e.target.value || undefined }), style: s.input }),
                  )
                : ann.kind === 'callout'
                  ? React.createElement(
                      'div',
                      { style: { display: 'grid', gridTemplateColumns: '64px 64px 1fr', gap: '4px' } },
                      React.createElement(NumInput, { value: typeof ann.x === 'number' ? ann.x : undefined, placeholder: 'x', onChange: v => update(idx, { ...ann, x: v ?? 0 }) }),
                      React.createElement(NumInput, { value: ann.y, placeholder: 'y', onChange: v => update(idx, { ...ann, y: v ?? 0 }) }),
                      React.createElement('input', { type: 'text', value: ann.text, placeholder: '텍스트', onChange: (e: React.ChangeEvent<HTMLInputElement>) => update(idx, { ...ann, text: e.target.value }), style: s.input }),
                    )
                  : React.createElement('div', { style: { fontSize: '10.5px', color: 'var(--alid-text-muted, #71717a)' } }, JSON.stringify(ann)),
      ),
    ),
  );
}

function TypeSpecificSection({
  spec,
  onPatchSpec,
}: {
  spec: KiceChartSpec;
  onPatchSpec: (next: KiceChartSpec) => void;
}) {
  switch (spec.type) {
    case 'kice-bar': {
      const b = spec as KiceBarSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(Row, { label: '막대 방향' }, React.createElement(Seg, { value: b.orientation ?? 'vertical', options: [{ label: '세로', value: 'vertical' }, { label: '가로', value: 'horizontal' }], onChange: v => onPatchSpec({ ...b, orientation: v as 'vertical' | 'horizontal' }) })),
        React.createElement(Row, { label: '배치 유형' }, React.createElement(Seg, { value: b.layout ?? 'grouped', options: [{ label: '묶음', value: 'grouped' }, { label: '누적', value: 'stacked' }, { label: '100%', value: 'percent' }], onChange: v => onPatchSpec({ ...b, layout: v as 'grouped' | 'stacked' | 'percent' }) })),
        React.createElement(Row, { label: '축 표시 모드' }, React.createElement(Select, { value: b.axisMode ?? 'default', options: [{ value: 'default', label: '기본(프레임/축)' }, { value: 'baseline', label: '기준선만 (baseline)' }, { value: 'value', label: '수치축만 (value)' }, { value: 'none', label: '축선 없음 (none)' }], onChange: v => onPatchSpec({ ...b, axisMode: v === 'default' ? undefined : (v as KiceBarSpec['axisMode']) }) })),
        React.createElement(SliderRow, { label: '막대 폭 비율', value: b.barWidthRatio ?? 0.85, min: 0.25, max: 1, step: 0.05, onChange: v => onPatchSpec({ ...b, barWidthRatio: v }) }),
        React.createElement(SliderRow, { label: '막대 사이 간격', value: b.groupGap ?? 2, min: 0, max: 16, step: 1, suffix: 'px', onChange: v => onPatchSpec({ ...b, groupGap: v }) }),
        React.createElement(Row, { label: '범주 눈금' }, React.createElement(Seg, { value: b.categoryTicks ?? 'center', options: [{ label: '중앙', value: 'center' }, { label: '경계', value: 'boundary' }, { label: '없음', value: 'none' }], onChange: v => onPatchSpec({ ...b, categoryTicks: v as KiceBarSpec['categoryTicks'] }) })),
        React.createElement(Row, { label: '값 라벨 위치' }, React.createElement(Seg, { value: b.labelPosition ?? 'outside', options: [{ label: '바깥', value: 'outside' }, { label: '안쪽', value: 'inside' }], onChange: v => onPatchSpec({ ...b, labelPosition: v as 'inside' | 'outside' }) })),
        React.createElement(
          'div',
          { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 8px' } },
          React.createElement(Toggle, { checked: Boolean(b.showValues), onChange: v => onPatchSpec({ ...b, showValues: v }), label: '값 라벨 표시' }),
          React.createElement(Toggle, { checked: Boolean(b.stackConnectors), onChange: v => onPatchSpec({ ...b, stackConnectors: v }), label: '누적 점선 연결' }),
          React.createElement(Toggle, { checked: Boolean(b.categoryBrackets), onChange: v => onPatchSpec({ ...b, categoryBrackets: v }), label: '범주 괄호' }),
          React.createElement(Toggle, { checked: Boolean(b.categoryDividers), onChange: v => onPatchSpec({ ...b, categoryDividers: v }), label: '범주 구분선' }),
          React.createElement(Toggle, { checked: Boolean(b.valueBreak), onChange: v => onPatchSpec({ ...b, valueBreak: v ? { domain: [10, 50], at: 0.25, local: false } : undefined }), label: '물결 생략선(≈)' }),
        ),
        b.valueBreak
          ? React.createElement(
              'div',
              { style: s.subCard },
              React.createElement(
                Row,
                { label: '생략 구간' },
                React.createElement(
                  'div',
                  { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } },
                  React.createElement(NumInput, { value: b.valueBreak.domain[0], placeholder: '시작', onChange: v => onPatchSpec({ ...b, valueBreak: { ...b.valueBreak!, domain: [v ?? 0, b.valueBreak!.domain[1]] } }) }),
                  React.createElement(NumInput, { value: b.valueBreak.domain[1], placeholder: '끝', onChange: v => onPatchSpec({ ...b, valueBreak: { ...b.valueBreak!, domain: [b.valueBreak!.domain[0], v ?? 10] } }) }),
                ),
              ),
              React.createElement(SliderRow, { label: '생략 위치', value: b.valueBreak.at, min: 0.1, max: 0.9, step: 0.05, onChange: v => onPatchSpec({ ...b, valueBreak: { ...b.valueBreak!, at: v } }) }),
              React.createElement(Toggle, { checked: Boolean(b.valueBreak.local), onChange: v => onPatchSpec({ ...b, valueBreak: { ...b.valueBreak!, local: v } }), label: '축·막대만 국소 표시(local)' }),
            )
          : null,
        React.createElement('div', { style: { fontWeight: 600, fontSize: '11px', marginTop: '2px' } }, '계열별 패턴·무늬'),
        ...b.series.map((ser, idx) =>
          React.createElement(
            Row,
            { key: idx, label: ser.label || `계열 ${idx + 1}` },
            React.createElement(Select, {
              value: String(ser.fill ?? 'solid-mid'),
              options: KICE_FILL_OPTIONS,
              onChange: v => onPatchSpec({ ...b, series: b.series.map((it, i) => (i === idx ? { ...it, fill: v } : it)) }),
            }),
          ),
        ),
      );
    }

    case 'kice-combo': {
      const c = spec as KiceComboSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(Row, { label: '막대 배치' }, React.createElement(Seg, { value: c.barLayout ?? 'grouped', options: [{ label: '묶음', value: 'grouped' }, { label: '누적', value: 'stacked' }], onChange: v => onPatchSpec({ ...c, barLayout: v as 'grouped' | 'stacked' }) })),
        React.createElement(SliderRow, { label: '막대 폭 비율', value: c.barWidthRatio ?? 0.62, min: 0.25, max: 1, step: 0.05, onChange: v => onPatchSpec({ ...c, barWidthRatio: v }) }),
        React.createElement(
          'div',
          { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 8px' } },
          React.createElement(Toggle, { checked: Boolean(c.zeroLine), onChange: v => onPatchSpec({ ...c, zeroLine: v }), label: '0 기준선 강조' }),
          React.createElement(Toggle, { checked: Boolean(c.categoryDividers), onChange: v => onPatchSpec({ ...c, categoryDividers: v }), label: '범주 구분선' }),
          React.createElement(Toggle, { checked: Boolean(c.categorySeparators), onChange: v => onPatchSpec({ ...c, categorySeparators: v }), label: '범주 경계 눈금' }),
        ),
        React.createElement('div', { style: { fontWeight: 600, fontSize: '11px' } }, '막대 계열 패턴'),
        ...c.bars.map((bar, idx) =>
          React.createElement(
            Row,
            { key: `b-${idx}`, label: bar.label },
            React.createElement(Select, {
              value: String(bar.fill ?? 'solid-light'),
              options: KICE_FILL_OPTIONS,
              onChange: v => onPatchSpec({ ...c, bars: c.bars.map((it, i) => (i === idx ? { ...it, fill: v } : it)) }),
            }),
          ),
        ),
        React.createElement('div', { style: { fontWeight: 600, fontSize: '11px' } }, '선 계열 스타일'),
        ...c.lines.map((ln, idx) =>
          React.createElement(
            'div',
            { key: `l-${idx}`, style: s.subCard },
            React.createElement('strong', { style: { fontSize: '11px' } }, ln.label),
            React.createElement(
              'div',
              { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } },
              React.createElement(Select, { value: ln.lineStyle ?? 'solid', options: KICE_LINE_STYLE_OPTIONS, onChange: v => onPatchSpec({ ...c, lines: c.lines.map((it, i) => (i === idx ? { ...it, lineStyle: v as typeof ln.lineStyle } : it)) }) }),
              React.createElement(Select, { value: ln.marker ?? 'circle-solid', options: KICE_MARKER_OPTIONS, onChange: v => onPatchSpec({ ...c, lines: c.lines.map((it, i) => (i === idx ? { ...it, marker: v as typeof ln.marker } : it)) }) }),
            ),
          ),
        ),
      );
    }

    case 'kice-line': {
      const l = spec as KiceLineSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(
          Row,
          { label: '호버 기준축' },
          React.createElement(Seg, {
            value: l.hoverAxis ?? 'auto',
            options: [{ label: '자동', value: 'auto' }, { label: 'X축(가로)', value: 'x' }, { label: 'Y축(수직)', value: 'y' }],
            onChange: v => onPatchSpec({ ...l, hoverAxis: v === 'auto' ? undefined : (v as 'x' | 'y') }),
          }),
        ),
        ...l.series.map((ser, idx) => {
          const patchSer = (p: Partial<typeof ser>) => onPatchSpec({ ...l, series: l.series.map((it, i) => (i === idx ? { ...it, ...p } : it)) });
          return React.createElement(
            'div',
            { key: idx, style: s.subCard },
            React.createElement('strong', { style: { fontSize: '11px' } }, `계열 ${idx + 1}: ${ser.label}`),
            !ser.wave
              ? React.createElement(Row, { label: '곡선 보간' }, React.createElement(Select, { value: ser.curve ?? 'linear', options: KICE_CURVE_OPTIONS, onChange: v => patchSer({ curve: v as typeof ser.curve }) }))
              : null,
            React.createElement(
              Row,
              { label: '선종 / 표지' },
              React.createElement(
                'div',
                { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } },
                React.createElement(Select, { value: ser.lineStyle ?? 'solid', options: KICE_LINE_STYLE_OPTIONS, onChange: v => patchSer({ lineStyle: v as typeof ser.lineStyle }) }),
                React.createElement(Select, { value: ser.marker ?? 'none', options: KICE_MARKER_OPTIONS, onChange: v => patchSer({ marker: v as typeof ser.marker }) }),
              ),
            ),
            React.createElement(SliderRow, { label: '선 두께', value: ser.strokeWidth ?? 1.8, min: 0.6, max: 4.5, step: 0.1, suffix: 'px', onChange: v => patchSer({ strokeWidth: v }) }),
            React.createElement(
              Row,
              { label: '직접 라벨' },
              React.createElement(Seg, {
                value: ser.directLabel === 'start' ? 'start' : ser.directLabel === 'end' ? 'end' : 'none',
                options: [{ label: '없음', value: 'none' }, { label: '끝점', value: 'end' }, { label: '시작점', value: 'start' }],
                onChange: v => patchSer({ directLabel: v === 'none' ? false : (v as 'end' | 'start') }),
              }),
            ),
            React.createElement(
              Row,
              { label: '면적 채우기' },
              React.createElement(Select, {
                value: String(ser.areaFill ?? ''),
                options: [{ value: '', label: '없음' }, ...KICE_FILL_OPTIONS],
                onChange: v => patchSer({ areaFill: v || undefined }),
              }),
            ),
            ser.areaFill
              ? React.createElement(Row, { label: '면적 라벨' }, React.createElement('input', { type: 'text', value: ser.areaLabel ?? '', placeholder: '예: 6 N·s', onChange: (e: React.ChangeEvent<HTMLInputElement>) => patchSer({ areaLabel: e.target.value || undefined }), style: s.input }))
              : null,
            React.createElement(
              'div',
              { style: { display: 'flex', gap: '10px', flexWrap: 'wrap' } },
              React.createElement(Toggle, { checked: Boolean(ser.arrowEnd), onChange: v => patchSer({ arrowEnd: v }), label: '끝 화살표' }),
              React.createElement(Toggle, { checked: ser.axis === 'y2', onChange: v => patchSer({ axis: v ? 'y2' : 'y' }), label: 'Y2 보조축' }),
            ),
            ser.wave
              ? React.createElement(
                  'div',
                  { style: { display: 'flex', flexDirection: 'column', gap: '5px', paddingTop: '4px', borderTop: '1px dashed var(--alid-border-subtle, #e4e4e7)' } },
                  React.createElement(Row, { label: '파형 종류' }, React.createElement(Seg, { value: ser.wave.kind ?? 'sin', options: [{ label: 'sin', value: 'sin' }, { label: 'cos', value: 'cos' }, { label: 'sin²', value: 'sin2' }], onChange: v => patchSer({ wave: { ...ser.wave!, kind: v as 'sin' | 'cos' | 'sin2' } }) })),
                  React.createElement(SliderRow, { label: '진폭 (A)', value: ser.wave.amplitude, min: 0.1, max: 10, step: 0.1, onChange: v => patchSer({ wave: { ...ser.wave!, amplitude: v } }) }),
                  React.createElement(SliderRow, { label: '주기 (λ/T)', value: ser.wave.period, min: 0.2, max: 20, step: 0.1, onChange: v => patchSer({ wave: { ...ser.wave!, period: v } }) }),
                  React.createElement(SliderRow, { label: '위상 (x₀)', value: ser.wave.phase ?? 0, min: -10, max: 10, step: 0.1, onChange: v => patchSer({ wave: { ...ser.wave!, phase: v } }) }),
                  React.createElement(Row, { label: '맥놀이 주기' }, React.createElement(NumInput, { value: ser.wave.beatPeriod, placeholder: '없음', onChange: v => patchSer({ wave: { ...ser.wave!, beatPeriod: v && v > 0 ? v : undefined } }) })),
                )
              : null,
          );
        }),
      );
    }

    case 'kice-scatter': {
      const sc = spec as KiceScatterSpec;
      const rMin = sc.sizeRange?.[0] ?? 6;
      const rMax = sc.sizeRange?.[1] ?? 18;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(
          Row,
          { label: '버블 반지름' },
          React.createElement(
            'div',
            { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } },
            React.createElement(NumInput, { value: rMin, placeholder: '최소(6)', onChange: v => onPatchSpec({ ...sc, sizeRange: [v ?? 6, rMax] }) }),
            React.createElement(NumInput, { value: rMax, placeholder: '최대(18)', onChange: v => onPatchSpec({ ...sc, sizeRange: [rMin, v ?? 18] }) }),
          ),
        ),
        React.createElement(Toggle, { checked: Boolean(sc.sizeLegend), onChange: v => onPatchSpec({ ...sc, sizeLegend: v ? { title: '규모', values: [10, 50, 100], position: 'right' } : undefined }), label: '크기 기호 범례 표시' }),
        sc.sizeLegend
          ? React.createElement(
              'div',
              { style: s.subCard },
              React.createElement(Row, { label: '범례 제목' }, React.createElement('input', { type: 'text', value: sc.sizeLegend.title, onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...sc, sizeLegend: { ...sc.sizeLegend!, title: e.target.value } }), style: s.input })),
              React.createElement(Row, { label: '기준값(쉼표)' }, React.createElement('input', { type: 'text', value: sc.sizeLegend.values.join(', '), onChange: (e: React.ChangeEvent<HTMLInputElement>) => { const vals = parseNumberList(e.target.value); if (vals) onPatchSpec({ ...sc, sizeLegend: { ...sc.sizeLegend!, values: vals } }); }, style: s.input })),
            )
          : null,
        ...sc.series.map((ser, idx) => {
          const patchSer = (p: Partial<typeof ser>) => onPatchSpec({ ...sc, series: sc.series.map((it, i) => (i === idx ? { ...it, ...p } : it)) });
          return React.createElement(
            'div',
            { key: idx, style: s.subCard },
            React.createElement('strong', { style: { fontSize: '11px' } }, `계열 ${idx + 1}: ${ser.label || '점'}`),
            React.createElement(
              Row,
              { label: '표지 / 채우기' },
              React.createElement(
                'div',
                { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } },
                React.createElement(Select, { value: ser.marker ?? 'circle-solid', options: KICE_MARKER_OPTIONS, onChange: v => patchSer({ marker: v as typeof ser.marker }) }),
                React.createElement(Select, { value: String(ser.fill ?? 'solid-black'), options: KICE_FILL_OPTIONS, onChange: v => patchSer({ fill: v }) }),
              ),
            ),
            React.createElement(SliderRow, { label: '표지 반지름', value: ser.markerRadius ?? 3.5, min: 1.5, max: 10, step: 0.5, suffix: 'px', onChange: v => patchSer({ markerRadius: v }) }),
            React.createElement(
              'div',
              { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } },
              React.createElement(Toggle, { checked: Boolean(ser.connect), onChange: v => patchSer({ connect: v }), label: '경로 선 연결' }),
              React.createElement(Toggle, { checked: Boolean(ser.connectArrows), onChange: v => patchSer({ connectArrows: v }), label: '방향 화살표' }),
              React.createElement(Toggle, { checked: Boolean(ser.closed), onChange: v => patchSer({ closed: v }), label: '순환 폐곡선' }),
              React.createElement(Toggle, { checked: ser.interactive !== false, onChange: v => patchSer({ interactive: v }), label: '호버 인터랙션' }),
            ),
            ser.connect
              ? React.createElement(Row, { label: '연결 선종' }, React.createElement(Select, { value: ser.lineStyle ?? 'solid', options: KICE_LINE_STYLE_OPTIONS, onChange: v => patchSer({ lineStyle: v as typeof ser.lineStyle }) }))
              : null,
          );
        }),
      );
    }

    case 'kice-pie': {
      const isPlate = 'plots' in spec;
      const plot: KicePiePlot = isPlate ? spec.plots[0]! : (spec as KicePieSpec);
      const patchPlot = (p: Partial<KicePiePlot>) => {
        if (isPlate) onPatchSpec({ ...spec, plots: [{ ...plot, ...p }, ...spec.plots.slice(1)] });
        else onPatchSpec({ ...spec, ...p });
      };
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(SliderRow, { label: '도넛 내경 비율', value: plot.innerRadiusRatio ?? 0, min: 0, max: 0.72, step: 0.02, onChange: v => patchPlot({ innerRadiusRatio: v }) }),
        React.createElement(SliderRow, { label: '시작 각도', value: plot.startAngle ?? -90, min: -180, max: 180, step: 5, suffix: '°', onChange: v => patchPlot({ startAngle: v }) }),
        React.createElement(SliderRow, { label: '3D 입체 두께', value: plot.depth ?? 0, min: 0, max: 24, step: 1, suffix: 'px', onChange: v => patchPlot({ depth: v }) }),
        React.createElement(SliderRow, { label: '외곽 눈금 수', value: plot.divisions ?? 0, min: 0, max: 20, step: 1, onChange: v => patchPlot({ divisions: v > 0 ? v : undefined }) }),
        React.createElement(SliderRow, { label: '외곽선 두께', value: plot.outlineWidth ?? 1.1, min: 0.4, max: 3, step: 0.1, suffix: 'px', onChange: v => patchPlot({ outlineWidth: v }) }),
        React.createElement(Row, { label: '중앙 텍스트' }, React.createElement('input', { type: 'text', value: plot.centerLabel ?? '', placeholder: '도넛 중앙 문구', onChange: (e: React.ChangeEvent<HTMLInputElement>) => patchPlot({ centerLabel: e.target.value || undefined }), style: s.input })),
        React.createElement(Row, { label: '상단/하단 표제' }, React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } }, React.createElement('input', { type: 'text', value: plot.heading ?? '', placeholder: '상단', onChange: (e: React.ChangeEvent<HTMLInputElement>) => patchPlot({ heading: e.target.value || undefined }), style: s.input }), React.createElement('input', { type: 'text', value: plot.below ?? '', placeholder: '하단', onChange: (e: React.ChangeEvent<HTMLInputElement>) => patchPlot({ below: e.target.value || undefined }), style: s.input }))),
        React.createElement(Toggle, { checked: spec.showValues !== false, onChange: v => onPatchSpec({ ...spec, showValues: v }), label: '수치(%) 라벨 표시' }),
        React.createElement('div', { style: { fontWeight: 600, fontSize: '11px' } }, '조각별 패턴·분리'),
        ...plot.slices.map((sl, idx) => {
          const patchSlice = (p: Partial<typeof sl>) => patchPlot({ slices: plot.slices.map((it, i) => (i === idx ? { ...it, ...p } : it)) });
          return React.createElement(
            'div',
            { key: idx, style: s.subCard },
            React.createElement(Row, { label: sl.label }, React.createElement(Select, { value: String(sl.fill ?? 'solid-mid'), options: KICE_FILL_OPTIONS, onChange: v => patchSlice({ fill: v }) })),
            React.createElement(
              'div',
              { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' } },
              React.createElement(Toggle, { checked: Boolean(sl.outside), onChange: v => patchSlice({ outside: v }), label: '바깥 라벨' }),
              React.createElement(Toggle, { checked: Boolean(sl.halo), onChange: v => patchSlice({ halo: v }), label: '글자 외곽 흰테' }),
              React.createElement(Toggle, { checked: (sl.explode ?? 0) > 0, onChange: v => patchSlice({ explode: v ? 8 : 0 }), label: '돌출' }),
            ),
          );
        }),
      );
    }

    case 'kice-pyramid': {
      const p = spec as KicePyramidSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(Row, { label: '레이아웃' }, React.createElement(Seg, { value: p.layout ?? 'population', options: [{ label: '인구 피라미드', value: 'population' }, { label: '범주 대칭', value: 'categorical' }], onChange: v => onPatchSpec({ ...p, layout: v as 'population' | 'categorical' }) })),
        React.createElement(Row, { label: '좌 / 우 제목' }, React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } }, React.createElement('input', { type: 'text', value: p.leftLabel ?? '', placeholder: '남', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...p, leftLabel: e.target.value || undefined }), style: s.input }), React.createElement('input', { type: 'text', value: p.rightLabel ?? '', placeholder: '여', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...p, rightLabel: e.target.value || undefined }), style: s.input }))),
        React.createElement(Row, { label: '좌측 패턴' }, React.createElement(Select, { value: String(p.leftFill ?? 'solid-mid'), options: KICE_FILL_OPTIONS, onChange: v => onPatchSpec({ ...p, leftFill: v }) })),
        React.createElement(Row, { label: '우측 패턴' }, React.createElement(Select, { value: String(p.rightFill ?? 'solid-light'), options: KICE_FILL_OPTIONS, onChange: v => onPatchSpec({ ...p, rightFill: v }) })),
        React.createElement(Row, { label: 'X / Y 단위' }, React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } }, React.createElement('input', { type: 'text', value: p.xUnit ?? '', placeholder: '(%)', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...p, xUnit: e.target.value || undefined }), style: s.input }), React.createElement('input', { type: 'text', value: p.yUnit ?? '', placeholder: '(세)', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...p, yUnit: e.target.value || undefined }), style: s.input }))),
        React.createElement(Row, { label: '최댓값 / 간격' }, React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } }, React.createElement(NumInput, { value: p.maxValue, placeholder: '자동', onChange: v => onPatchSpec({ ...p, maxValue: v }) }), React.createElement(NumInput, { value: p.xStep, placeholder: '간격', onChange: v => onPatchSpec({ ...p, xStep: v }) }))),
      );
    }

    case 'kice-energy-level': {
      const e = spec as KiceEnergyLevelSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(Row, { label: '축 제목 / 단위' }, React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } }, React.createElement('input', { type: 'text', value: e.axisLabel ?? '', placeholder: '에너지', onChange: (ev: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...e, axisLabel: ev.target.value || undefined }), style: s.input }), React.createElement('input', { type: 'text', value: e.energyUnit ?? '', placeholder: 'eV', onChange: (ev: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...e, energyUnit: ev.target.value || undefined }), style: s.input }))),
        React.createElement(Row, { label: '간격 배치' }, React.createElement(Seg, { value: e.spacing ?? 'compressed', options: [{ label: '압축(가독)', value: 'compressed' }, { label: '비례(실제)', value: 'proportional' }], onChange: v => onPatchSpec({ ...e, spacing: v as 'proportional' | 'compressed' }) })),
        React.createElement(
          'div',
          { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
          React.createElement('strong', { style: { fontSize: '11px' } }, `전이 화살표 (${e.transitions.length})`),
          React.createElement('button', { type: 'button', style: s.btn, onClick: () => onPatchSpec({ ...e, transitions: [...e.transitions, { from: e.levels[e.levels.length - 1]?.id ?? '2', to: e.levels[0]?.id ?? '1', label: 'a', xPos: 0.5, wavy: true }] }) }, '+ 전이'),
        ),
        ...e.transitions.map((tr, idx) =>
          React.createElement(
            'div',
            { key: idx, style: s.subCard },
            React.createElement(
              'div',
              { style: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '4px' } },
              React.createElement('input', { type: 'text', value: tr.from, placeholder: '시작', onChange: (ev: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...e, transitions: e.transitions.map((t, i) => (i === idx ? { ...t, from: ev.target.value } : t)) }), style: s.input }),
              React.createElement('input', { type: 'text', value: tr.to, placeholder: '도착', onChange: (ev: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...e, transitions: e.transitions.map((t, i) => (i === idx ? { ...t, to: ev.target.value } : t)) }), style: s.input }),
              React.createElement('input', { type: 'text', value: tr.label ?? '', placeholder: '기호', onChange: (ev: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...e, transitions: e.transitions.map((t, i) => (i === idx ? { ...t, label: ev.target.value || undefined } : t)) }), style: s.input }),
              React.createElement('button', { type: 'button', style: s.btn, onClick: () => onPatchSpec({ ...e, transitions: e.transitions.filter((_, i) => i !== idx) }) }, '×'),
            ),
            React.createElement(
              'div',
              { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
              React.createElement(Toggle, { checked: Boolean(tr.wavy), onChange: v => onPatchSpec({ ...e, transitions: e.transitions.map((t, i) => (i === idx ? { ...t, wavy: v } : t)) }), label: '광자 파동 화살표' }),
              React.createElement(Toggle, { checked: tr.labelSide === 'left', onChange: v => onPatchSpec({ ...e, transitions: e.transitions.map((t, i) => (i === idx ? { ...t, labelSide: v ? 'left' : 'right' } : t)) }), label: '라벨 좌측' }),
            ),
          ),
        ),
      );
    }

    case 'kice-polar': {
      const po = spec as KicePolarSpec;
      const series = po.panels?.[0]?.series ?? po.series ?? [];
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(Row, { label: '최댓값' }, React.createElement(NumInput, { value: po.maxValue, placeholder: '자동', onChange: v => onPatchSpec({ ...po, maxValue: v }) })),
        React.createElement(SliderRow, { label: '동심원 수', value: po.rings ?? 4, min: 0, max: 8, step: 1, onChange: v => onPatchSpec({ ...po, rings: v }) }),
        React.createElement(Toggle, { checked: po.axisArrows !== false, onChange: v => onPatchSpec({ ...po, axisArrows: v }), label: '방사축 끝 화살표' }),
        React.createElement(Row, { label: '중앙 / 외곽 표기' }, React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } }, React.createElement('input', { type: 'text', value: po.centerLabel ?? '', placeholder: '0', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...po, centerLabel: e.target.value || undefined }), style: s.input }), React.createElement('input', { type: 'text', value: po.outerEndLabel ?? '', placeholder: '100', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...po, outerEndLabel: e.target.value || undefined }), style: s.input }))),
        ...series.map((ser, idx) =>
          React.createElement(
            Row,
            { key: idx, label: ser.label },
            React.createElement(
              'div',
              { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } },
              React.createElement(Select, {
                value: ser.shape ?? 'polygon',
                options: [{ value: 'polygon', label: '다각형' }, { value: 'circle', label: '원형' }],
                onChange: v => {
                  const nextSeries = series.map((it, i) => (i === idx ? { ...it, shape: v as 'polygon' | 'circle' } : it));
                  if (po.panels) onPatchSpec({ ...po, panels: [{ ...po.panels[0]!, series: nextSeries }, ...po.panels.slice(1)] });
                  else onPatchSpec({ ...po, series: nextSeries });
                },
              }),
              React.createElement(Select, {
                value: ser.lineStyle ?? 'solid',
                options: KICE_LINE_STYLE_OPTIONS,
                onChange: v => {
                  const nextSeries = series.map((it, i) => (i === idx ? { ...it, lineStyle: v as typeof ser.lineStyle } : it));
                  if (po.panels) onPatchSpec({ ...po, panels: [{ ...po.panels[0]!, series: nextSeries }, ...po.panels.slice(1)] });
                  else onPatchSpec({ ...po, series: nextSeries });
                },
              }),
            ),
          ),
        ),
      );
    }

    case 'kice-phase': {
      const ph = spec as KicePhaseSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        ...ph.curves.map((cv, idx) =>
          React.createElement(
            Row,
            { key: idx, label: cv.label || `경계선 ${idx + 1}` },
            React.createElement(Select, {
              value: cv.lineStyle ?? 'solid',
              options: KICE_LINE_STYLE_OPTIONS,
              onChange: v => onPatchSpec({ ...ph, curves: ph.curves.map((it, i) => (i === idx ? { ...it, lineStyle: v as typeof cv.lineStyle } : it)) }),
            }),
          ),
        ),
        React.createElement('div', { style: { fontWeight: 600, fontSize: '11px' } }, '상 영역 이름'),
        ...(ph.regions ?? []).map((reg, idx) =>
          React.createElement(
            'div',
            { key: idx, style: { display: 'grid', gridTemplateColumns: '1fr 56px 56px', gap: '4px' } },
            React.createElement('input', { type: 'text', value: reg.text, onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...ph, regions: ph.regions!.map((r, i) => (i === idx ? { ...r, text: e.target.value } : r)) }), style: s.input }),
            React.createElement(NumInput, { value: reg.x, placeholder: 'x', onChange: v => onPatchSpec({ ...ph, regions: ph.regions!.map((r, i) => (i === idx ? { ...r, x: v ?? r.x } : r)) }) }),
            React.createElement(NumInput, { value: reg.y, placeholder: 'y', onChange: v => onPatchSpec({ ...ph, regions: ph.regions!.map((r, i) => (i === idx ? { ...r, y: v ?? r.y } : r)) }) }),
          ),
        ),
      );
    }

    case 'kice-contour': {
      const ct = spec as KiceContourSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        ct.grid
          ? React.createElement(
              Row,
              { label: '등치선 값(쉼표)' },
              React.createElement('input', {
                type: 'text',
                value: ct.grid.levels.join(', '),
                onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                  const levels = parseNumberList(e.target.value);
                  if (levels) onPatchSpec({ ...ct, grid: { ...ct.grid!, levels } });
                },
                style: s.input,
              }),
            )
          : null,
        ...(ct.contours ?? []).map((cLine, idx) =>
          React.createElement(
            Row,
            { key: idx, label: cLine.label ?? `레벨 ${cLine.level}` },
            React.createElement(Select, {
              value: cLine.lineStyle ?? 'solid',
              options: KICE_LINE_STYLE_OPTIONS,
              onChange: v => onPatchSpec({ ...ct, contours: ct.contours!.map((it, i) => (i === idx ? { ...it, lineStyle: v as typeof cLine.lineStyle } : it)) }),
            }),
          ),
        ),
      );
    }

    case 'kice-ts-diagram': {
      const ts = spec as KiceTSDiagramSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(
          Row,
          { label: '등밀도선(σt)' },
          React.createElement('input', {
            type: 'text',
            value: (ts.isopycnals ?? []).join(', '),
            placeholder: '예: 22, 23, 24, 25, 26',
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...ts, isopycnals: parseNumberList(e.target.value) }),
            style: s.input,
          }),
        ),
        React.createElement(
          Row,
          { label: '등밀도선 라벨' },
          React.createElement('input', {
            type: 'text',
            value: ts.isopycnalLabel?.text ?? '',
            placeholder: '등밀도선',
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...ts, isopycnalLabel: e.target.value ? { x: 34, y: 20, ...(ts.isopycnalLabel ?? {}), text: e.target.value } : undefined }),
            style: s.input,
          }),
        ),
      );
    }

    case 'kice-wind-barb': {
      const wb = spec as KiceWindBarbSpec;
      return React.createElement(
        Row,
        { label: '풍속 단위' },
        React.createElement(Seg, {
          value: wb.speedUnit ?? 'm/s',
          options: [{ label: 'm/s (기상청)', value: 'm/s' }, { label: 'kt (WMO)', value: 'kt' }],
          onChange: v => onPatchSpec({ ...wb, speedUnit: v as 'm/s' | 'kt' }),
        }),
      );
    }

    case 'kice-spectrum': {
      const sp = spec as KiceSpectrumSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(Row, { label: '파장 범위' }, React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } }, React.createElement(NumInput, { value: sp.domain[0], onChange: v => onPatchSpec({ ...sp, domain: [v ?? sp.domain[0], sp.domain[1]] }) }), React.createElement(NumInput, { value: sp.domain[1], onChange: v => onPatchSpec({ ...sp, domain: [sp.domain[0], v ?? sp.domain[1]] }) }))),
        React.createElement(Row, { label: '축 제목' }, React.createElement('input', { type: 'text', value: sp.axisLabel ?? '', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...sp, axisLabel: e.target.value || undefined }), style: s.input })),
        ...sp.strips.map((st, idx) =>
          React.createElement(
            Row,
            { key: idx, label: st.label || `띠 ${idx + 1}` },
            React.createElement(Seg, {
              value: st.kind,
              options: [{ label: '방출선', value: 'emission' }, { label: '흡수선', value: 'absorption' }],
              onChange: v => onPatchSpec({ ...sp, strips: sp.strips.map((it, i) => (i === idx ? { ...it, kind: v as 'emission' | 'absorption' } : it)) }),
            }),
          ),
        ),
      );
    }

    case 'kice-number-line': {
      const nl = spec as KiceNumberLineSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(Row, { label: '척도' }, React.createElement(Seg, { value: nl.scale ?? 'linear', options: [{ label: '선형', value: 'linear' }, { label: '로그', value: 'log' }], onChange: v => onPatchSpec({ ...nl, scale: v as 'linear' | 'log' }) })),
        React.createElement(Row, { label: '범위' }, React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } }, React.createElement(NumInput, { value: nl.domain[0], onChange: v => onPatchSpec({ ...nl, domain: [v ?? nl.domain[0], nl.domain[1]] }) }), React.createElement(NumInput, { value: nl.domain[1], onChange: v => onPatchSpec({ ...nl, domain: [nl.domain[0], v ?? nl.domain[1]] }) }))),
        React.createElement(Row, { label: '축 제목' }, React.createElement('input', { type: 'text', value: nl.axisLabel ?? '', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...nl, axisLabel: e.target.value || undefined }), style: s.input })),
      );
    }

    case 'kice-reaction-path': {
      const rp = spec as KiceReactionPathSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(Row, { label: '반응물 / 생성물' }, React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } }, React.createElement('input', { type: 'text', value: rp.reactantLabel, onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...rp, reactantLabel: e.target.value }), style: s.input }), React.createElement('input', { type: 'text', value: rp.productLabel, onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...rp, productLabel: e.target.value }), style: s.input }))),
        React.createElement(Row, { label: 'X / Y 축 제목' }, React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } }, React.createElement('input', { type: 'text', value: rp.xLabel ?? '', placeholder: '반응 경로', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...rp, xLabel: e.target.value || undefined }), style: s.input }), React.createElement('input', { type: 'text', value: rp.yLabel ?? '', placeholder: '에너지', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...rp, yLabel: e.target.value || undefined }), style: s.input }))),
        ...rp.curves.map((cv, idx) =>
          React.createElement(
            Row,
            { key: idx, label: cv.label || `경로 ${idx + 1}` },
            React.createElement(Select, { value: cv.lineStyle ?? 'solid', options: KICE_LINE_STYLE_OPTIONS, onChange: v => onPatchSpec({ ...rp, curves: rp.curves.map((it, i) => (i === idx ? { ...it, lineStyle: v as typeof cv.lineStyle } : it)) }) }),
          ),
        ),
      );
    }

    case 'kice-ternary': {
      const tn = spec as KiceTernarySpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(Row, { label: '도법' }, React.createElement(Seg, { value: tn.mode ?? 'triangle', options: [{ label: '삼각 도표', value: 'triangle' }, { label: '입체 큐브', value: 'cube' }], onChange: v => onPatchSpec({ ...tn, mode: v as 'triangle' | 'cube' }) })),
        React.createElement(Toggle, { checked: tn.showGuideBox !== false, onChange: v => onPatchSpec({ ...tn, showGuideBox: v }), label: '안내 보조선·격자 표시' }),
        React.createElement(Row, { label: '원점 / 최대 표기' }, React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } }, React.createElement('input', { type: 'text', value: tn.originLabel ?? '', placeholder: '낮음', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...tn, originLabel: e.target.value || undefined }), style: s.input }), React.createElement('input', { type: 'text', value: tn.highLabel ?? '', placeholder: '높음', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...tn, highLabel: e.target.value || undefined }), style: s.input }))),
      );
    }

    case 'kice-area': {
      const ar = spec as KiceAreaSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement('div', { style: { display: 'flex', gap: '12px' } }, React.createElement(Toggle, { checked: ar.stacked !== false, onChange: v => onPatchSpec({ ...ar, stacked: v }), label: '누적 면적' }), React.createElement(Toggle, { checked: Boolean(ar.percent), onChange: v => onPatchSpec({ ...ar, percent: v }), label: '100% 비율' })),
        ...ar.series.map((ser, idx) =>
          React.createElement(Row, { key: idx, label: ser.label }, React.createElement(Select, { value: String(ser.fill ?? 'solid-light'), options: KICE_FILL_OPTIONS, onChange: v => onPatchSpec({ ...ar, series: ar.series.map((it, i) => (i === idx ? { ...it, fill: v } : it)) }) })),
        ),
      );
    }

    case 'kice-energy-band': {
      const eb = spec as KiceEnergyBandSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(Row, { label: '축 제목' }, React.createElement('input', { type: 'text', value: eb.axisLabel ?? '', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...eb, axisLabel: e.target.value || undefined }), style: s.input })),
        React.createElement(Row, { label: '전도 / 원자가' }, React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } }, React.createElement('input', { type: 'text', value: eb.conductionLabel ?? '', placeholder: '전도띠', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...eb, conductionLabel: e.target.value || undefined }), style: s.input }), React.createElement('input', { type: 'text', value: eb.valenceLabel ?? '', placeholder: '원자가 띠', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...eb, valenceLabel: e.target.value || undefined }), style: s.input }))),
        React.createElement(Row, { label: '전자 / 양공' }, React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } }, React.createElement('input', { type: 'text', value: eb.electronLabel ?? '', placeholder: '전자', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...eb, electronLabel: e.target.value || undefined }), style: s.input }), React.createElement('input', { type: 'text', value: eb.holeLabel ?? '', placeholder: '양공', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...eb, holeLabel: e.target.value || undefined }), style: s.input }))),
      );
    }

    case 'kice-elevation-zone': {
      const ez = spec as KiceElevationZoneSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(Row, { label: '고도 축 제목' }, React.createElement('input', { type: 'text', value: ez.yLabel ?? '', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...ez, yLabel: e.target.value || undefined }), style: s.input })),
        React.createElement(Row, { label: '좌 / 우 사면' }, React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' } }, React.createElement('input', { type: 'text', value: ez.leftEndLabel ?? '', placeholder: '북사면', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...ez, leftEndLabel: e.target.value || undefined }), style: s.input }), React.createElement('input', { type: 'text', value: ez.rightEndLabel ?? '', placeholder: '남사면', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...ez, rightEndLabel: e.target.value || undefined }), style: s.input }))),
        ...ez.zones.map((z, idx) =>
          React.createElement(Row, { key: idx, label: z.label }, React.createElement(Select, { value: String(z.fill ?? 'solid-light'), options: KICE_FILL_OPTIONS, onChange: v => onPatchSpec({ ...ez, zones: ez.zones.map((it, i) => (i === idx ? { ...it, fill: v } : it)) }) })),
        ),
      );
    }

    case 'kice-treemap': {
      const tm = spec as KiceTreemapSpec;
      return React.createElement(SliderRow, { label: '패널 간격', value: tm.gap ?? 14, min: 0, max: 32, step: 2, suffix: 'px', onChange: v => onPatchSpec({ ...tm, gap: v }) });
    }

    case 'kice-polarity-strip': {
      const ps = spec as KicePolarityStripSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(Row, { label: '띠 라벨' }, React.createElement('input', { type: 'text', value: ps.stripLabel ?? '', placeholder: '고지자기', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onPatchSpec({ ...ps, stripLabel: e.target.value || undefined }), style: s.input })),
        ...ps.polarity.map((iv, idx) =>
          React.createElement(
            Row,
            { key: idx, label: `${iv.from}~${iv.to}` },
            React.createElement(Seg, {
              value: iv.normal ? 'normal' : 'reversed',
              options: [{ label: '정자극기(검정)', value: 'normal' }, { label: '역자극기(흰색)', value: 'reversed' }],
              onChange: v => onPatchSpec({ ...ps, polarity: ps.polarity.map((it, i) => (i === idx ? { ...it, normal: v === 'normal' } : it)) }),
            }),
          ),
        ),
      );
    }

    case 'kice-table': {
      const tb = spec as KiceTableSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(SliderRow, { label: '행 높이', value: tb.rowHeight ?? 30, min: 20, max: 56, step: 2, suffix: 'px', onChange: v => onPatchSpec({ ...tb, rowHeight: v }) }),
        React.createElement(Row, { label: '헤더 서체' }, React.createElement(Seg, { value: tb.headerVoice ?? 'gothic', options: [{ label: '고딕', value: 'gothic' }, { label: '명조', value: 'serif' }], onChange: v => onPatchSpec({ ...tb, headerVoice: v as 'gothic' | 'serif' }) })),
        React.createElement(Row, { label: '본문 서체' }, React.createElement(Seg, { value: tb.cellVoice ?? 'gothic', options: [{ label: '고딕', value: 'gothic' }, { label: '명조', value: 'serif' }], onChange: v => onPatchSpec({ ...tb, cellVoice: v as 'gothic' | 'serif' }) })),
      );
    }

    case 'kice-panel': {
      const pn = spec as KicePanelSpec;
      return React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '7px' } },
        React.createElement(SliderRow, { label: '배치 열 수', value: pn.columns ?? pn.panels.length, min: 1, max: 4, step: 1, onChange: v => onPatchSpec({ ...pn, columns: v }) }),
        React.createElement(SliderRow, { label: '패널 간격', value: pn.gap ?? 20, min: 4, max: 48, step: 2, suffix: 'px', onChange: v => onPatchSpec({ ...pn, gap: v }) }),
      );
    }

    default:
      return null;
  }
}

export function KiceChartInspectorView({ context }: { context: PanelHostContext }) {
  const [tick, setTick] = useState(0);
  const [axisTab, setAxisTab] = useState<'x' | 'y' | 'x2' | 'y2'>('x');

  useEffect(() => {
    const bump = () => setTick(v => v + 1);
    const offSel = context.onSelectionChange?.(bump);
    const offWorld = context.onWorldMutated?.(bump);
    return () => {
      offSel?.();
      offWorld?.();
    };
  }, [context]);

  const selected = useMemo(() => {
    void tick;
    return readSelectedChart(context.world, context.getSelectedIds?.());
  }, [context, tick]);

  const resolved = useMemo(() => (selected ? resolveKiceChartProps(selected.props) : null), [selected]);

  if (!selected || !resolved) return null;

  const caps = getChartCapabilities(resolved.chartType);
  const spec = resolved.baseSpec;
  const props = selected.props;

  const patchProps = (patch: Partial<KiceChartAspectProps>) => {
    void context.executeCommand(`${EXTENSION_ID}:patch-props`, {
      entityId: selected.id,
      patch,
    });
  };

  const patchSpec = (nextSpec: KiceChartSpec) => {
    void context.executeCommand(`${EXTENSION_ID}:update-spec`, {
      entityId: selected.id,
      specJson: JSON.stringify(nextSpec, null, 2),
    });
  };

  const specRec = spec as unknown as Record<string, unknown>;
  const frameVal = specRec.frame;
  const frameMode =
    frameVal === 'box' || frameVal === 'u' || frameVal === 'axes' || frameVal === 'none'
      ? frameVal
      : typeof frameVal === 'object' && frameVal !== null
        ? 'custom'
        : 'box';
  const frameSides: KiceFrameSides =
    typeof frameVal === 'object' && frameVal !== null
      ? (frameVal as KiceFrameSides)
      : { top: frameMode === 'box', right: frameMode === 'box' || frameMode === 'u', bottom: frameMode !== 'none', left: frameMode !== 'none' };

  const legendSpec = (specRec.legend ?? {}) as {
    position?: KiceLegendPosition;
    framed?: boolean;
    layout?: 'row' | 'column';
    swatchStyle?: 'square' | 'wide';
    inset?: number;
  };

  const availableAxes: { id: 'x' | 'y' | 'x2' | 'y2'; label: string }[] = [
    { id: 'x', label: 'X축' },
    { id: 'y', label: 'Y축' },
    ...(caps.hasX2Axis ? [{ id: 'x2' as const, label: 'X2축' }] : []),
    ...(caps.hasY2Axis ? [{ id: 'y2' as const, label: 'Y2축' }] : []),
  ];
  const activeAxisKey = availableAxes.some(a => a.id === axisTab) ? axisTab : 'x';
  const axisField = activeAxisKey === 'x' ? 'xAxis' : activeAxisKey === 'y' ? 'yAxis' : activeAxisKey === 'x2' ? 'x2Axis' : 'y2Axis';
  const activeAxisSpec = (specRec[axisField] ?? {}) as KiceAxisSpec;

  const typeOptions = Object.entries(CHART_CAPABILITIES).map(([k, v]) => ({ value: k, label: `${v.label} (${k.replace('kice-', '')})` }));
  const matchingPresets = KICE_PRESETS.filter(p => p.type === resolved.chartType);

  return React.createElement(
    'div',
    { style: s.root },

    // 1. 도판 기본 (항상 표시)
    React.createElement(
      Section,
      { title: '도판 기본', badge: caps.familyLabel, defaultOpen: true },
      React.createElement(
        Row,
        { label: '차트 유형' },
        React.createElement(Select, {
          value: resolved.chartType,
          options: typeOptions,
          onChange: v =>
            void context.executeCommand(`${EXTENSION_ID}:set-chart-type`, {
              entityId: selected.id,
              chartType: v as KiceChartType,
            }),
        }),
      ),
      matchingPresets.length > 1
        ? React.createElement(
            Row,
            { label: '프리셋' },
            React.createElement(Select, {
              value: resolved.preset.id,
              options: matchingPresets.map(p => ({ value: p.id, label: p.name })),
              onChange: v =>
                void context.executeCommand(`${EXTENSION_ID}:set-chart-type`, {
                  entityId: selected.id,
                  presetId: v,
                }),
            }),
          )
        : null,
      React.createElement(
        Row,
        { label: '도판 제목' },
        React.createElement('input', {
          type: 'text',
          value: props.title ?? '',
          placeholder: '예: 〈지역별 인구 비율〉',
          onChange: (e: React.ChangeEvent<HTMLInputElement>) => patchProps({ title: e.target.value }),
          style: s.input,
        }),
      ),
      React.createElement(
        Row,
        { label: '하단 부제' },
        React.createElement('input', {
          type: 'text',
          value: props.caption ?? '',
          placeholder: '예: (가), (나)',
          onChange: (e: React.ChangeEvent<HTMLInputElement>) => patchProps({ caption: e.target.value }),
          style: s.input,
        }),
      ),
      React.createElement(
        Row,
        { label: '출처' },
        React.createElement('input', {
          type: 'text',
          value: props.source ?? '',
          placeholder: '예: (통계청)',
          onChange: (e: React.ChangeEvent<HTMLInputElement>) => patchProps({ source: e.target.value }),
          style: s.input,
        }),
      ),
    ),

    // 2. 차트 유형 전용 세부 설정 (해당 차트 유형의 옵션만 동적으로 표시!)
    React.createElement(
      Section,
      { title: caps.specificSectionTitle, badge: resolved.chartType.replace('kice-', ''), defaultOpen: true },
      React.createElement(TypeSpecificSection, { spec, onPatchSpec: patchSpec }),
    ),

    // 3. 축 세부 설정 (직교 좌표 차트에서만 표시!)
    caps.hasCartesianAxes
      ? React.createElement(
          Section,
          { title: '축 세부 설정', defaultOpen: false },
          React.createElement(Seg, {
            value: activeAxisKey,
            options: availableAxes.map(a => ({ label: a.label, value: a.id })),
            onChange: v => setAxisTab(v as 'x' | 'y' | 'x2' | 'y2'),
          }),
          React.createElement(AxisEditor, {
            axis: activeAxisSpec,
            isY: activeAxisKey === 'y' || activeAxisKey === 'y2',
            onChange: nextAxis => patchSpec({ ...spec, [axisField]: nextAxis } as KiceChartSpec),
          }),
        )
      : null,

    // 4. 프레임·격자·범례 (해당 기능 지원 차트에서만 표시!)
    caps.hasFrame || caps.hasLegend
      ? React.createElement(
          Section,
          { title: caps.hasFrame && caps.hasLegend ? '프레임·격자·범례' : caps.hasFrame ? '프레임·격자' : '범례 설정', defaultOpen: false },
          caps.hasFrame
            ? React.createElement(
                'div',
                { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
                React.createElement(
                  Row,
                  { label: '프레임 형태' },
                  React.createElement(Seg, {
                    value: frameMode,
                    options: [
                      { label: '박스', value: 'box' },
                      { label: '화살축', value: 'axes' },
                      { label: 'U자', value: 'u' },
                      { label: '없음', value: 'none' },
                      { label: '직접', value: 'custom' },
                    ],
                    onChange: v => {
                      if (v === 'custom') patchSpec({ ...spec, frame: frameSides } as KiceChartSpec);
                      else patchSpec({ ...spec, frame: v } as KiceChartSpec);
                    },
                  }),
                ),
                frameMode === 'custom'
                  ? React.createElement(
                      'div',
                      { style: { display: 'flex', gap: '8px', flexWrap: 'wrap', paddingLeft: '4px' } },
                      React.createElement(Toggle, { checked: Boolean(frameSides.top), onChange: v => patchSpec({ ...spec, frame: { ...frameSides, top: v } } as KiceChartSpec), label: '상' }),
                      React.createElement(Toggle, { checked: Boolean(frameSides.right), onChange: v => patchSpec({ ...spec, frame: { ...frameSides, right: v } } as KiceChartSpec), label: '우' }),
                      React.createElement(Toggle, { checked: Boolean(frameSides.bottom), onChange: v => patchSpec({ ...spec, frame: { ...frameSides, bottom: v } } as KiceChartSpec), label: '하' }),
                      React.createElement(Toggle, { checked: Boolean(frameSides.left), onChange: v => patchSpec({ ...spec, frame: { ...frameSides, left: v } } as KiceChartSpec), label: '좌' }),
                    )
                  : null,
                React.createElement(
                  Row,
                  { label: '격자 점선' },
                  React.createElement(Seg, {
                    value: props.gridDash ?? 'auto',
                    options: [
                      { label: '자동', value: 'auto' },
                      { label: '조밀', value: 'fine' },
                      { label: '보통', value: 'medium' },
                      { label: '성김', value: 'wide' },
                      { label: '실선', value: 'solid' },
                    ],
                    onChange: v => patchProps({ gridDash: v as KiceChartAspectProps['gridDash'] }),
                  }),
                ),
              )
            : null,
          caps.hasLegend
            ? React.createElement(
                'div',
                { style: { display: 'flex', flexDirection: 'column', gap: '6px', ...(caps.hasFrame ? { paddingTop: '6px', borderTop: '1px solid var(--alid-border-subtle, #e4e4e7)' } : {}) } },
                React.createElement(
                  Row,
                  { label: '범례 위치' },
                  React.createElement(Select, {
                    value: legendSpec.position ?? 'top-right',
                    options: [
                      { value: 'top-right', label: '오른쪽 위 (안)' },
                      { value: 'top-left', label: '왼쪽 위 (안)' },
                      { value: 'bottom-right', label: '오른쪽 아래 (안)' },
                      { value: 'bottom-left', label: '왼쪽 아래 (안)' },
                      { value: 'top', label: '위 (바깥)' },
                      { value: 'bottom', label: '아래 (바깥)' },
                      { value: 'right', label: '오른쪽 (바깥)' },
                      { value: 'none', label: '숨김' },
                    ],
                    onChange: v => patchSpec({ ...spec, legend: { ...legendSpec, position: v as KiceLegendPosition } } as KiceChartSpec),
                  }),
                ),
                legendSpec.position !== 'none'
                  ? React.createElement(
                      'div',
                      { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
                      React.createElement(
                        Row,
                        { label: '범례 배열' },
                        React.createElement(Seg, {
                          value: legendSpec.layout ?? 'column',
                          options: [{ label: '세로', value: 'column' }, { label: '가로', value: 'row' }],
                          onChange: v => patchSpec({ ...spec, legend: { ...legendSpec, layout: v as 'row' | 'column' } } as KiceChartSpec),
                        }),
                      ),
                      React.createElement(
                        'div',
                        { style: { display: 'flex', gap: '10px' } },
                        React.createElement(Toggle, { checked: legendSpec.framed !== false, onChange: v => patchSpec({ ...spec, legend: { ...legendSpec, framed: v } } as KiceChartSpec), label: '테두리 박스' }),
                        React.createElement(Toggle, { checked: legendSpec.swatchStyle === 'wide', onChange: v => patchSpec({ ...spec, legend: { ...legendSpec, swatchStyle: v ? 'wide' : 'square' } } as KiceChartSpec), label: '와이드 견본' }),
                      ),
                    )
                  : null,
              )
            : null,
        )
      : null,

    // 5. 주석·보조선 (직교 좌표 차트에서만 표시!)
    caps.hasAnnotations
      ? React.createElement(
          Section,
          { title: '주석·보조선', badge: String(spec.annotations?.length ?? 0), defaultOpen: false },
          React.createElement(AnnotationsEditor, {
            annotations: spec.annotations ?? [],
            onChange: next => patchSpec({ ...spec, annotations: next } as KiceChartSpec),
          }),
        )
      : null,

    // 6. 테마·글꼴·선 굵기 (항상 표시)
    React.createElement(
      Section,
      { title: '테마·글꼴·선 굵기', defaultOpen: false },
      React.createElement(
        Row,
        { label: '색상 모드' },
        React.createElement(Seg, {
          value: resolved.colorScheme,
          options: [{ label: '라이트 (인쇄)', value: 'light' }, { label: '다크', value: 'dark' }],
          onChange: v =>
            patchProps({
              colorScheme: v as 'light' | 'dark',
              backgroundColor: v === 'dark' ? '#151619' : '#FFFFFF',
            }),
        }),
      ),
      React.createElement(
        Row,
        { label: '서체 프리셋' },
        React.createElement(Seg, {
          value: resolved.themePreset,
          options: [{ label: '평가원 인쇄', value: 'kice-print' }, { label: '고딕', value: 'kice-gothic' }],
          onChange: v => patchProps({ themePreset: v as 'kice-print' | 'kice-gothic' }),
        }),
      ),
      React.createElement(
        Row,
        { label: '렌더 방식' },
        React.createElement(Seg, {
          value: resolved.renderMode,
          options: [{ label: '인터랙티브', value: 'interactive' }, { label: '인쇄 SVG', value: 'print' }],
          onChange: v => patchProps({ renderMode: v as 'interactive' | 'print' }),
        }),
      ),
      React.createElement(
        Row,
        { label: '배경색' },
        React.createElement(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: '6px' } },
          React.createElement('input', {
            type: 'color',
            value: resolved.backgroundColor === 'transparent' ? '#FFFFFF' : resolved.backgroundColor,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => patchProps({ backgroundColor: e.target.value }),
            style: { width: '28px', height: '24px', border: '1px solid var(--alid-border-strong, #d4d4d8)', borderRadius: '4px', padding: 0, background: 'transparent' },
          }),
          React.createElement(Toggle, {
            checked: resolved.backgroundColor === 'transparent',
            onChange: v => patchProps({ backgroundColor: v ? 'transparent' : resolved.colorScheme === 'dark' ? '#151619' : '#FFFFFF' }),
            label: '투명 배경',
          }),
        ),
      ),
      React.createElement(SliderRow, { label: '글꼴 배율', value: props.fontScale ?? 1, min: 0.65, max: 1.6, step: 0.05, suffix: '×', onChange: v => patchProps({ fontScale: v }) }),
      React.createElement(SliderRow, { label: '데이터 선 두께', value: props.dataStrokeWidth ?? 0, min: 0, max: 4.5, step: 0.1, suffix: 'px', onChange: v => patchProps({ dataStrokeWidth: v }) }),
      React.createElement(SliderRow, { label: '축·테두리 두께', value: props.frameStrokeWidth ?? 0, min: 0, max: 2.5, step: 0.1, suffix: 'px', onChange: v => patchProps({ frameStrokeWidth: v }) }),
    ),

    // 7. 애니메이션·인터랙션 (애니메이션 지원 + 인터랙티브 모드일 때만 표시!)
    caps.supportsAnimation && resolved.renderMode === 'interactive'
      ? React.createElement(
          Section,
          { title: '애니메이션·인터랙션', defaultOpen: false },
          React.createElement(
            'div',
            { style: { display: 'flex', gap: '12px' } },
            React.createElement(Toggle, { checked: resolved.animate, onChange: v => patchProps({ animate: v }), label: '진입 애니메이션' }),
            React.createElement(Toggle, { checked: resolved.tooltip, onChange: v => patchProps({ tooltip: v }), label: '호버 툴팁' }),
          ),
          resolved.animate
            ? React.createElement(
                'div',
                { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
                React.createElement(SliderRow, { label: '재생 시간', value: resolved.animationDuration, min: 200, max: 2000, step: 50, suffix: 'ms', onChange: v => patchProps({ animationDuration: v }) }),
                React.createElement(
                  Row,
                  { label: '가속 곡선' },
                  React.createElement(Seg, {
                    value: resolved.animationEasing,
                    options: [
                      { label: '스프링', value: 'spring' },
                      { label: '부드럽게', value: 'easeOut' },
                      { label: '완만', value: 'easeInOut' },
                      { label: '선형', value: 'linear' },
                    ],
                    onChange: v => patchProps({ animationEasing: v as KiceChartAspectProps['animationEasing'] }),
                  }),
                ),
                React.createElement(
                  'button',
                  {
                    type: 'button',
                    style: { ...s.btn, alignSelf: 'flex-start' },
                    onClick: () => void context.executeCommand(`${EXTENSION_ID}:replay-animation`, {}),
                  },
                  '↻ 애니메이션 다시 재생',
                ),
              )
            : null,
        )
      : null,
  );
}

/**
 * Embedded selection-inspector section (`inspectorFor: CHART_ASPECT_ID`).
 * Automatically mounted by alid inside 선택 속성 when a KICE chart is selected.
 */
export function createInspectorPanelSpec(): ExtensionPanelSpec {
  return {
    panelId: INSPECTOR_PANEL_ID,
    title: 'KICE 차트 세부 속성',
    icon: INSPECTOR_ICON,
    defaultZone: 'right',
    inspectorFor: CHART_ASPECT_ID,
    isolation: 'container',
    mount(hostEl, context) {
      if (!hostEl) return () => {};
      const doc = hostEl.ownerDocument;
      if (!doc || typeof doc.createElement !== 'function') {
        hostEl.textContent = 'KICE 차트 세부 속성';
        return () => {
          hostEl.textContent = '';
        };
      }
      const root = createRoot(hostEl);
      root.render(React.createElement(KiceChartInspectorView, { context }));
      return () => {
        try {
          root.unmount();
        } catch {
          // Ignore unmount errors
        }
      };
    },
  };
}
