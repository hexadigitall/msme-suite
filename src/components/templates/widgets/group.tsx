import type { WidgetData, GroupWidgetData, GridCellWidget, WidgetType } from "~/data/widgets/types";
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

function Renderer({ data: rawData }: { data: WidgetData }) {
  const d = rawData as GroupWidgetData;
  const widgets = d.widgets ?? [];
  return (
    <section className="border border-dashed border-gray-600 rounded-xl p-4">
      {widgets.length === 0 ? (
        <div className="text-center py-8 text-gray-500 text-sm">Empty group</div>
      ) : (
        <div className="space-y-4">
          {widgets.map((w, i) => (
            <WidgetRenderer key={i} type={w.type} data={w.data} />
          ))}
        </div>
      )}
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
  const d = rawData as GroupWidgetData;
  const onChange = rawOnChange as (d: GroupWidgetData) => void;
  const allDefs = getAllWidgetDefinitions();
  const currentWidgets = d.widgets ?? [];

  const updateWidgets = (widgets: GroupWidgetData["widgets"]) => {
    onChange({ ...d, widgets });
  };

  const addWidget = (type: WidgetType) => {
    updateWidgets([...currentWidgets, { type, data: getDefaultWidgetData(type) } as GridCellWidget]);
  };

  const removeWidget = (index: number) => {
    updateWidgets(currentWidgets.filter((_, i) => i !== index));
  };

  const updateWidgetData = (index: number, data: WidgetData) => {
    updateWidgets(currentWidgets.map((w, i) => (i === index ? { ...w, data } : w)));
  };

  return (
    <div>
      <div className="mb-3">
        <label className="block text-[10px] text-gray-500 mb-1">Group label (optional)</label>
        <input
          type="text"
          value={d.label ?? ""}
          onChange={(e) => onChange({ ...d, label: e.target.value || undefined })}
          placeholder="My Group"
          className="w-full px-2 py-1.5 text-xs bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-500"
        />
      </div>

      <div className="space-y-2">
        {currentWidgets.map((w, i) => (
          <div key={i} className="p-2 bg-gray-800 rounded border border-gray-600">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-gray-400">
                {allDefs.find((def) => def.type === w.type)?.icon}{" "}
                {allDefs.find((def) => def.type === w.type)?.label ?? w.type}
              </span>
              <button
                onClick={() => removeWidget(i)}
                className="text-[10px] text-red-400 hover:text-red-300"
              >
                ✕
              </button>
            </div>
            <CellWidgetEditor type={w.type} data={w.data} onChange={(data) => updateWidgetData(i, data)} />
          </div>
        ))}
      </div>

      <div className="mt-3">
        <span className="text-[10px] text-gray-500 block mb-1">Add widget</span>
        <div className="flex flex-wrap gap-1">
          {allDefs.map((def) => (
            <button
              key={def.type}
              onClick={() => addWidget(def.type)}
              className="px-1.5 py-0.5 text-[10px] bg-gray-700 hover:bg-gray-600 text-gray-300 rounded transition-colors"
              title={def.label}
            >
              {def.icon}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export { Renderer, Editor };
