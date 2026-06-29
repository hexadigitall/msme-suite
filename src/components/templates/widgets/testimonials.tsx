import type { TestimonialsWidgetData, WidgetData } from "~/data/widgets/types";
import { FieldEditor, ObjectArrayFieldEditor } from "../editor/widgets/FieldEditor";

function Renderer({ data }: { data: WidgetData }) {
  const d = data as TestimonialsWidgetData;
  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {d.heading && (
          <h2 className="text-3xl font-bold text-white text-center mb-10">{d.heading}</h2>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {d.items.map((item, i) => (
            <div
              key={i}
              className="bg-gray-800/30 rounded-xl p-6 border border-gray-700/50"
            >
              <p className="text-gray-300 leading-relaxed">
                <span className="text-indigo-400 text-lg mr-1">&ldquo;</span>
                {item.text}
                <span className="text-indigo-400 text-lg ml-1">&rdquo;</span>
              </p>
              <p className="font-semibold text-white mt-4">{item.name}</p>
              {item.role && <p className="text-sm text-gray-500">{item.role}</p>}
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
  const d = data as TestimonialsWidgetData;
  return (
    <div>
      <FieldEditor
        label="Heading"
        value={d.heading ?? ""}
        onChange={(v) => onChange({ ...d, heading: v })}
      />
      <ObjectArrayFieldEditor
        label="Items"
        items={d.items.map((it) => ({ name: it.name, role: it.role ?? "", text: it.text }))}
        onChange={(items) => onChange({ ...d, items })}
        fields={[
          { key: "name", label: "Name" },
          { key: "role", label: "Role" },
          { key: "text", label: "Testimonial", multiline: true },
        ]}
        defaultItem={() => ({ name: "", role: "", text: "" })}
      />
    </div>
  );
}

export { Renderer, Editor };
