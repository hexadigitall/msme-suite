import type { WidgetData } from "~/data/widgets/types";
import { FieldEditor, ObjectArrayFieldEditor } from "../editor/widgets/FieldEditor";

export function Renderer({ data: rawData }: { data: WidgetData }) {
  const data = rawData as import("~/data/widgets/types").GalleryWidgetData;
  return (
    <section>
      {data.heading && (
        <h2 className="text-2xl font-bold text-white mb-1">{data.heading}</h2>
      )}
      {data.subtitle && (
        <p className="text-gray-400 mb-4">{data.subtitle}</p>
      )}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {data.items.map((item, i) => (
          <div
            key={i}
            className="bg-gray-800 rounded-lg h-32 flex items-center justify-center p-3"
          >
            <span className="text-sm text-gray-300 text-center leading-snug">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Editor({
  data: rawData,
  onChange: rawOnChange,
}: {
  data: WidgetData;
  onChange: (d: WidgetData) => void;
}) {
  const data = rawData as import("~/data/widgets/types").GalleryWidgetData;
  const onChange = rawOnChange as (d: import("~/data/widgets/types").GalleryWidgetData) => void;
  return (
    <div>
      <FieldEditor
        label="Heading"
        value={data.heading ?? ""}
        onChange={(v) => onChange({ ...data, heading: v || undefined })}
      />
      <FieldEditor
        label="Subtitle"
        value={data.subtitle ?? ""}
        onChange={(v) => onChange({ ...data, subtitle: v || undefined })}
      />
      <ObjectArrayFieldEditor
        label="Items"
        items={data.items}
        onChange={(items) => onChange({ ...data, items })}
        fields={[
          { key: "label", label: "Label" },
          { key: "src", label: "Image URL (optional)" },
        ]}
        defaultItem={() => ({ label: "", src: "" })}
      />
    </div>
  );
}
