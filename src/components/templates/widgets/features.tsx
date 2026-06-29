import type { FeaturesWidgetData, WidgetData } from "~/data/widgets/types";
import { FieldEditor, ObjectArrayFieldEditor } from "../editor/widgets/FieldEditor";

function Renderer({ data }: { data: WidgetData }) {
  const d = data as FeaturesWidgetData;
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {d.heading && (
          <h2 className="text-3xl font-bold text-white text-center mb-2">{d.heading}</h2>
        )}
        {d.subtitle && (
          <p className="text-gray-400 text-center mb-10">{d.subtitle}</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {d.items.map((item, i) => (
            <div key={i} className="bg-gray-800/50 rounded-xl p-6">
              <h3 className="font-semibold text-white">{item.name}</h3>
              <p className="text-gray-400 text-sm mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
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
  const d = data as FeaturesWidgetData;
  return (
    <div>
      <FieldEditor
        label="Heading"
        value={d.heading ?? ""}
        onChange={(v) => onChange({ ...d, heading: v })}
      />
      <FieldEditor
        label="Subtitle"
        value={d.subtitle ?? ""}
        onChange={(v) => onChange({ ...d, subtitle: v })}
      />
      <ObjectArrayFieldEditor
        label="Items"
        items={d.items.map((it) => ({ name: it.name, desc: it.desc }))}
        onChange={(items) => onChange({ ...d, items })}
        fields={[
          { key: "name", label: "Name" },
          { key: "desc", label: "Description", multiline: true },
        ]}
        defaultItem={() => ({ name: "", desc: "" })}
      />
    </div>
  );
}

export { Renderer, Editor };
