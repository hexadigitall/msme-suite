import { useCallback, useState } from "react";
import type { PageWidget, WidgetType, WidgetLayout, GroupWidgetData, GridCellWidget } from "~/data/widgets/types";
import { getAllWidgetDefinitions, getDefaultWidgetData } from "~/data/widgets/registry";
import { WidgetRenderer } from "~/components/templates/widgets/WidgetRenderer";
import { getWidgetEditor } from "./WidgetEditorRegistry";

interface WidgetListManagerProps {
  widgets: PageWidget[];
  onChange: (widgets: PageWidget[]) => void;
  isPaid: boolean;
  onPay: () => void;
}

let widgetCounter = 0;
function generateWidgetId(): string {
  widgetCounter++;
  return `w-${Date.now()}-${widgetCounter}`;
}

export function WidgetListManager({ widgets, onChange, isPaid, onPay }: WidgetListManagerProps) {
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const addWidget = useCallback(
    (type: WidgetType) => {
      const newWidget: PageWidget = {
        id: generateWidgetId(),
        type,
        data: getDefaultWidgetData(type),
      };
      onChange([...widgets, newWidget]);
    },
    [widgets, onChange]
  );

  const removeWidget = useCallback(
    (id: string) => {
      onChange(widgets.filter((w) => w.id !== id));
    },
    [widgets, onChange]
  );

  const moveUp = useCallback(
    (index: number) => {
      if (index === 0) return;
      const next = [...widgets];
      const tmp = next[index]!;
      next[index] = next[index - 1]!;
      next[index - 1] = tmp;
      onChange(next);
    },
    [widgets, onChange]
  );

  const moveDown = useCallback(
    (index: number) => {
      if (index === widgets.length - 1) return;
      const next = [...widgets];
      const tmp = next[index]!;
      next[index] = next[index + 1]!;
      next[index + 1] = tmp;
      onChange(next);
    },
    [widgets, onChange]
  );

  const updateWidgetData = useCallback(
    (id: string, data: unknown) => {
      onChange(
        widgets.map((w) => (w.id === id ? { ...w, data: data as import("~/data/widgets/types").WidgetData } : w))
      );
    },
    [widgets, onChange]
  );

  const updateWidgetLayout = useCallback(
    (id: string, layout: WidgetLayout | undefined) => {
      onChange(
        widgets.map((w) => (w.id === id ? { ...w, layout } : w))
      );
    },
    [widgets, onChange]
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const exitSelectionMode = () => {
    setSelectionMode(false);
    setSelectedIds(new Set());
  };

  const groupSelected = () => {
    const ids = [...selectedIds];
    if (ids.length < 2) return;
    const indices = ids.map((id) => widgets.findIndex((w) => w.id === id)).sort((a, b) => a - b);
    const firstIdx = indices[0]!;
    const childWidgets: GridCellWidget[] = indices
      .map((i) => widgets[i])
      .filter((w): w is PageWidget => !!w)
      .map((w) => ({ type: w.type as WidgetType, data: w.data }));
    const groupWidget: PageWidget = {
      id: generateWidgetId(),
      type: "group",
      data: { widgets: childWidgets, label: `Group (${childWidgets.length})` } as GroupWidgetData,
    };
    const next = widgets.filter((w) => !ids.includes(w.id));
    next.splice(firstIdx, 0, groupWidget);
    onChange(next);
    exitSelectionMode();
  };

  const ungroupWidget = (id: string) => {
    const idx = widgets.findIndex((w) => w.id === id);
    if (idx === -1) return;
    const w = widgets[idx]!;
    if (w.type !== "group") return;
    const gd = w.data as GroupWidgetData;
    const children = (gd.widgets ?? []).map((child) => ({
      id: generateWidgetId(),
      type: child.type,
      data: child.data,
    }));
    const next = [...widgets];
    next.splice(idx, 1, ...children);
    onChange(next);
  };

  const duplicateSelected = () => {
    const ids = [...selectedIds];
    if (ids.length === 0) return;
    const lastIdx = Math.max(...ids.map((id) => widgets.findIndex((w) => w.id === id)));
    const copies: PageWidget[] = ids
      .map((id) => widgets.find((w) => w.id === id))
      .filter((w): w is PageWidget => !!w)
      .map((w) => ({
        id: generateWidgetId(),
        type: w.type,
        data: JSON.parse(JSON.stringify(w.data)),
        layout: w.layout ? { ...w.layout } : undefined,
      }));
    const next = [...widgets];
    next.splice(lastIdx + 1, 0, ...copies);
    onChange(next);
    exitSelectionMode();
  };

  const deleteSelected = () => {
    const ids = [...selectedIds];
    onChange(widgets.filter((w) => !ids.includes(w.id)));
    exitSelectionMode();
  };

  const allDefs = getAllWidgetDefinitions();

  return (
    <div className="space-y-4">
      <div className="sticky top-0 z-10 bg-gray-900 pb-4 border-b border-gray-700">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-white">Widgets</h3>
          <button
            onClick={() => selectionMode ? exitSelectionMode() : setSelectionMode(true)}
            className={`px-3 py-1 text-xs rounded-lg transition-colors ${
              selectionMode
                ? "bg-indigo-600 text-white"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            {selectionMode ? "Done" : "Select"}
          </button>
        </div>
        {!selectionMode && (
          <div className="flex flex-wrap gap-2">
            {allDefs.map((def) => (
              <button
                key={def.type}
                onClick={() => addWidget(def.type)}
                className="px-3 py-1.5 text-xs bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition-colors"
              >
                {def.icon} {def.label}
              </button>
            ))}
          </div>
        )}
        {selectionMode && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={groupSelected}
              disabled={selectedIds.size < 2}
              className="px-3 py-1.5 text-xs bg-indigo-700 hover:bg-indigo-600 text-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Group ({selectedIds.size})
            </button>
            <button
              onClick={duplicateSelected}
              disabled={selectedIds.size === 0}
              className="px-3 py-1.5 text-xs bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Duplicate ({selectedIds.size})
            </button>
            <button
              onClick={deleteSelected}
              disabled={selectedIds.size === 0}
              className="px-3 py-1.5 text-xs bg-red-700 hover:bg-red-600 text-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Delete ({selectedIds.size})
            </button>
          </div>
        )}
      </div>

      <div className="space-y-3">
        {widgets.map((widget, index) => {
          const EditorComp = widget.type ? getWidgetEditor(widget.type) : null;
          const isSelected = selectedIds.has(widget.id);
          return (
            <WidgetCard
              key={widget.id}
              widget={widget}
              index={index}
              total={widgets.length}
              EditorComp={EditorComp}
              isPaid={isPaid}
              isSelected={isSelected}
              selectionMode={selectionMode}
              onToggleSelect={() => toggleSelect(widget.id)}
              onMoveUp={() => moveUp(index)}
              onMoveDown={() => moveDown(index)}
              onRemove={() => removeWidget(widget.id)}
              onDataChange={(data) => updateWidgetData(widget.id, data)}
              onLayoutChange={(layout) => updateWidgetLayout(widget.id, layout)}
              onUngroup={widget.type === "group" ? () => ungroupWidget(widget.id) : undefined}
              onPay={onPay}
            />
          );
        })}
      </div>

      {widgets.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p>No widgets yet. Click a button above to add one.</p>
        </div>
      )}
    </div>
  );
}

function WidgetCard({
  widget,
  index,
  total,
  EditorComp,
  isPaid,
  isSelected,
  selectionMode,
  onToggleSelect,
  onMoveUp,
  onMoveDown,
  onRemove,
  onDataChange,
  onLayoutChange,
  onUngroup,
  onPay,
}: {
  widget: PageWidget;
  index: number;
  total: number;
  EditorComp: ReturnType<typeof getWidgetEditor> | null;
  isPaid: boolean;
  isSelected: boolean;
  selectionMode: boolean;
  onToggleSelect: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRemove: () => void;
  onDataChange: (data: unknown) => void;
  onLayoutChange: (layout: WidgetLayout | undefined) => void;
  onUngroup?: () => void;
  onPay: () => void;
}) {
  const [showLayout, setShowLayout] = useState(false);
  const layout = widget.layout;

  const setWidth = (width: WidgetLayout["width"] | "") => {
    if (!width) {
      if (layout?.alignment) onLayoutChange({ alignment: layout.alignment });
      else onLayoutChange(undefined);
    } else {
      onLayoutChange({ ...layout, width });
    }
  };

  const setAlignment = (alignment: WidgetLayout["alignment"] | "") => {
    if (!alignment) {
      if (layout?.width) onLayoutChange({ width: layout.width });
      else onLayoutChange(undefined);
    } else {
      onLayoutChange({ ...layout, alignment });
    }
  };

  return (
    <div
      className={`bg-gray-800 rounded-xl border overflow-hidden ${
        isSelected ? "border-indigo-500 ring-1 ring-indigo-500" : "border-gray-700"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-2 bg-gray-750 border-b border-gray-700">
        <div className="flex items-center gap-2">
          {selectionMode && (
            <input
              type="checkbox"
              checked={isSelected}
              onChange={onToggleSelect}
              className="rounded bg-gray-700 border-gray-600 text-indigo-500 focus:ring-indigo-500"
            />
          )}
          <span className="text-sm font-medium text-gray-200">
            #{index + 1} {widget.type}
          </span>
        </div>
        <div className="flex gap-1">
          {onUngroup && !selectionMode && (
            <button
              onClick={onUngroup}
              className="px-2 py-1 text-xs text-amber-400 hover:text-amber-300"
              title="Ungroup"
            >
              ⊞
            </button>
          )}
          {!selectionMode && (
            <>
              <button
                onClick={onMoveUp}
                disabled={index === 0}
                className="px-2 py-1 text-xs text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ↑
              </button>
              <button
                onClick={onMoveDown}
                disabled={index === total - 1}
                className="px-2 py-1 text-xs text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ↓
              </button>
              <button
                onClick={onRemove}
                className="px-2 py-1 text-xs text-red-400 hover:text-red-300"
              >
                ✕
              </button>
            </>
          )}
        </div>
      </div>
      <div className="p-4">
        <div className="mb-4 max-h-48 overflow-hidden rounded-lg bg-gray-900/50 opacity-60">
          <WidgetRenderer type={widget.type} data={widget.data} />
        </div>
        {!isPaid ? (
          <div className="relative">
            <div className="absolute inset-0 bg-gray-800/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
              <button
                onClick={onPay}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                Pay to Edit Widgets
              </button>
            </div>
            {EditorComp && (
              <div className="pointer-events-none opacity-30">
                <EditorComp data={widget.data} onChange={() => {}} />
              </div>
            )}
          </div>
        ) : (
          <>
            {EditorComp && (
              <EditorComp
                data={widget.data}
                onChange={(data: unknown) => onDataChange(data)}
              />
            )}
            <button
              onClick={() => setShowLayout(!showLayout)}
              className="mt-3 text-xs text-gray-400 hover:text-gray-200 transition-colors"
            >
              {showLayout ? "Hide Layout" : "Layout"}
            </button>
            {showLayout && (
              <div className="mt-3 p-3 bg-gray-750 rounded-lg border border-gray-600">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-gray-500 mb-1">Width</label>
                    <select
                      value={layout?.width ?? ""}
                      onChange={(e) => setWidth(e.target.value as WidgetLayout["width"] | "")}
                      className="w-full px-2 py-1.5 text-xs bg-gray-700 border border-gray-600 rounded text-white"
                    >
                      <option value="">Default (Full)</option>
                      <option value="wide">Wide</option>
                      <option value="narrow">Narrow</option>
                      <option value="container">Container</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-500 mb-1">Alignment</label>
                    <select
                      value={layout?.alignment ?? ""}
                      onChange={(e) => setAlignment(e.target.value as WidgetLayout["alignment"] | "")}
                      className="w-full px-2 py-1.5 text-xs bg-gray-700 border border-gray-600 rounded text-white"
                    >
                      <option value="">Default (Left)</option>
                      <option value="center">Center</option>
                      <option value="right">Right</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
