import type { LinkListWidgetData, WidgetData } from "~/data/widgets/types";
import { FieldEditor, ObjectArrayFieldEditor } from "../editor/widgets/FieldEditor";

function Renderer({ data }: { data: WidgetData }) {
  const d = data as LinkListWidgetData;
  return (
    <section className="py-12 px-6">
      {d.heading && (
        <h2 className="text-2xl font-bold text-white text-center mb-6">{d.heading}</h2>
      )}
      <div className="flex flex-wrap justify-center gap-x-2 gap-y-1">
        {d.links.map((link, i) => (
          <span key={i} className="flex items-center gap-2">
            {i > 0 && <span className="text-gray-600">·</span>}
            <a
              href={link.href || "#"}
              className="text-sm text-indigo-400 hover:text-indigo-300 transition"
            >
              {link.label}
            </a>
          </span>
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
  const d = data as LinkListWidgetData;
  return (
    <div>
      <FieldEditor
        label="Heading"
        value={d.heading ?? ""}
        onChange={(v) => onChange({ ...d, heading: v })}
      />
      <ObjectArrayFieldEditor
        label="Links"
        items={d.links}
        onChange={(v) => onChange({ ...d, links: v })}
        fields={[
          { key: "label", label: "Label" },
          { key: "href", label: "URL" },
        ]}
        defaultItem={() => ({ label: "", href: "" })}
      />
    </div>
  );
}

export { Renderer, Editor };
