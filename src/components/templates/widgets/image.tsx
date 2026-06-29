import type { WidgetData } from "~/data/widgets/types";
import { FieldEditor } from "../editor/widgets/FieldEditor";

export function Renderer({ data: rawData }: { data: WidgetData }) {
  const data = rawData as import("~/data/widgets/types").ImageWidgetData;
  return (
    <div className="max-w-4xl mx-auto">
      <div className="rounded-xl overflow-hidden bg-gray-800 flex items-center justify-center">
        {data.src ? (
          <img
            src={data.src}
            alt={data.alt}
            className="w-full h-auto object-cover"
          />
        ) : (
          <div className="w-full aspect-video flex items-center justify-center text-gray-500 text-sm">
            No image selected
          </div>
        )}
      </div>
      {data.caption && (
        <p className="text-center text-sm text-gray-400 mt-2">{data.caption}</p>
      )}
    </div>
  );
}

export function Editor({
  data: rawData,
  onChange: rawOnChange,
}: {
  data: WidgetData;
  onChange: (d: WidgetData) => void;
}) {
  const data = rawData as import("~/data/widgets/types").ImageWidgetData;
  const onChange = rawOnChange as (d: import("~/data/widgets/types").ImageWidgetData) => void;
  return (
    <div>
      <div className="mb-2">
        <FieldEditor
          label="Image URL"
          value={data.src}
          onChange={(v) => onChange({ ...data, src: v })}
        />
        <p className="text-[10px] text-gray-500 -mt-2 mb-3">
          Use /placeholder.svg or a full URL
        </p>
      </div>
      <FieldEditor
        label="Alt text"
        value={data.alt}
        onChange={(v) => onChange({ ...data, alt: v })}
      />
      <FieldEditor
        label="Caption"
        value={data.caption ?? ""}
        onChange={(v) => onChange({ ...data, caption: v || undefined })}
      />
    </div>
  );
}
