import type { MenuWidgetData, WidgetData } from "~/data/widgets/types";
import { FieldEditor, ObjectArrayFieldEditor } from "../editor/widgets/FieldEditor";

function Renderer({ data }: { data: WidgetData }) {
  const d = data as MenuWidgetData;
  return (
    <section className="py-12 px-6">
      <h2 className="text-3xl font-bold text-center">{d.heading}</h2>
      {d.subtitle && (
        <p className="text-center text-gray-400 mt-2 mb-8">{d.subtitle}</p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {d.items.map((item, i) => (
          <div
            key={i}
            className="p-6 bg-gray-800/30 rounded-xl border border-gray-700/50"
          >
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-lg">{item.name}</h3>
              {item.badge && (
                <span className="inline px-2 py-0.5 bg-indigo-600/20 text-indigo-300 text-xs rounded-full ml-2 whitespace-nowrap">
                  {item.badge}
                </span>
              )}
            </div>
            {item.description && (
              <p className="text-gray-400 text-sm mt-1">{item.description}</p>
            )}
            <p className="text-indigo-400 font-bold mt-2">{item.price}</p>
          </div>
        ))}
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
  const d = data as MenuWidgetData;
  return (
    <div>
      <FieldEditor
        label="Heading"
        value={d.heading}
        onChange={(v) => onChange({ ...d, heading: v })}
      />
      <FieldEditor
        label="Subtitle"
        value={d.subtitle ?? ""}
        onChange={(v) => onChange({ ...d, subtitle: v })}
      />
      <ObjectArrayFieldEditor
        label="Items"
        items={d.items.map((item) => ({
          name: item.name,
          description: item.description,
          price: item.price,
          badge: item.badge ?? "",
        }))}
        onChange={(items) =>
          onChange({
            ...d,
            items: items.map(({ badge, ...rest }) => ({
              ...rest,
              ...(badge ? { badge } : {}),
            })),
          })
        }
        fields={[
          { key: "name", label: "Name" },
          { key: "description", label: "Description", multiline: true },
          { key: "price", label: "Price" },
          { key: "badge", label: "Badge (optional)" },
        ]}
        defaultItem={() => ({
          name: "",
          description: "",
          price: "",
          badge: "",
        })}
      />
    </div>
  );
}

export { Renderer, Editor };
