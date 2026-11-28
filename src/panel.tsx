import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { validateKiceSpec } from 'kice-chart';
import type { ExtensionPanelSpec, PanelHostContext, WorldReadView } from './alid-types';
import {
  parseDelimitedText,
  parsePasteGrid,
  specToTable,
  tableToCsv,
  tableToSpec,
  type SpreadsheetTable,
} from './data-bridge';
import { CHART_ASPECT_ID, EXTENSION_ID, STUDIO_PANEL_ID } from './manifest';
import { resolveKiceChartProps, type KiceChartAspectProps } from './model';
import { KICE_FAMILIES, KICE_PRESETS, type KiceChartPreset, type KicePresetFamily } from './presets';

const STUDIO_ICON = Object.freeze({
  paths: Object.freeze(['M3 3v14h14', 'M6 13l3-4 3 2 4-6']),
});

type EditorTab = 'table' | 'csv' | 'json';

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

const css = {
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    padding: '12px',
    fontSize: '12px',
    lineHeight: 1.45,
    fontFamily: 'var(--alid-font, Inter, Pretendard, -apple-system, sans-serif)',
    color: 'var(--alid-text, #18181b)',
    background: 'var(--alid-bg-surface, transparent)',
    boxSizing: 'border-box',
  } as React.CSSProperties,
  card: {
    background: 'var(--alid-bg-elevated, var(--alid-bg-surface, #ffffff))',
    border: '1px solid var(--alid-border-subtle, #e4e4e7)',
    borderRadius: 'var(--alid-radius-small, 6px)',
    padding: '10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  } as React.CSSProperties,
  btnGhost: {
    padding: '4px 8px',
    borderRadius: 'var(--alid-control-radius, 4px)',
    border: '1px solid var(--alid-border-strong, #d4d4d8)',
    background: 'var(--alid-bg-muted, transparent)',
    color: 'var(--alid-text, inherit)',
    cursor: 'pointer',
    fontSize: '11px',
    fontWeight: 500,
    lineHeight: 1.3,
  } as React.CSSProperties,
  btnPrimary: {
    padding: '4px 10px',
    borderRadius: 'var(--alid-control-radius, 4px)',
    border: '1px solid var(--alid-accent, #008FF0)',
    background: 'var(--alid-accent, #008FF0)',
    color: 'var(--alid-accent-contrast, #ffffff)',
    cursor: 'pointer',
    fontSize: '11px',
    fontWeight: 600,
    lineHeight: 1.3,
  } as React.CSSProperties,
  input: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '6px 8px',
    borderRadius: 'var(--alid-control-radius, 4px)',
    border: '1px solid var(--alid-border-strong, #d4d4d8)',
    background: 'var(--alid-bg-surface, transparent)',
    color: 'var(--alid-text, inherit)',
    fontSize: '12px',
    outline: 'none',
  } as React.CSSProperties,
  textarea: {
    width: '100%',
    boxSizing: 'border-box',
    fontFamily: 'var(--alid-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace)',
    fontSize: '11px',
    lineHeight: 1.45,
    padding: '8px',
    borderRadius: 'var(--alid-control-radius, 4px)',
    border: '1px solid var(--alid-border-strong, #d4d4d8)',
    background: 'var(--alid-bg-surface, transparent)',
    color: 'var(--alid-text, inherit)',
    resize: 'vertical',
    outline: 'none',
  } as React.CSSProperties,
};

export function KiceChartStudioView({ context }: { context: PanelHostContext }) {
  const [tick, setTick] = useState(0);
  const [family, setFamily] = useState<'all' | KicePresetFamily>('all');
  const [query, setQuery] = useState('');
  const [galleryOpen, setGalleryOpen] = useState(true);
  const [editorTab, setEditorTab] = useState<EditorTab>('table');
  const [tableDraft, setTableDraft] = useState<SpreadsheetTable | null>(null);
  const [csvDraft, setCsvDraft] = useState('');
  const [jsonDraft, setJsonDraft] = useState('');
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cellRefs = useRef<Map<string, HTMLInputElement>>(new Map());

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

  const baseSpecText = useMemo(() => {
    if (!selected || !resolved) return '';
    return selected.props.specJson?.trim() ? selected.props.specJson : JSON.stringify(resolved.baseSpec, null, 2);
  }, [selected, resolved]);

  // Sync drafts whenever selected entity or canonical spec changes
  useEffect(() => {
    if (!resolved) {
      setTableDraft(null);
      setCsvDraft('');
      setJsonDraft('');
      setStatus(null);
      return;
    }
    const tbl = specToTable(resolved.baseSpec);
    setTableDraft(tbl);
    setCsvDraft(tableToCsv(tbl));
    setJsonDraft(baseSpecText);
    setStatus(null);
    if (!tbl.editable && editorTab !== 'json') {
      setEditorTab('json');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected?.id, baseSpecText]);

  const filteredPresets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KICE_PRESETS.filter(p => {
      if (family !== 'all' && p.family !== family) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q)
        || p.type.toLowerCase().includes(q)
        || p.summary.toLowerCase().includes(q)
      );
    });
  }, [family, query]);

  const commitSpec = (nextSpec: unknown, okMessage: string) => {
    if (!selected) return;
    const check = validateKiceSpec(nextSpec);
    if (!check.valid) {
      setStatus({ ok: false, message: check.errors.map(e => `${e.path}: ${e.message}`).join('; ') });
      return;
    }
    const formatted = JSON.stringify(nextSpec, null, 2);
    setStatus({ ok: true, message: okMessage });
    void context.executeCommand(`${EXTENSION_ID}:update-spec`, {
      entityId: selected.id,
      specJson: formatted,
    });
  };

  const handleSelectPreset = (preset: KiceChartPreset) => {
    if (selected) {
      void context.executeCommand(`${EXTENSION_ID}:set-chart-type`, {
        entityId: selected.id,
        chartType: preset.type,
        presetId: preset.id,
      });
    } else {
      void context.executeCommand(`${EXTENSION_ID}:insert-chart`, {
        chartType: preset.type,
        presetId: preset.id,
      });
    }
  };

  // Spreadsheet table helpers
  const updateCell = (ri: number, ci: number, value: string) => {
    setTableDraft(prev => {
      if (!prev) return prev;
      const rows = prev.rows.map((r, i) => (i === ri ? r.map((c, j) => (j === ci ? value : c)) : r));
      const next = { ...prev, rows };
      setCsvDraft(tableToCsv(next));
      return next;
    });
  };

  const updateHeader = (ci: number, value: string) => {
    setTableDraft(prev => {
      if (!prev) return prev;
      const columns = prev.columns.map((c, j) => (j === ci ? value : c));
      const next = { ...prev, columns };
      setCsvDraft(tableToCsv(next));
      return next;
    });
  };

  const addRow = () => {
    setTableDraft(prev => {
      if (!prev) return prev;
      const blank = prev.columns.map((_, ci) => (ci === 0 ? `항목 ${prev.rows.length + 1}` : '0'));
      const next = { ...prev, rows: [...prev.rows, blank] };
      setCsvDraft(tableToCsv(next));
      return next;
    });
  };

  const removeRow = (ri: number) => {
    setTableDraft(prev => {
      if (!prev || prev.rows.length <= 1) return prev;
      const next = { ...prev, rows: prev.rows.filter((_, i) => i !== ri) };
      setCsvDraft(tableToCsv(next));
      return next;
    });
  };

  const addColumn = () => {
    setTableDraft(prev => {
      if (!prev || !prev.canAddColumns) return prev;
      const colName = `계열 ${prev.columns.length}`;
      const next: SpreadsheetTable = {
        ...prev,
        columns: [...prev.columns, colName],
        rows: prev.rows.map(r => [...r, '0']),
      };
      setCsvDraft(tableToCsv(next));
      return next;
    });
  };

  const handleCellPaste = (ri: number, ci: number, e: React.ClipboardEvent<HTMLInputElement>) => {
    const raw = e.clipboardData?.getData('text') ?? '';
    if (!raw.includes('\t') && !raw.includes('\n')) return;
    e.preventDefault();
    const grid = parsePasteGrid(raw);
    if (grid.length === 0) return;

    setTableDraft(prev => {
      if (!prev) return prev;
      const maxCols = prev.canAddColumns
        ? Math.max(prev.columns.length, ci + Math.max(...grid.map(r => r.length)))
        : prev.columns.length;
      const columns = Array.from({ length: maxCols }, (_, i) => prev.columns[i] ?? `계열 ${i}`);
      const rows = prev.rows.map(r => Array.from({ length: maxCols }, (_, i) => r[i] ?? ''));
      for (let dr = 0; dr < grid.length; dr++) {
        const targetR = ri + dr;
        while (rows.length <= targetR) rows.push(new Array<string>(maxCols).fill(''));
        for (let dc = 0; dc < grid[dr]!.length; dc++) {
          const targetC = ci + dc;
          if (targetC < maxCols) rows[targetR]![targetC] = grid[dr]![dc]!;
        }
      }
      const next = { ...prev, columns, rows };
      setCsvDraft(tableToCsv(next));
      setStatus({ ok: true, message: `엑셀 블록(${grid.length}×${grid[0]?.length ?? 1})을 붙여넣었습니다. '표 반영'을 눌러 적용하세요.` });
      return next;
    });
  };

  const handleCellKeyDown = (ri: number, ci: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (!tableDraft) return;
    if (e.key === 'Enter' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (ri + 1 >= tableDraft.rows.length && e.key === 'Enter') {
        addRow();
        setTimeout(() => cellRefs.current.get(`${ri + 1}:${ci}`)?.focus(), 0);
      } else {
        cellRefs.current.get(`${Math.min(tableDraft.rows.length - 1, ri + 1)}:${ci}`)?.focus();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cellRefs.current.get(`${Math.max(0, ri - 1)}:${ci}`)?.focus();
    }
  };

  const handleApplyTable = () => {
    if (!resolved || !tableDraft) return;
    const nextSpec = tableToSpec(resolved.baseSpec, tableDraft);
    commitSpec(nextSpec, `표 데이터(${tableDraft.rows.length}행)를 반영했습니다.`);
  };

  const handleApplyCsv = () => {
    if (!resolved || !tableDraft) return;
    const parsed = parseDelimitedText(csvDraft);
    if (!parsed.ok) {
      setStatus({ ok: false, message: parsed.error });
      return;
    }
    const nextTable: SpreadsheetTable = {
      ...tableDraft,
      columns: parsed.columns,
      rows: parsed.rows,
    };
    setTableDraft(nextTable);
    const nextSpec = tableToSpec(resolved.baseSpec, nextTable);
    commitSpec(nextSpec, `CSV 데이터(${parsed.rows.length}행 × ${parsed.columns.length}열)를 반영했습니다.`);
  };

  const handleCsvFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      setCsvDraft(text);
      const parsed = parseDelimitedText(text);
      if (parsed.ok && resolved && tableDraft) {
        const nextTable: SpreadsheetTable = { ...tableDraft, columns: parsed.columns, rows: parsed.rows };
        setTableDraft(nextTable);
        commitSpec(tableToSpec(resolved.baseSpec, nextTable), `${file.name} (${parsed.rows.length}행) 불러오기 완료`);
      } else if (!parsed.ok) {
        setStatus({ ok: false, message: parsed.error });
      }
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const handleCopyCsv = async () => {
    try {
      await navigator.clipboard?.writeText(csvDraft);
      setStatus({ ok: true, message: 'CSV를 클립보드에 복사했습니다.' });
    } catch {
      setStatus({ ok: false, message: '클립보드 복사에 실패했습니다.' });
    }
  };

  const handleApplyJson = () => {
    try {
      const parsed: unknown = JSON.parse(jsonDraft);
      commitSpec(parsed, 'JSON 스펙을 적용했습니다.');
    } catch (error) {
      setStatus({ ok: false, message: error instanceof Error ? error.message : 'JSON 구문 오류' });
    }
  };

  return React.createElement(
    'div',
    { style: css.root },

    // Header
    React.createElement(
      'div',
      { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' } },
      React.createElement(
        'div',
        { style: { minWidth: 0 } },
        React.createElement('div', { style: { fontWeight: 700, fontSize: '13px' } }, `KICE 차트 스튜디오 (${KICE_PRESETS.length}종)`),
        React.createElement(
          'div',
          {
            style: {
              color: 'var(--alid-text-muted, #71717a)',
              fontSize: '11px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            },
          },
          selected
            ? `선택됨: ${resolved?.spec.title || resolved?.preset.name} (${resolved?.chartType})`
            : '프리셋을 클릭해 캔버스에 KICE 도판을 추가하세요',
        ),
      ),
      React.createElement(
        'div',
        { style: { display: 'flex', gap: '4px', flexShrink: 0 } },
        React.createElement(
          'button',
          {
            type: 'button',
            onClick: () => void context.executeCommand(`${EXTENSION_ID}:replay-animation`, {}),
            style: css.btnGhost,
            title: '화면 내 KICE 차트 애니메이션 다시 재생',
          },
          '↻ 재생',
        ),
        React.createElement(
          'button',
          {
            type: 'button',
            onClick: () =>
              void context.executeCommand(`${EXTENSION_ID}:insert-chart`, {
                chartType: resolved?.chartType ?? 'kice-bar',
                presetId: resolved?.preset.id,
              }),
            style: css.btnPrimary,
          },
          '+ 추가',
        ),
      ),
    ),

    // Data Input & Editor Card (shown prominently at top when a chart is selected!)
    selected && resolved
      ? React.createElement(
          'section',
          { style: css.card },
          React.createElement(
            'div',
            { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' } },
            React.createElement('strong', { style: { fontSize: '12px' } }, '데이터 입력·편집'),
            React.createElement(
              'div',
              {
                role: 'tablist',
                style: {
                  display: 'inline-flex',
                  padding: '2px',
                  borderRadius: '5px',
                  background: 'var(--alid-bg-muted, rgba(128,128,128,0.12))',
                  border: '1px solid var(--alid-border-subtle, #e4e4e7)',
                  gap: '2px',
                },
              },
              ...(
                [
                  { id: 'table' as const, label: '표 (엑셀)' },
                  { id: 'csv' as const, label: 'CSV' },
                  { id: 'json' as const, label: 'JSON' },
                ] as const
              ).map(tab => {
                const active = editorTab === tab.id;
                const disabled = tab.id !== 'json' && !tableDraft?.editable;
                return React.createElement(
                  'button',
                  {
                    key: tab.id,
                    type: 'button',
                    role: 'tab',
                    'aria-selected': active,
                    disabled,
                    onClick: () => setEditorTab(tab.id),
                    style: {
                      padding: '3px 8px',
                      border: 'none',
                      borderRadius: '4px',
                      fontSize: '11px',
                      fontWeight: active ? 600 : 500,
                      cursor: disabled ? 'not-allowed' : 'pointer',
                      opacity: disabled ? 0.45 : 1,
                      background: active ? 'var(--alid-accent, #008FF0)' : 'transparent',
                      color: active ? 'var(--alid-accent-contrast, #ffffff)' : 'var(--alid-text-secondary, inherit)',
                    },
                  },
                  tab.label,
                );
              }),
            ),
          ),

          // Tab 1: Excel-like Spreadsheet Table Editor
          editorTab === 'table' && tableDraft?.editable
            ? React.createElement(
                'div',
                { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
                React.createElement(
                  'div',
                  { style: { fontSize: '11px', color: 'var(--alid-text-muted, #71717a)' } },
                  `${tableDraft.hint} 엑셀·구글시트 범위를 그대로 붙여넣기(⌘V/Ctrl+V)할 수 있습니다.`,
                ),
                React.createElement(
                  'div',
                  {
                    style: {
                      overflowX: 'auto',
                      maxHeight: '260px',
                      overflowY: 'auto',
                      border: '1px solid var(--alid-border-strong, #d4d4d8)',
                      borderRadius: 'var(--alid-control-radius, 4px)',
                      background: 'var(--alid-bg-surface, transparent)',
                    },
                  },
                  React.createElement(
                    'table',
                    {
                      style: {
                        width: '100%',
                        borderCollapse: 'collapse',
                        fontSize: '11.5px',
                        tableLayout: 'auto',
                      },
                    },
                    React.createElement(
                      'thead',
                      null,
                      React.createElement(
                        'tr',
                        { style: { background: 'var(--alid-bg-muted, rgba(128,128,128,0.1))' } },
                        React.createElement(
                          'th',
                          {
                            style: {
                              width: '24px',
                              padding: '4px',
                              fontSize: '10px',
                              color: 'var(--alid-text-muted, #71717a)',
                              borderBottom: '1px solid var(--alid-border-subtle, #e4e4e7)',
                              borderRight: '1px solid var(--alid-border-subtle, #e4e4e7)',
                            },
                          },
                          '#',
                        ),
                        ...tableDraft.columns.map((col, ci) =>
                          React.createElement(
                            'th',
                            {
                              key: ci,
                              style: {
                                padding: '2px',
                                borderBottom: '1px solid var(--alid-border-subtle, #e4e4e7)',
                                borderRight: '1px solid var(--alid-border-subtle, #e4e4e7)',
                                minWidth: ci === 0 ? '72px' : '58px',
                              },
                            },
                            React.createElement('input', {
                              type: 'text',
                              value: col,
                              'aria-label': `열 ${ci + 1} 헤더`,
                              onChange: (e: React.ChangeEvent<HTMLInputElement>) => updateHeader(ci, e.target.value),
                              style: {
                                width: '100%',
                                boxSizing: 'border-box',
                                border: 'none',
                                background: 'transparent',
                                color: 'var(--alid-text, inherit)',
                                fontWeight: 700,
                                fontSize: '11px',
                                padding: '3px 4px',
                                outline: 'none',
                              },
                            }),
                          ),
                        ),
                        React.createElement('th', {
                          style: {
                            width: '24px',
                            borderBottom: '1px solid var(--alid-border-subtle, #e4e4e7)',
                          },
                        }),
                      ),
                    ),
                    React.createElement(
                      'tbody',
                      null,
                      ...tableDraft.rows.map((row, ri) =>
                        React.createElement(
                          'tr',
                          { key: ri },
                          React.createElement(
                            'td',
                            {
                              style: {
                                textAlign: 'center',
                                fontSize: '10px',
                                color: 'var(--alid-text-muted, #71717a)',
                                background: 'var(--alid-bg-muted, rgba(128,128,128,0.06))',
                                borderBottom: '1px solid var(--alid-border-subtle, #e4e4e7)',
                                borderRight: '1px solid var(--alid-border-subtle, #e4e4e7)',
                                userSelect: 'none',
                              },
                            },
                            String(ri + 1),
                          ),
                          ...tableDraft.columns.map((_, ci) =>
                            React.createElement(
                              'td',
                              {
                                key: ci,
                                style: {
                                  padding: 0,
                                  borderBottom: '1px solid var(--alid-border-subtle, #e4e4e7)',
                                  borderRight: '1px solid var(--alid-border-subtle, #e4e4e7)',
                                },
                              },
                              React.createElement('input', {
                                ref: (el: HTMLInputElement | null) => {
                                  const k = `${ri}:${ci}`;
                                  if (el) cellRefs.current.set(k, el);
                                  else cellRefs.current.delete(k);
                                },
                                type: 'text',
                                value: row[ci] ?? '',
                                'aria-label': `행 ${ri + 1} 열 ${ci + 1}`,
                                onChange: (e: React.ChangeEvent<HTMLInputElement>) => updateCell(ri, ci, e.target.value),
                                onPaste: (e: React.ClipboardEvent<HTMLInputElement>) => handleCellPaste(ri, ci, e),
                                onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => handleCellKeyDown(ri, ci, e),
                                style: {
                                  width: '100%',
                                  boxSizing: 'border-box',
                                  border: 'none',
                                  background: 'transparent',
                                  color: 'var(--alid-text, inherit)',
                                  fontFamily: ci > 0 ? 'var(--alid-font-mono, ui-monospace, monospace)' : 'inherit',
                                  fontSize: '11.5px',
                                  padding: '4px 6px',
                                  outline: 'none',
                                },
                              }),
                            ),
                          ),
                          React.createElement(
                            'td',
                            {
                              style: {
                                textAlign: 'center',
                                borderBottom: '1px solid var(--alid-border-subtle, #e4e4e7)',
                              },
                            },
                            React.createElement(
                              'button',
                              {
                                type: 'button',
                                title: '행 삭제',
                                disabled: tableDraft.rows.length <= 1,
                                onClick: () => removeRow(ri),
                                style: {
                                  border: 'none',
                                  background: 'transparent',
                                  color: 'var(--alid-text-muted, #71717a)',
                                  cursor: tableDraft.rows.length <= 1 ? 'not-allowed' : 'pointer',
                                  opacity: tableDraft.rows.length <= 1 ? 0.35 : 0.85,
                                  padding: '2px 4px',
                                  fontSize: '12px',
                                },
                              },
                              '×',
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                React.createElement(
                  'div',
                  { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', flexWrap: 'wrap' } },
                  React.createElement(
                    'div',
                    { style: { display: 'flex', gap: '4px' } },
                    React.createElement('button', { type: 'button', onClick: addRow, style: css.btnGhost }, '+ 행 추가'),
                    tableDraft.canAddColumns
                      ? React.createElement('button', { type: 'button', onClick: addColumn, style: css.btnGhost }, '+ 열 추가')
                      : null,
                  ),
                  React.createElement(
                    'div',
                    { style: { display: 'flex', gap: '4px' } },
                    React.createElement(
                      'button',
                      {
                        type: 'button',
                        onClick: () => void context.executeCommand(`${EXTENSION_ID}:reset-preset`, { entityId: selected.id }),
                        style: css.btnGhost,
                      },
                      '초기화',
                    ),
                    React.createElement('button', { type: 'button', onClick: handleApplyTable, style: css.btnPrimary }, '표 반영'),
                  ),
                ),
              )
            : null,

          // Tab 2: CSV / TSV Import & Edit
          editorTab === 'csv' && tableDraft?.editable
            ? React.createElement(
                'div',
                { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
                React.createElement(
                  'div',
                  { style: { fontSize: '11px', color: 'var(--alid-text-muted, #71717a)' } },
                  'CSV(쉼표) 또는 엑셀 TSV(탭) 데이터를 붙여넣거나 .csv 파일을 불러와 적용할 수 있습니다.',
                ),
                React.createElement('input', {
                  ref: fileInputRef,
                  type: 'file',
                  accept: '.csv,.tsv,.txt,text/csv,text/tab-separated-values',
                  onChange: handleCsvFileUpload,
                  style: { display: 'none' },
                }),
                React.createElement('textarea', {
                  value: csvDraft,
                  spellCheck: false,
                  rows: 8,
                  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => setCsvDraft(e.target.value),
                  style: css.textarea,
                }),
                React.createElement(
                  'div',
                  { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', flexWrap: 'wrap' } },
                  React.createElement(
                    'div',
                    { style: { display: 'flex', gap: '4px' } },
                    React.createElement(
                      'button',
                      { type: 'button', onClick: () => fileInputRef.current?.click(), style: css.btnGhost },
                      '파일 열기(.csv)',
                    ),
                    React.createElement('button', { type: 'button', onClick: handleCopyCsv, style: css.btnGhost }, 'CSV 복사'),
                  ),
                  React.createElement('button', { type: 'button', onClick: handleApplyCsv, style: css.btnPrimary }, 'CSV 반영'),
                ),
              )
            : null,

          // Tab 3: Full JSON Spec Editor
          editorTab === 'json'
            ? React.createElement(
                'div',
                { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
                React.createElement(
                  'div',
                  { style: { fontSize: '11px', color: 'var(--alid-text-muted, #71717a)' } },
                  '주석(dropline, span, event), 축 범위, 파형, 패턴 등 전체 KiceChartSpec JSON을 직접 편집합니다.',
                ),
                React.createElement('textarea', {
                  value: jsonDraft,
                  spellCheck: false,
                  rows: 10,
                  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => setJsonDraft(e.target.value),
                  style: css.textarea,
                }),
                React.createElement(
                  'div',
                  { style: { display: 'flex', justifyContent: 'flex-end', gap: '4px' } },
                  React.createElement(
                    'button',
                    {
                      type: 'button',
                      onClick: () => void context.executeCommand(`${EXTENSION_ID}:reset-preset`, { entityId: selected.id }),
                      style: css.btnGhost,
                    },
                    '프리셋 초기화',
                  ),
                  React.createElement('button', { type: 'button', onClick: handleApplyJson, style: css.btnPrimary }, 'JSON 적용'),
                ),
              )
            : null,

          status
            ? React.createElement(
                'div',
                {
                  style: {
                    fontSize: '11px',
                    padding: '5px 8px',
                    borderRadius: '4px',
                    background: 'var(--alid-bg-muted, rgba(128,128,128,0.1))',
                    color: status.ok ? 'var(--alid-success, #18794e)' : 'var(--alid-danger, #b42335)',
                  },
                },
                status.message,
              )
            : null,
        )
      : null,

    // Preset Gallery Section (collapsible when a chart is selected so data editor stays front-and-center)
    React.createElement(
      'section',
      { style: css.card },
      React.createElement(
        'button',
        {
          type: 'button',
          onClick: () => setGalleryOpen(v => !v),
          style: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            border: 'none',
            background: 'transparent',
            color: 'var(--alid-text, inherit)',
            padding: 0,
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '12px',
          },
        },
        React.createElement('span', null, `차트 프리셋 갤러리 (${filteredPresets.length}/${KICE_PRESETS.length})`),
        React.createElement('span', { style: { color: 'var(--alid-text-muted, #71717a)', fontSize: '11px' } }, galleryOpen ? '▾' : '▸'),
      ),
      galleryOpen
        ? React.createElement(
            'div',
            { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
            React.createElement(
              'div',
              { style: { display: 'flex', flexWrap: 'wrap', gap: '4px' } },
              ...KICE_FAMILIES.map(f => {
                const active = family === f.id;
                return React.createElement(
                  'button',
                  {
                    key: f.id,
                    type: 'button',
                    onClick: () => setFamily(f.id),
                    style: {
                      padding: '3px 8px',
                      borderRadius: 'var(--alid-control-radius, 4px)',
                      border: `1px solid ${active ? 'var(--alid-accent, #008FF0)' : 'var(--alid-border-subtle, #e4e4e7)'}`,
                      background: active ? 'var(--alid-accent, #008FF0)' : 'var(--alid-bg-muted, transparent)',
                      color: active ? 'var(--alid-accent-contrast, #ffffff)' : 'var(--alid-text-secondary, inherit)',
                      cursor: 'pointer',
                      fontSize: '11px',
                    },
                  },
                  f.label,
                );
              }),
            ),
            React.createElement('input', {
              type: 'search',
              value: query,
              placeholder: '프리셋·차트 유형 검색 (예: 파형, 상평형, kice-bar)',
              onChange: (e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value),
              style: css.input,
            }),
            React.createElement(
              'div',
              {
                style: {
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '6px',
                  maxHeight: '220px',
                  overflowY: 'auto',
                },
              },
              ...filteredPresets.map(preset => {
                const isActive = resolved?.preset.id === preset.id;
                return React.createElement(
                  'button',
                  {
                    key: preset.id,
                    type: 'button',
                    onClick: () => handleSelectPreset(preset),
                    style: {
                      textAlign: 'left',
                      padding: '7px 8px',
                      borderRadius: 'var(--alid-radius-small, 6px)',
                      border: `1px solid ${isActive ? 'var(--alid-accent, #008FF0)' : 'var(--alid-border-subtle, #e4e4e7)'}`,
                      background: isActive ? 'var(--alid-accent-soft, rgba(0, 143, 240, 0.12))' : 'var(--alid-bg-surface, transparent)',
                      color: 'var(--alid-text, inherit)',
                      cursor: 'pointer',
                    },
                  },
                  React.createElement('div', { style: { fontWeight: 600, fontSize: '11.5px' } }, preset.name),
                  React.createElement(
                    'div',
                    { style: { fontSize: '10px', color: 'var(--alid-text-muted, #71717a)', marginTop: '2px' } },
                    preset.type,
                  ),
                );
              }),
            ),
          )
        : null,
    ),
  );
}

export function createStudioPanelSpec(): ExtensionPanelSpec {
  return {
    panelId: STUDIO_PANEL_ID,
    title: 'KICE 차트 스튜디오',
    icon: STUDIO_ICON,
    defaultZone: 'right',
    isolation: 'container',
    navigation: {
      group: 'document',
      order: 46,
    },
    mount(hostEl, context) {
      if (!hostEl) return () => {};
      const doc = hostEl.ownerDocument;
      if (!doc || typeof doc.createElement !== 'function') {
        hostEl.textContent = 'KICE 차트 스튜디오';
        return () => {
          hostEl.textContent = '';
        };
      }
      const root = createRoot(hostEl);
      root.render(React.createElement(KiceChartStudioView, { context }));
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
