import type { WidgetData, GridWidgetData, GridCellWidget, WidgetType } from "~/data/widgets/types";
import { getAllWidgetDefinitions, getDefaultWidgetData } from "~/data/widgets/registry";
import { WidgetRenderer } from "./WidgetRenderer";
import { Editor as HeroEditor } from "./hero";
import { Editor as TextBlockEditor } from "./text-block";
import { Editor as ImageEditor } from "./image";
import { Editor as GalleryEditor } from "./gallery";
import { Editor as VideoEditor } from "./video";
import { Editor as ButtonEditor } from "./button";
import { Editor as FeaturesEditor } from "./features";
import { Editor as TestimonialsEditor } from "./testimonials";
import { Editor as PricingEditor } from "./pricing";
import { Editor as MenuEditor } from "./menu";
import { Editor as DividerEditor } from "./divider";
import { Editor as FormEditor } from "./form";
import { Editor as LinkListEditor } from "./link-list";
import { Editor as LogoEditor } from "./logo";
import { Editor as SocialEditor } from "./social";

const gapClasses: Record<string, string> = {
  sm: "gap-2",
  md: "gap-6",
  lg: "gap-10",
};

const colClasses: Record<number, string> = {
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-3",
  4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
};

function Renderer({ data: rawData }: { data: WidgetData }) {
  const d = rawData as GridWidgetData;
  const cells = d.cells ?? [];
  return (
    <section className="py-6">
      <div className={`grid ${colClasses[d.columns] ?? "grid-cols-1"} ${gapClasses[d.gap ?? "md"]}`}>
        {cells.map((cell, i) => (
          <div key={i} className="space-y-6">
            {(cell.widgets ?? []).length === 0 ? (
              <div className="text-center py-8 text-gray-600 text-sm border border-dashed border-gray-700 rounded-lg">
                Empty column
              </div>
            ) : (
              (cell.widgets ?? []).map((w, j) => (
                <WidgetRenderer key={`${i}-${j}`} type={w.type} data={w.data} />
              ))
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Editor({
  data: rawData,
  onChange: rawOnChange,
}: {
  data: WidgetData;
  onChange: (d: WidgetData) => void;
}) {
  const d = rawData as GridWidgetData;
  const onChange = rawOnChange as (d: GridWidgetData) => void;
  const allDefs = getAllWidgetDefinitions();
  const currentCells = d.cells ?? [];

  const updateCells = (cells: GridWidgetData["cells"]) => {
    onChange({ ...d, cells });
  };

  const addToCell = (cellIndex: number, type: WidgetType) => {
    const next = [...currentCells];
    const cell = next[cellIndex];
    if (!cell) return;
    next[cellIndex] = {
      ...cell,
      widgets: [...(cell.widgets ?? []), { type, data: getDefaultWidgetData(type) } as GridCellWidget],
    };
    updateCells(next);
  };

  const removeFromCell = (cellIndex: number, widgetIndex: number) => {
    const next = [...currentCells];
    const cell = next[cellIndex];
    if (!cell) return;
    next[cellIndex] = {
      ...cell,
      widgets: (cell.widgets ?? []).filter((_, j) => j !== widgetIndex),
    };
    updateCells(next);
  };

  const updateCellWidget = (cellIndex: number, widgetIndex: number, data: WidgetData) => {
    const next = [...currentCells];
    const cell = next[cellIndex];
    if (!cell) return;
    next[cellIndex] = {
      ...cell,
      widgets: (cell.widgets ?? []).map((w, j) => (j === widgetIndex ? { ...w, data } : w)),
    };
    updateCells(next);
  };

  const setColumns = (columns: number) => {
    const clamped = Math.min(4, Math.max(2, columns)) as 2 | 3 | 4;
    const cells = [...currentCells];
    while (cells.length < clamped) cells.push({ widgets: [] });
    while (cells.length > clamped) cells.pop();
    onChange({ ...d, columns: clamped, cells });
  };

  return (
    <div>
      <div className="flex gap-3 mb-4">
        <div className="flex-1">
          <label className="block text-[10px] text-gray-500 mb-1">Columns</label>
          <select
            value={d.columns}
            onChange={(e) => setColumns(Number(e.target.value))}
            className="w-full px-2 py-1.5 text-xs bg-gray-700 border border-gray-600 rounded text-white"
          >
            <option value={2}>2 Columns</option>
            <option value={3}>3 Columns</option>
            <option value={4}>4 Columns</option>
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-[10px] text-gray-500 mb-1">Gap</label>
          <select
            value={d.gap ?? "md"}
            onChange={(e) => onChange({ ...d, gap: e.target.value as GridWidgetData["gap"] })}
            className="w-full px-2 py-1.5 text-xs bg-gray-700 border border-gray-600 rounded text-white"
          >
            <option value="sm">Small</option>
            <option value="md">Medium</option>
            <option value="lg">Large</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {currentCells.map((cell, ci) => (
          <div key={ci} className="p-3 bg-gray-750 rounded-lg border border-gray-600">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-gray-300">Column {ci + 1}</span>
              <div className="flex gap-1">
                {allDefs.map((def) => (
                  <button
                    key={def.type}
                    onClick={() => addToCell(ci, def.type)}
                    className="px-1.5 py-0.5 text-[10px] bg-gray-700 hover:bg-gray-600 text-gray-300 rounded transition-colors"
                    title={def.label}
                  >
                    {def.icon}
                  </button>
                ))}
              </div>
            </div>
            {cell.widgets.length === 0 ? (
              <p className="text-[10px] text-gray-500 text-center py-3">Click an icon above to add a widget</p>
            ) : (
              <div className="space-y-2">
                {cell.widgets.map((w, wi) => (
                  <CellWidgetItem
                    key={`${ci}-${wi}`}
                    widget={w}
                    onChange={(data) => updateCellWidget(ci, wi, data)}
                    onRemove={() => removeFromCell(ci, wi)}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function CellWidgetItem({
  widget,
  onChange,
  onRemove,
}: {
  widget: GridCellWidget;
  onChange: (data: WidgetData) => void;
  onRemove: () => void;
}) {
  const defs = getAllWidgetDefinitions();
  const def = defs.find((d) => d.type === widget.type);

  return (
    <div className="p-2 bg-gray-800 rounded border border-gray-600">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] text-gray-400">{def?.icon} {def?.label ?? widget.type}</span>
        <button onClick={onRemove} className="text-[10px] text-red-400 hover:text-red-300">✕</button>
      </div>
      <CellWidgetEditor type={widget.type} data={widget.data} onChange={onChange} />
    </div>
  );
}

const cellEditorMap: Record<string, React.ComponentType<{ data: WidgetData; onChange: (d: WidgetData) => void }>> = {
  hero: HeroEditor,
  "text-block": TextBlockEditor,
  image: ImageEditor,
  gallery: GalleryEditor,
  video: VideoEditor,
  button: ButtonEditor,
  features: FeaturesEditor,
  testimonials: TestimonialsEditor,
  pricing: PricingEditor,
  menu: MenuEditor,
  divider: DividerEditor,
  form: FormEditor,
  "link-list": LinkListEditor,
  logo: LogoEditor,
  social: SocialEditor,
};

function CellWidgetEditor({
  type,
  data,
  onChange,
}: {
  type: WidgetType;
  data: WidgetData;
  onChange: (data: WidgetData) => void;
}) {
  const EditorComp = cellEditorMap[type];
  if (!EditorComp) return <div className="text-[10px] text-gray-500">No editor for {type}</div>;
  return <EditorComp data={data} onChange={onChange} />;
}

export { Renderer, Editor };
