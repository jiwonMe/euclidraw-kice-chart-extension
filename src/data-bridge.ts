import type { KiceChartSpec } from 'kice-chart';

export interface SpreadsheetTable {
  columns: string[];
  rows: string[][];
  editable: boolean;
  canAddColumns: boolean;
  hint: string;
}

function numStr(v: number | null | undefined): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return '';
  return String(v);
}

function parseNum(raw: string | undefined, fallback = 0): number {
  const cleaned = String(raw ?? '').replace(/,/g, '').trim();
  if (!cleaned) return fallback;
  const v = Number(cleaned);
  return Number.isFinite(v) ? v : fallback;
}

function parseNullableNum(raw: string | undefined): number | null {
  const cleaned = String(raw ?? '').replace(/,/g, '').trim();
  if (!cleaned) return null;
  const v = Number(cleaned);
  return Number.isFinite(v) ? v : null;
}

/**
 * Extract an Excel-friendly 2D spreadsheet table from any KiceChartSpec.
 */
export function specToTable(spec: KiceChartSpec): SpreadsheetTable {
  switch (spec.type) {
    case 'kice-bar': {
      const columns = ['범주', ...spec.series.map(s => s.label || '계열')];
      const rows = spec.categories.map((cat, ci) => [cat, ...spec.series.map(s => numStr(s.values[ci]))]);
      return { columns, rows, editable: true, canAddColumns: true, hint: '첫 열은 범주, 나머지 열은 계열 수치입니다.' };
    }
    case 'kice-combo': {
      const barCols = spec.bars.map(b => `막대:${b.label}`);
      const lineCols = spec.lines.map(l => `선:${l.label}`);
      const columns = ['범주', ...barCols, ...lineCols];
      const rows = spec.categories.map((cat, ci) => [
        cat,
        ...spec.bars.map(b => numStr(b.values[ci])),
        ...spec.lines.map(l => numStr(l.values[ci])),
      ]);
      return { columns, rows, editable: true, canAddColumns: false, hint: '막대: / 선: 접두사로 계열 종류를 구분합니다.' };
    }
    case 'kice-pyramid': {
      const srcRows = spec.panels?.[0]?.rows ?? spec.rows ?? [];
      const lCol = spec.leftLabel || '좌(남)';
      const rCol = spec.rightLabel || '우(여)';
      return {
        columns: ['구간', lCol, rCol],
        rows: srcRows.map(r => [r.label, numStr(r.left), numStr(r.right)]),
        editable: true,
        canAddColumns: false,
        hint: '행별 구간 이름과 좌·우 수치를 편집합니다.',
      };
    }
    case 'kice-pie': {
      const slices = 'plots' in spec ? spec.plots[0]?.slices ?? [] : spec.slices;
      return {
        columns: ['항목', '값', '표기', '무늬'],
        rows: slices.map(s => [s.label, numStr(s.value), s.displayValue ?? '', s.fill ?? '']),
        editable: true,
        canAddColumns: false,
        hint: '항목·값·표기(displayValue)·무늬(solid-mid, hatch-45, dots 등)를 편집합니다.',
      };
    }
    case 'kice-line': {
      const hasWave = spec.series.some(s => Boolean(s.wave));
      if (hasWave) {
        return {
          columns: ['계열', '시작', '끝', '진폭', '주기', '위상', '기준(offset)', '종류(sin/cos/sin2)'],
          rows: spec.series.map(s => [
            s.label,
            numStr(s.wave?.from ?? 0),
            numStr(s.wave?.to ?? 4),
            numStr(s.wave?.amplitude ?? 1),
            numStr(s.wave?.period ?? 2),
            numStr(s.wave?.phase ?? 0),
            numStr(s.wave?.offset ?? 0),
            s.wave?.kind ?? 'sin',
          ]),
          editable: true,
          canAddColumns: false,
          hint: '파형 계열의 진폭·주기·위상·종류(sin/cos/sin2)를 직접 편집합니다.',
        };
      }
      const rows: string[][] = [];
      for (const s of spec.series) {
        for (const raw of s.points ?? []) {
          if (raw === null) continue;
          const pt = Array.isArray(raw) ? { x: raw[0], y: raw[1], segment: '' } : { x: raw.x, y: raw.y, segment: raw.segment ?? '' };
          rows.push([s.label, numStr(pt.x), numStr(pt.y), pt.segment]);
        }
      }
      return {
        columns: ['계열', 'x', 'y', '구간(linear/smooth/sigmoid)'],
        rows,
        editable: true,
        canAddColumns: false,
        hint: '계열 이름별로 선언된 순서대로 점이 연결됩니다.',
      };
    }
    case 'kice-scatter': {
      const rows: string[][] = [];
      for (const s of spec.series) {
        for (const pt of s.points) {
          rows.push([s.label ?? '점', pt.label ?? '', numStr(pt.x), numStr(pt.y), pt.size !== undefined ? numStr(pt.size) : '']);
        }
      }
      return {
        columns: ['계열', '라벨', 'x', 'y', '크기(선택)'],
        rows,
        editable: true,
        canAddColumns: false,
        hint: '각 행이 하나의 좌표점이며, 크기 열을 채우면 버블 산점도로 표시됩니다.',
      };
    }
    case 'kice-energy-level': {
      return {
        columns: ['id', '에너지', '우측 라벨', '좌측 라벨'],
        rows: spec.levels.map(l => [
          l.id,
          numStr(l.energy),
          l.rightLabel ?? '',
          typeof l.leftLabel === 'string' ? l.leftLabel : l.leftLabel ? `${l.leftLabel.sign ?? ''}${l.leftLabel.num}/${l.leftLabel.den}` : '',
        ]),
        editable: true,
        canAddColumns: false,
        hint: '에너지 준위의 값과 좌·우 라벨을 편집합니다.',
      };
    }
    case 'kice-polar': {
      const series = spec.panels?.[0]?.series ?? spec.series ?? [];
      return {
        columns: ['계열', ...spec.axes],
        rows: series.map(s => [s.label, ...spec.axes.map((_, i) => numStr(s.values[i]))]),
        editable: true,
        canAddColumns: true,
        hint: '첫 열은 계열 이름, 나머지 열은 방사축 수치입니다.',
      };
    }
    case 'kice-ts-diagram': {
      const rows: string[][] = [];
      for (const s of spec.series) {
        for (const pt of s.points) {
          rows.push([s.label ?? '해역', pt.label ?? '', numStr(pt.x), numStr(pt.y)]);
        }
      }
      return {
        columns: ['해역', '라벨', '염분(psu)', '수온(℃)'],
        rows,
        editable: true,
        canAddColumns: false,
        hint: '수온·염분 관측점(T–S)을 편집합니다.',
      };
    }
    case 'kice-wind-barb': {
      return {
        columns: ['시각', '풍향(°)', '풍속', '운량(0~1)'],
        rows: spec.observations.map(o => [o.time, numStr(o.directionDeg), numStr(o.speed), numStr(o.cloudCover ?? 1)]),
        editable: true,
        canAddColumns: false,
        hint: '풍향(0°=북, 90°=동, 180°=남, 270°=서)과 풍속·운량을 편집합니다.',
      };
    }
    case 'kice-spectrum': {
      const rows: string[][] = [];
      spec.strips.forEach((st, si) => {
        for (const ln of st.lines) {
          rows.push([String(si + 1), numStr(ln.value), ln.badge ?? ln.label ?? '']);
        }
      });
      return {
        columns: ['띠 번호', '파장', '표지'],
        rows,
        editable: true,
        canAddColumns: false,
        hint: '스펙트럼 띠 번호(1, 2, …)별 선 파장과 기호 표지를 편집합니다.',
      };
    }
    case 'kice-number-line': {
      return {
        columns: ['라벨', '시작', '끝', '행(0/1)'],
        rows: spec.bands.map(b => [b.label, numStr(b.from), numStr(b.to), numStr(b.row ?? 0)]),
        editable: true,
        canAddColumns: false,
        hint: '수치축 위 구간 띠의 시작·끝 값과 단(row)을 편집합니다.',
      };
    }
    case 'kice-reaction-path': {
      return {
        columns: ['경로', '반응물 에너지', '꼭대기 에너지', '생성물 에너지'],
        rows: spec.curves.map(c => [c.label ?? '반응 경로', numStr(c.reactantEnergy), numStr(c.peakEnergy), numStr(c.productEnergy)]),
        editable: true,
        canAddColumns: false,
        hint: '반응물·전이 상태 꼭대기·생성물의 에너지를 편집합니다.',
      };
    }
    case 'kice-ternary': {
      return {
        columns: ['라벨', spec.axes[0], spec.axes[1], spec.axes[2]],
        rows: spec.points.map(p => [p.label, numStr(p.coords[0]), numStr(p.coords[1]), numStr(p.coords[2])]),
        editable: true,
        canAddColumns: false,
        hint: '세 지표 좌표를 행 단위로 편집합니다.',
      };
    }
    case 'kice-energy-band': {
      return {
        columns: ['기둥', '원자가하한', '원자가상한', '전도하한', '전도상한', '전자', '양공'],
        rows: spec.columns.map(col => [
          col.label,
          numStr(col.valence[0]),
          numStr(col.valence[1]),
          numStr(col.conduction[0]),
          numStr(col.conduction[1]),
          numStr(col.electrons ?? 0),
          numStr(col.holes ?? 0),
        ]),
        editable: true,
        canAddColumns: false,
        hint: '반도체 기둥별 원자가 띠·전도띠 범위와 전자/양공 수를 편집합니다.',
      };
    }
    case 'kice-area': {
      const xs = spec.series[0]?.points.map(p => (Array.isArray(p) ? p[0] : p.x)) ?? [];
      return {
        columns: ['x', ...spec.series.map(s => s.label)],
        rows: xs.map((xv, i) => [
          numStr(xv),
          ...spec.series.map(s => {
            const p = s.points[i];
            return numStr(p ? (Array.isArray(p) ? p[1] : p.y) : null);
          }),
        ]),
        editable: true,
        canAddColumns: true,
        hint: '첫 열은 x 좌표, 나머지 열은 계열별 면적 수치입니다.',
      };
    }
    case 'kice-treemap': {
      const panels = spec.panels && spec.panels.length > 0 ? spec.panels : [{ title: '(가)', items: spec.items ?? [] }];
      const rows: string[][] = [];
      panels.forEach((p, pi) => {
        for (const it of p.items) rows.push([p.title ?? `패널${pi + 1}`, it.label, numStr(it.value)]);
      });
      return {
        columns: ['패널', '항목', '값'],
        rows,
        editable: true,
        canAddColumns: false,
        hint: '패널별 항목과 비례 면적 값을 편집합니다.',
      };
    }
    case 'kice-elevation-zone': {
      return {
        columns: ['분포대', '좌사면 상한', '우사면 상한'],
        rows: spec.zones.map(z => [z.label, numStr(z.leftTop), numStr(z.rightTop)]),
        editable: true,
        canAddColumns: false,
        hint: '아래에서 위 순서로 각 식생 분포대의 좌·우 상한 고도(0~100)를 편집합니다.',
      };
    }
    case 'kice-table': {
      return {
        columns: [...spec.headers],
        rows: spec.rows.map(r => [...r]),
        editable: true,
        canAddColumns: true,
        hint: '표 헤더와 셀 내용을 직접 편집합니다.',
      };
    }
    default:
      return {
        columns: ['항목', '안내'],
        rows: [[spec.type, '복합 구조(상평형·등치선·고지자기·다중 패널)는 JSON 탭에서 정밀 편집하세요.']],
        editable: false,
        canAddColumns: false,
        hint: '이 유형은 JSON 탭에서 세부 구조 전체를 편집할 수 있습니다.',
      };
  }
}

/**
 * Apply edited spreadsheet table back onto a base KiceChartSpec while preserving
 * existing styles, axes, annotations, fills, and layout metadata.
 */
export function tableToSpec(base: KiceChartSpec, table: SpreadsheetTable): KiceChartSpec {
  const rows = table.rows.filter(r => r.some(cell => cell.trim() !== ''));
  if (!table.editable || rows.length === 0) return base;

  switch (base.type) {
    case 'kice-bar': {
      const seriesCount = Math.max(1, table.columns.length - 1);
      const categories = rows.map((r, i) => r[0]?.trim() || `항목 ${i + 1}`);
      const series = Array.from({ length: seriesCount }, (_, si) => {
        const prev = base.series[si];
        return {
          ...(prev ?? {}),
          label: table.columns[si + 1]?.trim() || prev?.label || `계열 ${si + 1}`,
          values: rows.map(r => parseNullableNum(r[si + 1])),
        };
      });
      return { ...base, categories, series };
    }
    case 'kice-combo': {
      const categories = rows.map((r, i) => r[0]?.trim() || `${i + 1}`);
      const nBars = base.bars.length;
      const bars = base.bars.map((b, bi) => ({
        ...b,
        label: (table.columns[1 + bi] ?? b.label).replace(/^막대:/, '').trim() || b.label,
        values: rows.map(r => parseNullableNum(r[1 + bi])),
      }));
      const lines = base.lines.map((l, li) => ({
        ...l,
        label: (table.columns[1 + nBars + li] ?? l.label).replace(/^선:/, '').trim() || l.label,
        values: rows.map(r => parseNullableNum(r[1 + nBars + li])),
      }));
      return { ...base, categories, bars, lines };
    }
    case 'kice-pyramid': {
      const prevRows = base.panels?.[0]?.rows ?? base.rows ?? [];
      const nextRows = rows.map((r, i) => ({
        ...(prevRows[i] ?? {}),
        label: r[0]?.trim() || `${i}`,
        left: Math.max(0, parseNum(r[1], 0)),
        right: Math.max(0, parseNum(r[2], 0)),
      }));
      if (base.panels && base.panels.length > 0) {
        return { ...base, panels: [{ ...base.panels[0]!, rows: nextRows }, ...base.panels.slice(1)] };
      }
      return {
        ...base,
        leftLabel: table.columns[1]?.trim() || base.leftLabel,
        rightLabel: table.columns[2]?.trim() || base.rightLabel,
        rows: nextRows,
      };
    }
    case 'kice-pie': {
      const prevSlices = 'plots' in base ? base.plots[0]?.slices ?? [] : base.slices;
      const nextSlices = rows.map((r, i) => {
        const prev = prevSlices[i];
        const label = r[0]?.trim() || `항목 ${i + 1}`;
        const value = Math.max(0.01, parseNum(r[1], 1));
        const displayValue = r[2]?.trim();
        const fill = r[3]?.trim();
        return {
          ...(prev ?? {}),
          label,
          value,
          ...(displayValue ? { displayValue } : { displayValue: undefined }),
          ...(fill ? { fill } : {}),
        };
      });
      if ('plots' in base) {
        return { ...base, plots: [{ ...base.plots[0]!, slices: nextSlices }, ...base.plots.slice(1)] };
      }
      return { ...base, slices: nextSlices };
    }
    case 'kice-line': {
      if (base.series.some(s => Boolean(s.wave))) {
        const nextSeries = rows.map((r, i) => {
          const prev = base.series[i] ?? base.series[0]!;
          const rawKind = r[7]?.trim();
          const kind: 'sin' | 'cos' | 'sin2' = rawKind === 'cos' || rawKind === 'sin2' ? rawKind : 'sin';
          return {
            ...prev,
            label: r[0]?.trim() || prev.label,
            wave: {
              ...(prev.wave ?? { from: 0, to: 4, amplitude: 1, period: 2 }),
              from: parseNum(r[1], 0),
              to: parseNum(r[2], 4),
              amplitude: parseNum(r[3], 1),
              period: Math.max(0.05, parseNum(r[4], 2)),
              phase: parseNum(r[5], 0),
              offset: parseNum(r[6], 0),
              kind,
            },
          };
        });
        return { ...base, series: nextSeries };
      }
      const grouped = new Map<string, { x: number; y: number; segment?: string }[]>();
      for (const r of rows) {
        const name = r[0]?.trim() || '계열 1';
        const list = grouped.get(name) ?? [];
        const seg = r[3]?.trim();
        list.push({ x: parseNum(r[1], 0), y: parseNum(r[2], 0), ...(seg ? { segment: seg } : {}) });
        grouped.set(name, list);
      }
      const prevByName = new Map(base.series.map(s => [s.label, s]));
      const nextSeries = [...grouped.entries()].map(([name, pts], idx) => {
        const prev = prevByName.get(name) ?? base.series[idx];
        return {
          ...(prev ?? {}),
          label: name,
          points: pts.map(p => (p.segment ? { x: p.x, y: p.y, segment: p.segment as never } : ([p.x, p.y] as [number, number]))),
        };
      });
      return { ...base, series: nextSeries };
    }
    case 'kice-scatter': {
      const grouped = new Map<string, { x: number; y: number; label?: string; size?: number }[]>();
      for (const r of rows) {
        const sName = r[0]?.trim() || '점';
        const list = grouped.get(sName) ?? [];
        const label = r[1]?.trim() || undefined;
        const size = parseNullableNum(r[4]);
        list.push({
          x: parseNum(r[2], 0),
          y: parseNum(r[3], 0),
          ...(label ? { label } : {}),
          ...(size !== null && size >= 0 ? { size } : {}),
        });
        grouped.set(sName, list);
      }
      const prevByName = new Map(base.series.map(s => [s.label ?? '점', s]));
      const nextSeries = [...grouped.entries()].map(([name, pts], idx) => {
        const prev = prevByName.get(name) ?? base.series[idx];
        return {
          ...(prev ?? {}),
          label: name,
          points: pts.map((pt, pi) => ({
            ...(prev?.points[pi] ?? {}),
            ...pt,
          })),
        };
      });
      return { ...base, series: nextSeries };
    }
    case 'kice-energy-level': {
      const levels = rows.map((r, i) => {
        const prev = base.levels[i];
        return {
          ...(prev ?? {}),
          id: r[0]?.trim() || String(i + 1),
          energy: parseNum(r[1], -1),
          rightLabel: r[2]?.trim() || undefined,
          leftLabel: r[3]?.trim() || prev?.leftLabel,
        };
      });
      return { ...base, levels };
    }
    case 'kice-polar': {
      const axes = table.columns.slice(1).map((c, i) => c.trim() || `축 ${i + 1}`);
      const prevSeries = base.panels?.[0]?.series ?? base.series ?? [];
      const nextSeries = rows.map((r, i) => ({
        ...(prevSeries[i] ?? {}),
        label: r[0]?.trim() || `계열 ${i + 1}`,
        values: axes.map((_, ai) => Math.max(0, parseNum(r[ai + 1], 0))),
      }));
      if (base.panels && base.panels.length > 0) {
        return { ...base, axes, panels: [{ ...base.panels[0]!, series: nextSeries }, ...base.panels.slice(1)] };
      }
      return { ...base, axes, series: nextSeries };
    }
    case 'kice-ts-diagram': {
      const grouped = new Map<string, { x: number; y: number; label?: string }[]>();
      for (const r of rows) {
        const name = r[0]?.trim() || '해역';
        const list = grouped.get(name) ?? [];
        const label = r[1]?.trim() || undefined;
        list.push({ x: parseNum(r[2], 32), y: parseNum(r[3], 15), ...(label ? { label } : {}) });
        grouped.set(name, list);
      }
      const nextSeries = [...grouped.entries()].map(([name, pts], idx) => {
        const prev = base.series[idx];
        return { ...(prev ?? {}), label: name, points: pts };
      });
      return { ...base, series: nextSeries };
    }
    case 'kice-wind-barb': {
      return {
        ...base,
        observations: rows.map((r, i) => ({
          ...(base.observations[i] ?? {}),
          time: r[0]?.trim() || `${i + 1}시`,
          directionDeg: parseNum(r[1], 0),
          speed: Math.max(0, parseNum(r[2], 5)),
          cloudCover: Math.max(0, Math.min(1, parseNum(r[3], 1))),
        })),
      };
    }
    case 'kice-spectrum': {
      const byStrip = new Map<number, { value: number; badge?: string }[]>();
      for (const r of rows) {
        const idx = Math.max(0, Math.min(base.strips.length - 1, Math.round(parseNum(r[0], 1)) - 1));
        const list = byStrip.get(idx) ?? [];
        const badge = r[2]?.trim() || undefined;
        list.push({ value: parseNum(r[1], 500), ...(badge ? { badge } : {}) });
        byStrip.set(idx, list);
      }
      return {
        ...base,
        strips: base.strips.map((st, si) => ({ ...st, lines: byStrip.get(si) ?? st.lines })),
      };
    }
    case 'kice-number-line': {
      return {
        ...base,
        bands: rows.map((r, i) => ({
          ...(base.bands[i] ?? {}),
          label: r[0]?.trim() || `구간 ${i + 1}`,
          from: parseNum(r[1], 0),
          to: parseNum(r[2], 1),
          row: Math.max(0, Math.round(parseNum(r[3], 0))),
        })),
      };
    }
    case 'kice-reaction-path': {
      return {
        ...base,
        curves: rows.map((r, i) => ({
          ...(base.curves[i] ?? {}),
          label: r[0]?.trim() || undefined,
          reactantEnergy: parseNum(r[1], 20),
          peakEnergy: parseNum(r[2], 80),
          productEnergy: parseNum(r[3], 40),
        })),
      };
    }
    case 'kice-ternary': {
      const axes: [string, string, string] = [
        table.columns[1]?.trim() || base.axes[0],
        table.columns[2]?.trim() || base.axes[1],
        table.columns[3]?.trim() || base.axes[2],
      ];
      return {
        ...base,
        axes,
        points: rows.map((r, i) => ({
          ...(base.points[i] ?? {}),
          label: r[0]?.trim() || String.fromCharCode(65 + i),
          coords: [parseNum(r[1], 0), parseNum(r[2], 0), parseNum(r[3], 0)] as [number, number, number],
        })),
      };
    }
    case 'kice-energy-band': {
      return {
        ...base,
        columns: rows.map((r, i) => ({
          ...(base.columns[i] ?? {}),
          label: r[0]?.trim() || String.fromCharCode(65 + i),
          valence: [parseNum(r[1], 0), parseNum(r[2], 10)] as [number, number],
          conduction: [parseNum(r[3], 30), parseNum(r[4], 50)] as [number, number],
          electrons: Math.max(0, Math.round(parseNum(r[5], 0))),
          holes: Math.max(0, Math.round(parseNum(r[6], 0))),
        })),
      };
    }
    case 'kice-area': {
      const seriesCount = Math.max(1, table.columns.length - 1);
      return {
        ...base,
        series: Array.from({ length: seriesCount }, (_, si) => {
          const prev = base.series[si];
          return {
            ...(prev ?? {}),
            label: table.columns[si + 1]?.trim() || prev?.label || `계열 ${si + 1}`,
            points: rows.map(r => [parseNum(r[0], 0), parseNum(r[si + 1], 0)] as [number, number]),
          };
        }),
      };
    }
    case 'kice-treemap': {
      const byPanel = new Map<string, { label: string; value: number; fill?: string }[]>();
      for (const r of rows) {
        const pTitle = r[0]?.trim() || '(가)';
        const list = byPanel.get(pTitle) ?? [];
        const label = r[1]?.trim() || '항목';
        list.push({ label, value: Math.max(0.1, parseNum(r[2], 1)), fill: label === '기타' ? 'solid-white' : 'solid-light' });
        byPanel.set(pTitle, list);
      }
      const panels = [...byPanel.entries()].map(([title, items]) => ({ title, items }));
      if (panels.length === 1 && !base.panels) {
        return { ...base, items: panels[0]!.items };
      }
      return { ...base, panels };
    }
    case 'kice-elevation-zone': {
      return {
        ...base,
        zones: rows.map((r, i) => ({
          ...(base.zones[i] ?? {}),
          label: r[0]?.trim() || `분포대 ${i + 1}`,
          leftTop: parseNum(r[1], 25 * (i + 1)),
          rightTop: parseNum(r[2], 25 * (i + 1)),
        })),
      };
    }
    case 'kice-table': {
      return {
        ...base,
        headers: table.columns.map((c, i) => c.trim() || `열 ${i + 1}`),
        rows: rows.map(r => table.columns.map((_, ci) => r[ci] ?? '')),
      };
    }
    default:
      return base;
  }
}

function escapeCsvCell(cell: string): string {
  if (/[",\n\r]/.test(cell)) {
    return `"${cell.replace(/"/g, '""')}"`;
  }
  return cell;
}

/** Serialize a SpreadsheetTable to RFC-4180 CSV text. */
export function tableToCsv(table: SpreadsheetTable): string {
  const lines = [table.columns.map(escapeCsvCell).join(',')];
  for (const row of table.rows) {
    lines.push(table.columns.map((_, ci) => escapeCsvCell(row[ci] ?? '')).join(','));
  }
  return lines.join('\n');
}

/**
 * Parse CSV or Excel/Google-Sheets TSV clipboard text into a 2D matrix (header + rows).
 * Auto-detects tab vs comma delimiter and handles quoted values.
 */
export function parseDelimitedText(text: string): { ok: true; columns: string[]; rows: string[][] } | { ok: false; error: string } {
  const normalized = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!normalized) return { ok: false, error: '입력된 데이터가 비어 있습니다.' };

  const firstLine = normalized.split('\n')[0] ?? '';
  const delimiter = firstLine.includes('\t') && !firstLine.includes(',') ? '\t' : firstLine.includes('\t') && firstLine.split('\t').length > firstLine.split(',').length ? '\t' : ',';

  const matrix: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < normalized.length; i++) {
    const ch = normalized[i]!;
    if (inQuotes) {
      if (ch === '"') {
        if (normalized[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(cell.trim());
      cell = '';
    } else if (ch === '\n') {
      row.push(cell.trim());
      if (row.some(c => c !== '')) matrix.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  row.push(cell.trim());
  if (row.some(c => c !== '')) matrix.push(row);

  if (matrix.length < 2) {
    return { ok: false, error: '헤더 행과 최소 1개 이상의 데이터 행이 필요합니다.' };
  }

  const colCount = Math.max(...matrix.map(r => r.length));
  if (colCount < 2) {
    return { ok: false, error: '최소 2개 이상의 열(쉼표 또는 탭 구분)이 필요합니다.' };
  }

  const columns = Array.from({ length: colCount }, (_, i) => matrix[0]![i]?.trim() || `열 ${i + 1}`);
  const rows = matrix.slice(1).map(r => Array.from({ length: colCount }, (_, i) => r[i] ?? ''));
  return { ok: true, columns, rows };
}

/** Parse a pasted Excel/Sheets block (TSV/CSV) without assuming a header row. */
export function parsePasteGrid(text: string): string[][] {
  const normalized = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').replace(/\n+$/, '');
  if (!normalized) return [];
  const sep = normalized.includes('\t') ? '\t' : ',';
  return normalized.split('\n').map(line => line.split(sep).map(s => s.trim()));
}
