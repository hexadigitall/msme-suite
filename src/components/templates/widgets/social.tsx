import type { SocialWidgetData, WidgetData, SocialPlatform } from "~/data/widgets/types";
import { FieldEditor, ObjectArrayFieldEditor } from "../editor/widgets/FieldEditor";

const iconPath: Record<string, React.ReactNode> = {
  instagram: (
    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2m-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 010 2.5 1.25 1.25 0 010-2.5M12 7a5 5 0 110 10 5 5 0 010-10m0 2a3 3 0 100 6 3 3 0 000-6z" />
  ),
  facebook: (
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
  ),
  twitter: (
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
  ),
  linkedin: (
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" />
  ),
  youtube: (
    <path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33zM9.75 15.02v-6.5l5.73 3.25-5.73 3.25z" />
  ),
  tiktok: (
    <path d="M9 0h4.5c0 1.5.5 3 1.5 4.5S17.5 6.5 19 7v4c-1.5.5-3 1-4.5 1v7c0 2-1.5 4-3.5 4S7.5 21 7.5 19s1.5-4 3.5-4h1V9.5c-1 .5-2 .5-3 .5C5.5 10 3 7.5 3 4.5 3 2 5.5 0 9 0z" />
  ),
  pinterest: (
    <path d="M10 2a8 8 0 00-3.14 15.4c-.07-.6-.13-1.5.03-2.15.14-.6.93-3.95.93-3.95s-.24-.48-.24-1.18c0-1.1.64-1.93 1.44-1.93.68 0 1 .5 1 1.12 0 .68-.44 1.7-.67 2.65-.2.8.4 1.44 1.18 1.44 1.42 0 2.5-1.5 2.5-3.66 0-1.92-1.38-3.26-3.34-3.26a3.46 3.46 0 00-3.6 3.47c0 .68.26 1.42.6 1.82.06.07.07.14.05.22-.06.26-.2.84-.23.96-.04.15-.1.18-.23.1-.87-.42-1.4-1.7-1.4-2.74 0-2.24 1.62-4.3 4.7-4.3 2.46 0 4.38 1.76 4.38 4.1 0 2.45-1.55 4.42-3.7 4.42-.72 0-1.4-.37-1.63-.82l-.44 1.7c-.16.62-.6 1.4-.9 1.87a8 8 0 102.52-15.8z" />
  ),
  github: (
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
  ),
  whatsapp: (
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  ),
  email: (
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm16 4l-8 5-8-5v2l8 5 8-5V8z" />
  ),
};

const platformColors: Record<string, string> = {
  instagram: "bg-gradient-to-tr from-purple-500 to-pink-500",
  facebook: "bg-blue-600",
  twitter: "bg-sky-500",
  linkedin: "bg-blue-700",
  youtube: "bg-red-600",
  tiktok: "bg-black",
  pinterest: "bg-red-700",
  github: "bg-gray-700",
  whatsapp: "bg-green-600",
  email: "bg-indigo-600",
};

function PlatformIcon({ platform }: { platform: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {iconPath[platform]}
    </svg>
  );
}

function Renderer({ data }: { data: WidgetData }) {
  const d = data as SocialWidgetData;
  const mode = d.displayMode ?? "icons";
  return (
    <section className="py-12 px-6">
      {d.heading && (
        <h2 className="text-2xl font-bold text-center text-white mb-6">{d.heading}</h2>
      )}
      {mode === "icons" ? (
        <div className="flex flex-wrap justify-center gap-4">
          {d.platforms.map((p, i) => (
            <a
              key={i}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center hover:bg-gray-700 transition-colors"
            >
              <PlatformIcon platform={p.platform} />
            </a>
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-3">
          {d.platforms.map((p, i) => (
            <a
              key={i}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-5 py-2.5 rounded-full text-sm font-medium text-white ${platformColors[p.platform] ?? "bg-gray-600"}`}
            >
              {p.platform.charAt(0).toUpperCase() + p.platform.slice(1)}
            </a>
          ))}
        </div>
      )}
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
  const d = data as SocialWidgetData;
  return (
    <div>
      <FieldEditor
        label="Heading"
        value={d.heading ?? ""}
        onChange={(v) => onChange({ ...d, heading: v })}
      />
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">Display Mode</label>
        <select
          value={d.displayMode ?? "icons"}
          onChange={(e) => onChange({ ...d, displayMode: e.target.value as "icons" | "buttons" })}
          className="w-full px-3 py-2 text-sm bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        >
          <option value="icons">Icons</option>
          <option value="buttons">Buttons</option>
        </select>
      </div>
      <ObjectArrayFieldEditor
        label="Platforms"
        items={d.platforms ?? []}
        onChange={(v) => onChange({ ...d, platforms: v as SocialWidgetData["platforms"] })}
        fields={[
          { key: "platform", label: "Platform" },
          { key: "url", label: "URL" },
        ]}
        defaultItem={() => ({ platform: "instagram", url: "" })}
      />
    </div>
  );
}

export { Renderer, Editor };
