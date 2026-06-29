import type { ButtonWidgetData, WidgetData } from "~/data/widgets/types";
import { FieldEditor } from "../editor/widgets/FieldEditor";

const variantStyles: Record<string, string> = {
  primary: "bg-indigo-600 hover:bg-indigo-700 text-white",
  secondary: "bg-gray-600 hover:bg-gray-700 text-white",
  outline: "border border-indigo-400 text-indigo-400 hover:bg-indigo-400/10",
};

function Renderer({ data }: { data: WidgetData }) {
  const d = data as ButtonWidgetData;
  const variant = d.variant ?? "primary";
  const cls = variantStyles[variant] ?? variantStyles.primary;
  return (
    <div className="flex justify-center py-6">
      <a
        href={d.href || "#"}
        className={`rounded-lg px-8 py-3 font-medium transition ${cls}`}
      >
        {d.label}
      </a>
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
  const d = data as ButtonWidgetData;
  return (
    <div>
      <FieldEditor
        label="Label"
        value={d.label}
        onChange={(v) => onChange({ ...d, label: v })}
      />
      <FieldEditor
        label="Href"
        value={d.href}
        onChange={(v) => onChange({ ...d, href: v })}
      />
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">Variant</label>
        <select
          value={d.variant ?? "primary"}
          onChange={(e) => onChange({ ...d, variant: e.target.value as ButtonWidgetData["variant"] })}
          className="w-full px-3 py-2 text-sm bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        >
          <option value="primary">Primary</option>
          <option value="secondary">Secondary</option>
          <option value="outline">Outline</option>
        </select>
      </div>
    </div>
  );
}

export { Renderer, Editor };
