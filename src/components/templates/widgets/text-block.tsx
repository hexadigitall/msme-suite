import type { TextBlockWidgetData, WidgetData } from "~/data/widgets/types";
import { FieldEditor } from "../editor/widgets/FieldEditor";

function Renderer({ data }: { data: WidgetData }) {
  const d = data as TextBlockWidgetData;
  return (
    <section className="py-16 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-6">{d.heading}</h2>
        <p className="text-gray-300 leading-relaxed">{d.body}</p>
      </div>
    </section>
  );
}

function Editor({
  data,
  onChange,
}: {
  data: WidgetData;
  onChange: (d: WidgetData) => void;
}) {
  const d = data as TextBlockWidgetData;
  return (
    <div>
      <FieldEditor
        label="Heading"
        value={d.heading}
        onChange={(v) => onChange({ ...d, heading: v })}
      />
      <FieldEditor
        label="Body"
        value={d.body}
        onChange={(v) => onChange({ ...d, body: v })}
        multiline
        rows={6}
      />
    </div>
  );
}

export { Renderer, Editor };
