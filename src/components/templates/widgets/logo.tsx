import type { LogoWidgetData, WidgetData } from "~/data/widgets/types";
import { FieldEditor } from "../editor/widgets/FieldEditor";

const sizeMap: Record<NonNullable<LogoWidgetData["size"]>, string> = {
  sm: "max-w-[100px]",
  md: "max-w-[180px]",
  lg: "max-w-[300px]",
};

function Renderer({ data }: { data: WidgetData }) {
  const d = data as LogoWidgetData;
  const size = d.size ?? "md";
  const img = d.src ? (
    <img src={d.src} alt={d.alt} className={`${sizeMap[size]} h-auto`} />
  ) : (
    <div className="w-full py-12 flex items-center justify-center text-gray-500 text-sm border-2 border-dashed border-gray-600 rounded-lg">
      Logo
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="bg-gray-800/50 rounded-xl p-6 flex items-center justify-center">
        {d.link ? (
          <a href={d.link} target="_blank" rel="noopener noreferrer">
            {img}
          </a>
        ) : (
          img
        )}
      </div>
    </div>
  );
}

function Editor({
  data,
  onChange,
}: {
  data: WidgetData;
  onChange: (d: WidgetData) => void;
}) {
  const d = data as LogoWidgetData;
  return (
    <div>
      <FieldEditor
        label="Image URL"
        value={d.src}
        onChange={(v) => onChange({ ...d, src: v })}
      />
      <FieldEditor
        label="Alt text"
        value={d.alt}
        onChange={(v) => onChange({ ...d, alt: v })}
      />
      <FieldEditor
        label="Link URL"
        value={d.link ?? ""}
        onChange={(v) => onChange({ ...d, link: v || undefined })}
      />
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">
          Size
        </label>
        <select
          value={d.size ?? "md"}
          onChange={(e) =>
            onChange({
              ...d,
              size: e.target.value as LogoWidgetData["size"],
            })
          }
          className="w-full px-3 py-2 text-sm bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        >
          <option value="sm">Small</option>
          <option value="md">Medium</option>
          <option value="lg">Large</option>
        </select>
      </div>
    </div>
  );
}

export { Renderer, Editor };
