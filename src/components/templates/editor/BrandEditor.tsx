import type { BrandSettings } from "~/data/branding/types";

interface BrandEditorProps {
  settings: BrandSettings;
  onChange: (settings: BrandSettings) => void;
  variantColor: string;
}

function Field({
  label,
  value,
  onChange,
  multiline,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="mb-3">
      <label htmlFor={id} className="block text-xs font-medium text-gray-400 mb-1">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={2}
          className="w-full px-3 py-2 text-sm bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-vertical"
        />
      ) : (
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 text-sm bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      )}
    </div>
  );
}

export function BrandEditor({ settings, onChange, variantColor }: BrandEditorProps) {
  const update = (key: keyof BrandSettings, value: string) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-white mb-4">Brand Settings</h3>

      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-300 mb-2 uppercase tracking-wider">Business Info</h4>
        <Field label="Business Name" value={settings.businessName} onChange={(v) => update("businessName", v)} />
        <Field label="Tagline" value={settings.tagline} onChange={(v) => update("tagline", v)} />
        <Field label="Email" value={settings.email} onChange={(v) => update("email", v)} />
        <Field label="Phone" value={settings.phone} onChange={(v) => update("phone", v)} />
        <Field label="Address" value={settings.address} multiline onChange={(v) => update("address", v)} />
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-300 mb-2 uppercase tracking-wider">Logo</h4>
        <Field label="Logo URL" value={settings.logoUrl} onChange={(v) => update("logoUrl", v)} />
        <p className="text-[10px] text-gray-500 mt-1">Enter a URL to your logo image (PNG, SVG, or JPG)</p>
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-300 mb-2 uppercase tracking-wider">Brand Colors</h4>
        <p className="text-[10px] text-gray-500 mb-3">
          Leave blank to use the template's default colors. Template default:{" "}
          <span className="text-white font-mono">{variantColor}</span>
        </p>
        <ColorField label="Primary Color" value={settings.primaryColor} onChange={(v) => update("primaryColor", v)} />
        <ColorField label="Secondary Color" value={settings.secondaryColor} onChange={(v) => update("secondaryColor", v)} />
        <ColorField label="Accent Color" value={settings.accentColor} onChange={(v) => update("accentColor", v)} />

        {(settings.primaryColor || settings.secondaryColor || settings.accentColor) && (
          <div className="mt-3 flex gap-2">
            {settings.primaryColor && (
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full border border-gray-600" style={{ background: settings.primaryColor }} />
                <span className="text-[10px] text-gray-400">Primary</span>
              </div>
            )}
            {settings.secondaryColor && (
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full border border-gray-600" style={{ background: settings.secondaryColor }} />
                <span className="text-[10px] text-gray-400">Secondary</span>
              </div>
            )}
            {settings.accentColor && (
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full border border-gray-600" style={{ background: settings.accentColor }} />
                <span className="text-[10px] text-gray-400">Accent</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="mb-2 flex items-center gap-2">
      <input
        type="color"
        value={value || "#4f46e5"}
        onChange={(e) => onChange(e.target.value)}
        className="w-8 h-8 rounded cursor-pointer border border-gray-600 bg-transparent"
      />
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="#4f46e5"
        className="flex-1 px-3 py-2 text-sm bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
      />
    </div>
  );
}
