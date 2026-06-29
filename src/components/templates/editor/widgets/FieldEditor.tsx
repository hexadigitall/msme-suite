import { useState } from "react";

interface FieldEditorProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  rows?: number;
}

export function FieldEditor({ label, value, onChange, multiline, rows = 3 }: FieldEditorProps) {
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
          rows={rows}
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

interface ArrayFieldEditorProps {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
}

export function ArrayFieldEditor({ label, items, onChange }: ArrayFieldEditorProps) {
  return (
    <div className="mb-3">
      <label className="block text-xs font-medium text-gray-400 mb-1">{label}</label>
      {items.map((item, i) => (
        <div key={i} className="flex gap-2 mb-1">
          <input
            type="text"
            value={item}
            onChange={(e) => {
              const next = [...items];
              next[i] = e.target.value;
              onChange(next);
            }}
            className="flex-1 px-3 py-2 text-sm bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <button
            onClick={() => onChange(items.filter((_, j) => j !== i))}
            className="px-2 py-1 text-xs text-red-400 hover:text-red-300"
          >
            ✕
          </button>
        </div>
      ))}
      <button
        onClick={() => onChange([...items, ""])}
        className="text-xs text-indigo-400 hover:text-indigo-300"
      >
        + Add {label.toLowerCase()}
      </button>
    </div>
  );
}

interface ObjectArrayFieldEditorProps<T extends Record<string, string>> {
  label: string;
  items: T[];
  onChange: (items: T[]) => void;
  fields: { key: keyof T & string; label: string; multiline?: boolean }[];
  defaultItem: () => T;
}

export function ObjectArrayFieldEditor<T extends Record<string, string>>({
  label,
  items,
  onChange,
  fields,
  defaultItem,
}: ObjectArrayFieldEditorProps<T>) {
  return (
    <div className="mb-3">
      <label className="block text-xs font-medium text-gray-400 mb-1">{label}</label>
      {items.map((item, i) => (
        <div key={i} className="p-2 mb-2 bg-gray-700/50 rounded-lg border border-gray-600">
          <div className="flex justify-between mb-1">
            <span className="text-xs text-gray-500">#{i + 1}</span>
            <button
              onClick={() => onChange(items.filter((_, j) => j !== i))}
              className="text-xs text-red-400 hover:text-red-300"
            >
              ✕
            </button>
          </div>
          {fields.map((f) => (
            <div key={f.key} className="mb-1">
              <label className="block text-[10px] text-gray-500 mb-0.5">{f.label}</label>
              {f.multiline ? (
                <textarea
                  value={item[f.key] ?? ""}
                  onChange={(e) => {
                    const next = [...items];
                    next[i] = { ...next[i], [f.key]: e.target.value } as T;
                    onChange(next);
                  }}
                  rows={2}
                  className="w-full px-2 py-1 text-xs bg-gray-700 border border-gray-600 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:border-transparent resize-vertical"
                />
              ) : (
                <input
                  type="text"
                  value={item[f.key] ?? ""}
                  onChange={(e) => {
                    const next = [...items];
                    next[i] = { ...next[i], [f.key]: e.target.value } as T;
                    onChange(next);
                  }}
                  className="w-full px-2 py-1 text-xs bg-gray-700 border border-gray-600 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:border-transparent"
                />
              )}
            </div>
          ))}
        </div>
      ))}
      <button
        onClick={() => onChange([...items, defaultItem()])}
        className="text-xs text-indigo-400 hover:text-indigo-300"
      >
        + Add {label.toLowerCase()}
      </button>
    </div>
  );
}
