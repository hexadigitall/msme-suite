import type { DividerWidgetData, WidgetData } from "~/data/widgets/types";

function Renderer({ data }: { data: WidgetData }) {
  const d = data as DividerWidgetData;
  const style = d.style ?? "line";

  if (style === "spacing") {
    return <div className="h-16" />;
  }

  if (style === "dots") {
    return (
      <div className="flex justify-center gap-2 py-8">
        <span className="w-2 h-2 rounded-full bg-gray-600" />
        <span className="w-2 h-2 rounded-full bg-gray-600" />
        <span className="w-2 h-2 rounded-full bg-gray-600" />
      </div>
    );
  }

  return <hr className="border-t border-gray-700 my-8" />;
}

function Editor({
  data,
  onChange,
}: {
  data: WidgetData;
  onChange: (d: WidgetData) => void;
}) {
  const d = data as DividerWidgetData;
  return (
    <div className="mb-3">
      <label className="block text-xs font-medium text-gray-400 mb-1">Style</label>
      <select
        value={d.style ?? "line"}
        onChange={(e) => onChange({ ...d, style: e.target.value as DividerWidgetData["style"] })}
        className="w-full px-3 py-2 text-sm bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
      >
        <option value="line">Line</option>
        <option value="spacing">Spacing</option>
        <option value="dots">Dots</option>
      </select>
    </div>
  );
}

export { Renderer, Editor };
