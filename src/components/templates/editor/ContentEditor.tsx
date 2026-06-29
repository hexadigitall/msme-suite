import { useState } from "react";

interface ContentEditorProps {
  content: Record<string, Record<string, unknown>>;
  onChange: (sectionKey: string, fieldKey: string, value: unknown) => void;
  onArrayChange: (sectionKey: string, fieldKey: string, index: number, item: Record<string, unknown>) => void;
  onArrayAdd: (sectionKey: string, fieldKey: string, template: Record<string, unknown>) => void;
  onArrayRemove: (sectionKey: string, fieldKey: string, index: number) => void;
  isPaid: boolean;
  onPay: () => void;
}

function FieldEditor({
  label,
  value,
  onChange,
}: {
  label: string;
  value: unknown;
  onChange: (val: unknown) => void;
}) {
  const key = label.toLowerCase().replace(/\s+/g, "-");
  if (typeof value === "string") {
    const isLong = value.length > 60;
    return (
      <div>
        <label htmlFor={key} className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
        {isLong ? (
          <textarea
            id={key}
            rows={3}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300/30 focus:border-indigo-300 transition-all"
          />
        ) : (
          <input
            id={key}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300/30 focus:border-indigo-300 transition-all"
          />
        )}
      </div>
    );
  }
  if (typeof value === "number") {
    return (
      <div>
        <label htmlFor={key} className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
        <input
          id={key}
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300/30 focus:border-indigo-300 transition-all"
        />
      </div>
    );
  }
  return null;
}

function SectionEditor({
  sectionKey,
  data,
  onFieldChange,
  onArrayChange,
  onArrayAdd,
  onArrayRemove,
}: {
  sectionKey: string;
  data: Record<string, unknown>;
  onFieldChange: (fieldKey: string, value: unknown) => void;
  onArrayChange: (sectionKey: string, fieldKey: string, index: number, item: Record<string, unknown>) => void;
  onArrayAdd: (sectionKey: string, fieldKey: string, template: Record<string, unknown>) => void;
  onArrayRemove: (sectionKey: string, fieldKey: string, index: number) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);

  if (!data || typeof data !== "object") return null;

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <span className="text-sm font-semibold text-gray-900 capitalize">
          {sectionKey.replace(/([A-Z])/g, " $1").trim()}
        </span>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform ${collapsed ? "" : "rotate-180"}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {!collapsed && (
        <div className="p-4 space-y-4">
          {Object.entries(data).map(([key, value]) => {
            const label = key.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase());
            if (Array.isArray(value)) {
              if (value.length === 0) return null;
              const isPrimitiveArray = typeof value[0] !== "object";
              return (
                <div key={key}>
                  <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
                  <div className="space-y-2">
                    {value.map((item: unknown, i: number) => (
                      <div key={i} className="flex items-center gap-2">
                        {isPrimitiveArray ? (
                          <input
                            type="text"
                            value={item as string}
                            onChange={(e) => onArrayChange(sectionKey, key, i, { "": e.target.value })}
                            className="flex-1 px-3 py-2 text-xs rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300/30 focus:border-indigo-300 transition-all"
                          />
                        ) : (
                          <div className="flex-1 p-3 bg-gray-50 rounded-lg space-y-2">
                            {Object.entries(item as Record<string, unknown>).map(([k, v]) => (
                              <FieldEditor
                                key={k}
                                label={k.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase())}
                                value={v}
                                onChange={(val) => {
                                  const updated = { ...(item as Record<string, unknown>), [k]: val };
                                  onArrayChange(sectionKey, key, i, updated);
                                }}
                              />
                            ))}
                          </div>
                        )}
                        <button
                          onClick={() => onArrayRemove(sectionKey, key, i)}
                          className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => {
                        const tmpl = isPrimitiveArray ? "" : (value.length > 0 ? { ...value[0] as Record<string, unknown> } : {});
                        onArrayAdd(sectionKey, key, typeof tmpl === "string" ? { "": tmpl } : tmpl as Record<string, unknown>);
                      }}
                      className="flex items-center gap-1.5 text-xs text-indigo-500 hover:text-indigo-600 transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Add {label.toLowerCase()}
                    </button>
                  </div>
                </div>
              );
            }
            if (typeof value === "object" && value !== null) {
              return null;
            }
            return (
              <FieldEditor
                key={key}
                label={label}
                value={value}
                onChange={(val) => onFieldChange(key, val)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function ContentEditor({
  content,
  onChange,
  onArrayChange,
  onArrayAdd,
  onArrayRemove,
  isPaid,
  onPay,
}: ContentEditorProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed right-4 top-16 z-50 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-indigo-500 hover:bg-indigo-600 rounded-full shadow-lg transition-all"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        {open ? "Close Editor" : "Customize Content"}
      </button>
      {open && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-[60]"
            onClick={() => setOpen(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 w-96 bg-white shadow-2xl z-[70] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 px-5 py-4 z-10">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">Content Editor</h2>
                <button
                  onClick={() => setOpen(false)}
                  className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Edit text and content for each section</p>
            </div>
            <div className="px-5 py-4 space-y-3 relative">
              {!isPaid && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-20 flex items-center justify-center">
                  <div className="text-center px-8">
                    <span className="text-3xl block mb-3">{'\uD83D\uDD12'}</span>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Unlock Full Customization</h3>
                    <p className="text-xs text-gray-500 mb-4">
                      One-time payment to edit all content, add custom sections, and more.
                    </p>
                    <button
                      onClick={onPay}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-emerald-500 hover:bg-emerald-600 rounded-full shadow-lg transition-all"
                    >
                      Pay with Paystack
                    </button>
                  </div>
                </div>
              )}
              {Object.entries(content).map(([sectionKey, sectionData]) => (
                <SectionEditor
                  key={sectionKey}
                  sectionKey={sectionKey}
                  data={sectionData as Record<string, unknown>}
                  onFieldChange={(fieldKey, value) => onChange(sectionKey, fieldKey, value)}
                  onArrayChange={onArrayChange}
                  onArrayAdd={onArrayAdd}
                  onArrayRemove={onArrayRemove}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </>
  );
}
