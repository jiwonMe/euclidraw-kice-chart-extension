import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { validateKiceSpec } from 'kice-chart';
import type { ExtensionPanelSpec, PanelHostContext, WorldReadView } from './alid-types';
import { CHART_ASPECT_ID, EXTENSION_ID, STUDIO_PANEL_ID } from './manifest';
import { resolveKiceChartProps, type KiceChartAspectProps } from './model';
import { KICE_FAMILIES, KICE_PRESETS, type KiceChartPreset, type KicePresetFamily } from './presets';

const STUDIO_ICON = Object.freeze({
  paths: Object.freeze(['M3 3v14h14', 'M6 13l3-4 3 2 4-6']),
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

export function KiceChartStudioView({ context }: { context: PanelHostContext }) {
  const [tick, setTick] = useState(0);
  const [family, setFamily] = useState<'all' | KicePresetFamily>('all');
  const [query, setQuery] = useState('');
  const [specDraft, setSpecDraft] = useState('');
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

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

  const canonicalSpecText = useMemo(() => {
    if (!selected || !resolved) return '';
    return selected.props.specJson?.trim() ? selected.props.specJson : JSON.stringify(resolved.spec, null, 2);
  }, [selected, resolved]);

  useEffect(() => {
    setSpecDraft(canonicalSpecText);
    setStatus(null);
  }, [selected?.id, canonicalSpecText]);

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

  const handleApplySpec = () => {
    if (!selected) return;
    try {
      const parsed: unknown = JSON.parse(specDraft);
      const check = validateKiceSpec(parsed);
      if (!check.valid) {
        setStatus({
          ok: false,
          message: check.errors.map(e => `${e.path}: ${e.message}`).join('; '),
        });
        return;
      }
      setStatus({ ok: true, message: 'JSON 스펙을 적용했습니다.' });
      void context.executeCommand(`${EXTENSION_ID}:update-spec`, {
        entityId: selected.id,
        specJson: JSON.stringify(parsed, null, 2),
      });
    } catch (error) {
      setStatus({ ok: false, message: error instanceof Error ? error.message : 'JSON 구문 오류' });
    }
  };

  return React.createElement(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        padding: '12px',
        fontSize: '12px',
        lineHeight: 1.45,
        color: 'var(--alid-text, #18181b)',
      },
    },
    // Header
    React.createElement(
      'div',
      { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' } },
      React.createElement(
        'div',
        null,
        React.createElement('div', { style: { fontWeight: 700, fontSize: '13px' } }, `KICE 차트 스튜디오 (${KICE_PRESETS.length}종)`),
        React.createElement(
          'div',
          { style: { color: 'var(--alid-text-muted, #71717a)', fontSize: '11px' } },
          selected
            ? `선택됨: ${resolved?.spec.title || resolved?.preset.name} (${resolved?.chartType})`
            : '프리셋을 클릭해 캔버스에 KICE 도판을 추가하세요',
        ),
      ),
      React.createElement(
        'div',
        { style: { display: 'flex', gap: '4px' } },
        React.createElement(
          'button',
          {
            type: 'button',
            onClick: () => void context.executeCommand(`${EXTENSION_ID}:replay-animation`, {}),
            style: {
              padding: '4px 8px',
              borderRadius: '5px',
              border: '1px solid var(--alid-border, #d4d4d8)',
              background: 'transparent',
              color: 'inherit',
              cursor: 'pointer',
              fontSize: '11px',
            },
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
            style: {
              padding: '4px 9px',
              borderRadius: '5px',
              border: 'none',
              background: 'var(--alid-accent, #18181b)',
              color: '#ffffff',
              cursor: 'pointer',
              fontSize: '11px',
              fontWeight: 600,
            },
          },
          '+ 추가',
        ),
      ),
    ),

    // Family Filter Pills
    React.createElement(
      'div',
      { style: { display: 'flex', flexWrap: 'wrap', gap: '4px' } },
      ...KICE_FAMILIES.map(f =>
        React.createElement(
          'button',
          {
            key: f.id,
            type: 'button',
            onClick: () => setFamily(f.id),
            style: {
              padding: '3px 8px',
              borderRadius: '4px',
              border: '1px solid var(--alid-border, #d4d4d8)',
              background: family === f.id ? 'var(--alid-accent, #18181b)' : 'transparent',
              color: family === f.id ? '#ffffff' : 'inherit',
              cursor: 'pointer',
              fontSize: '11px',
            },
          },
          f.label,
        ),
      ),
    ),

    // Search
    React.createElement('input', {
      type: 'search',
      value: query,
      placeholder: '차트 이름·유형 검색 (예: 파형, 상평형, kice-bar)',
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value),
      style: {
        width: '100%',
        boxSizing: 'border-box',
        padding: '6px 8px',
        borderRadius: '5px',
        border: '1px solid var(--alid-border, #d4d4d8)',
        background: 'var(--alid-surface, #ffffff)',
        color: 'inherit',
        fontSize: '12px',
      },
    }),

    // Preset Grid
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
              borderRadius: '6px',
              border: `1px solid ${isActive ? 'var(--alid-accent, #18181b)' : 'var(--alid-border, #e4e4e7)'}`,
              background: isActive ? 'rgba(24, 24, 27, 0.06)' : 'var(--alid-surface, #ffffff)',
              color: 'inherit',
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

    // Live JSON Spec Editor (when a KICE chart entity is selected)
    selected
      ? React.createElement(
          'div',
          { style: { display: 'flex', flexDirection: 'column', gap: '6px', borderTop: '1px solid var(--alid-border, #e4e4e7)', paddingTop: '10px' } },
          React.createElement(
            'div',
            { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
            React.createElement('span', { style: { fontWeight: 600, fontSize: '12px' } }, 'KICE JSON 스펙 편집'),
            React.createElement(
              'div',
              { style: { display: 'flex', gap: '4px' } },
              React.createElement(
                'button',
                {
                  type: 'button',
                  onClick: () => void context.executeCommand(`${EXTENSION_ID}:reset-preset`, { entityId: selected.id }),
                  style: {
                    padding: '3px 7px',
                    borderRadius: '4px',
                    border: '1px solid var(--alid-border, #d4d4d8)',
                    background: 'transparent',
                    color: 'inherit',
                    cursor: 'pointer',
                    fontSize: '11px',
                  },
                },
                '초기화',
              ),
              React.createElement(
                'button',
                {
                  type: 'button',
                  onClick: handleApplySpec,
                  style: {
                    padding: '3px 9px',
                    borderRadius: '4px',
                    border: 'none',
                    background: 'var(--alid-accent, #18181b)',
                    color: '#ffffff',
                    cursor: 'pointer',
                    fontSize: '11px',
                    fontWeight: 600,
                  },
                },
                '적용',
              ),
            ),
          ),
          React.createElement('textarea', {
            value: specDraft,
            spellCheck: false,
            rows: 10,
            onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => setSpecDraft(e.target.value),
            style: {
              width: '100%',
              boxSizing: 'border-box',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: '11px',
              lineHeight: 1.4,
              padding: '8px',
              borderRadius: '5px',
              border: '1px solid var(--alid-border, #d4d4d8)',
              background: 'var(--alid-surface, #ffffff)',
              color: 'inherit',
              resize: 'vertical',
            },
          }),
          status
            ? React.createElement(
                'div',
                {
                  style: {
                    fontSize: '11px',
                    color: status.ok ? '#15803d' : '#b91c1c',
                  },
                },
                status.message,
              )
            : null,
        )
      : null,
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
