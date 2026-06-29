import type { FormWidgetData, WidgetData } from "~/data/widgets/types";
import { FieldEditor, ObjectArrayFieldEditor } from "../editor/widgets/FieldEditor";

function Renderer({ data }: { data: WidgetData }) {
  const d = data as FormWidgetData;
  return (
    <section className="py-12 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">{d.heading}</h2>
      <form
        className="max-w-xl mx-auto bg-gray-800/30 rounded-2xl p-8"
        onSubmit={(e) => e.preventDefault()}
      >
        {d.fields.map((field, i) => (
          <div key={i} className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-1">
              {field.label}
              {field.required && <span className="text-red-400 ml-1">*</span>}
            </label>
            {field.type === "textarea" ? (
              <textarea
                placeholder={field.placeholder}
                rows={4}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            ) : field.type === "select" ? (
              <select className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="" className="bg-gray-800">
                  {field.placeholder || "Select..."}
                </option>
              </select>
            ) : (
              <input
                type={field.type}
                placeholder={field.placeholder}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            )}
          </div>
        ))}
        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 rounded-lg px-8 py-3 font-semibold text-white transition"
        >
          {d.buttonText}
        </button>
      </form>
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
  const d = data as FormWidgetData;
  return (
    <div>
      <FieldEditor
        label="Heading"
        value={d.heading}
        onChange={(v) => onChange({ ...d, heading: v })}
      />
      <FieldEditor
        label="Button Text"
        value={d.buttonText}
        onChange={(v) => onChange({ ...d, buttonText: v })}
      />
      <ObjectArrayFieldEditor
        label="Fields"
        items={d.fields.map((f) => ({
          type: f.type,
          label: f.label,
          placeholder: f.placeholder ?? "",
          required_tag: f.required ? "yes" : "",
        }))}
        onChange={(items) =>
          onChange({
            ...d,
            fields: items.map(({ required_tag, ...rest }) => ({
              ...rest,
              type: rest.type as "text" | "email" | "textarea" | "select",
              required: required_tag === "yes",
            })),
          })
        }
        fields={[
          { key: "type", label: "Type (text/email/textarea/select)" },
          { key: "label", label: "Label" },
          { key: "placeholder", label: "Placeholder" },
          { key: "required_tag", label: "Required? (yes)" },
        ]}
        defaultItem={() => ({
          type: "text",
          label: "",
          placeholder: "",
          required_tag: "",
        })}
      />
    </div>
  );
}

export { Renderer, Editor };
