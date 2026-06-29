import type { TypographyWidgetData, WidgetData } from "~/data/widgets/types";
import { FieldEditor } from "../editor/widgets/FieldEditor";

const fontFamilies = [
  "Inter",
  "Roboto",
  "Open Sans",
  "Lato",
  "Montserrat",
  "Poppins",
  "Playfair Display",
  "Merriweather",
  "Source Sans Pro",
  "Oswald",
  "Raleway",
  "Noto Sans",
  "system-ui",
  "serif",
  "monospace",
];

const fontWeights = [300, 400, 500, 600, 700, 800, 900];

const alignments: { value: NonNullable<TypographyWidgetData["alignment"]>; label: string }[] = [
  { value: "left", label: "Left" },
  { value: "center", label: "Center" },
  { value: "right", label: "Right" },
  { value: "justify", label: "Justify" },
];

const selectClass =
  "w-full px-2 py-1.5 text-xs bg-gray-700 border border-gray-600 rounded text-white";

function Renderer({ data }: { data: WidgetData }) {
  const d = data as TypographyWidgetData;
  return (
    <section className="py-8 px-4 max-w-4xl mx-auto" style={d.color ? { color: d.color } : undefined}>
      <h2
        className="mb-4"
        style={{
          fontFamily: d.headingFont,
          fontWeight: d.headingWeight,
          fontSize: d.headingSize,
        }}
      >
        {d.heading}
      </h2>
      <p
        className="leading-relaxed"
        style={{
          fontFamily: d.bodyFont,
          fontWeight: d.bodyWeight,
          fontSize: d.bodySize,
          lineHeight: d.lineHeight,
          letterSpacing: d.letterSpacing,
          textAlign: d.alignment,
        }}
      >
        {d.body}
      </p>
    </section>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-2 mt-4 first:mt-0">
      {children}
    </div>
  );
}

function FontFamilySelect({
  value,
  onChange,
}: {
  value: string | undefined;
  onChange: (v: string) => void;
}) {
  return (
    <select
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      className={selectClass}
    >
      <option value="">Default</option>
      {fontFamilies.map((f) => (
        <option key={f} value={f}>
          {f}
        </option>
      ))}
    </select>
  );
}

function FontWeightSelect({
  value,
  onChange,
}: {
  value: number | undefined;
  onChange: (v: number) => void;
}) {
  return (
    <select
      value={value ?? ""}
      onChange={(e) => onChange(Number(e.target.value))}
      className={selectClass}
    >
      <option value="">Default</option>
      {fontWeights.map((w) => (
        <option key={w} value={w}>
          {w}
        </option>
      ))}
    </select>
  );
}

function Editor({
  data,
  onChange,
}: {
  data: WidgetData;
  onChange: (d: WidgetData) => void;
}) {
  const d = data as TypographyWidgetData;
  const update = (partial: Partial<TypographyWidgetData>) =>
    onChange({ ...d, ...partial });

  return (
    <div>
      <SectionLabel>Content</SectionLabel>
      <FieldEditor
        label="Heading"
        value={d.heading}
        onChange={(v) => update({ heading: v })}
      />
      <FieldEditor
        label="Body"
        value={d.body}
        onChange={(v) => update({ body: v })}
        multiline
        rows={4}
      />

      <SectionLabel>Heading Font</SectionLabel>
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">
          Font Family
        </label>
        <FontFamilySelect
          value={d.headingFont}
          onChange={(v) => update({ headingFont: v })}
        />
      </div>
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">
          Font Weight
        </label>
        <FontWeightSelect
          value={d.headingWeight}
          onChange={(v) => update({ headingWeight: v })}
        />
      </div>
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">
          Font Size
        </label>
        <input
          type="text"
          value={d.headingSize ?? ""}
          onChange={(e) => update({ headingSize: e.target.value })}
          placeholder='e.g. "2rem"'
          className={selectClass}
        />
      </div>

      <SectionLabel>Body Font</SectionLabel>
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">
          Font Family
        </label>
        <FontFamilySelect
          value={d.bodyFont}
          onChange={(v) => update({ bodyFont: v })}
        />
      </div>
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">
          Font Weight
        </label>
        <FontWeightSelect
          value={d.bodyWeight}
          onChange={(v) => update({ bodyWeight: v })}
        />
      </div>
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">
          Font Size
        </label>
        <input
          type="text"
          value={d.bodySize ?? ""}
          onChange={(e) => update({ bodySize: e.target.value })}
          placeholder='e.g. "1rem"'
          className={selectClass}
        />
      </div>

      <SectionLabel>Layout</SectionLabel>
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">
          Line Height
        </label>
        <input
          type="text"
          value={d.lineHeight ?? ""}
          onChange={(e) => update({ lineHeight: e.target.value })}
          placeholder='e.g. "1.6"'
          className={selectClass}
        />
      </div>
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">
          Letter Spacing
        </label>
        <input
          type="text"
          value={d.letterSpacing ?? ""}
          onChange={(e) => update({ letterSpacing: e.target.value })}
          placeholder='e.g. "normal"'
          className={selectClass}
        />
      </div>
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">
          Alignment
        </label>
        <select
          value={d.alignment ?? ""}
          onChange={(e) =>
            update({ alignment: e.target.value as TypographyWidgetData["alignment"] })
          }
          className={selectClass}
        >
          <option value="">Default</option>
          {alignments.map((a) => (
            <option key={a.value} value={a.value}>
              {a.label}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">
          Color
        </label>
        <div className="flex gap-2 items-center">
          <input
            type="text"
            value={d.color ?? ""}
            onChange={(e) => update({ color: e.target.value })}
            placeholder='e.g. "#ffffff"'
            className={selectClass}
          />
          <input
            type="color"
            value={d.color || "#ffffff"}
            onChange={(e) => update({ color: e.target.value })}
            className="w-8 h-8 p-0.5 bg-gray-700 border border-gray-600 rounded cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}

export { Renderer, Editor };
