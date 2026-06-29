import type { WidgetData } from "~/data/widgets/types";
import { FieldEditor } from "../editor/widgets/FieldEditor";

export function Renderer({ data: rawData }: { data: WidgetData }) {
  const data = rawData as import("~/data/widgets/types").VideoWidgetData;
  return (
    <div className="max-w-4xl mx-auto">
      <div className="aspect-video bg-gray-800 rounded-xl overflow-hidden">
        {data.embedUrl.includes("youtube.com/embed") ? (
          <iframe
            src={data.embedUrl}
            title="Video"
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 text-sm gap-1">
            <span>Video</span>
            <span className="text-xs text-gray-600 truncate max-w-[90%]">
              {data.embedUrl}
            </span>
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
  const data = rawData as import("~/data/widgets/types").VideoWidgetData;
  const onChange = rawOnChange as (d: import("~/data/widgets/types").VideoWidgetData) => void;
  return (
    <div>
      <div className="mb-2">
        <FieldEditor
          label="Embed URL"
          value={data.embedUrl}
          onChange={(v) => onChange({ ...data, embedUrl: v })}
        />
        <p className="text-[10px] text-gray-500 -mt-2 mb-3">
          Use YouTube embed URL format: https://www.youtube.com/embed/VIDEO_ID
        </p>
      </div>
      <FieldEditor
        label="Caption"
        value={data.caption ?? ""}
        onChange={(v) => onChange({ ...data, caption: v || undefined })}
      />
    </div>
  );
}
