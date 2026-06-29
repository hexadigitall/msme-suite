import type { HeroWidgetData, WidgetData } from "~/data/widgets/types";
import { FieldEditor, ArrayFieldEditor } from "../editor/widgets/FieldEditor";

function Renderer({ data }: { data: WidgetData }) {
  const d = data as HeroWidgetData;
  return (
    <section className="w-full bg-gradient-to-br from-indigo-900/20 to-transparent py-20 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        {d.badge && (
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-indigo-400 mb-4">
            {d.badge}
          </span>
        )}
        <h1 className="text-4xl font-bold text-white mb-4">{d.headline}</h1>
        <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">{d.description}</p>
        {d.features && d.features.length > 0 && (
          <ul className="flex flex-wrap justify-center gap-4 mb-8">
            {d.features.map((f, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-gray-400">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                {f}
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap justify-center gap-4">
          {d.primaryCta && (
            <a
              href="#"
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-medium transition"
            >
              {d.primaryCta}
            </a>
          )}
          {d.secondaryCta && (
            <a
              href="#"
              className="px-8 py-3 border border-indigo-400 text-indigo-400 hover:bg-indigo-400/10 rounded-lg font-medium transition"
            >
              {d.secondaryCta}
            </a>
          )}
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
  const d = data as HeroWidgetData;
  return (
    <div>
      <FieldEditor
        label="Badge"
        value={d.badge ?? ""}
        onChange={(v) => onChange({ ...d, badge: v })}
      />
      <FieldEditor
        label="Headline"
        value={d.headline}
        onChange={(v) => onChange({ ...d, headline: v })}
      />
      <FieldEditor
        label="Description"
        value={d.description}
        onChange={(v) => onChange({ ...d, description: v })}
        multiline
      />
      <FieldEditor
        label="Primary CTA"
        value={d.primaryCta ?? ""}
        onChange={(v) => onChange({ ...d, primaryCta: v })}
      />
      <FieldEditor
        label="Secondary CTA"
        value={d.secondaryCta ?? ""}
        onChange={(v) => onChange({ ...d, secondaryCta: v })}
      />
      <ArrayFieldEditor
        label="Features"
        items={d.features ?? []}
        onChange={(v) => onChange({ ...d, features: v })}
      />
    </div>
  );
}

export { Renderer, Editor };
