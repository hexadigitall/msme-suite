import type { MenuWidgetData, WidgetData } from "~/data/widgets/types";
import { FieldEditor } from "../editor/widgets/FieldEditor";
import { useMerchantKey } from "~/data/payment/context";
import { PayButtonInline } from "./shared/PayButtonInline";

function Renderer({ data }: { data: WidgetData }) {
  const d = data as MenuWidgetData;
  const merchantKey = useMerchantKey();
  return (
    <section className="py-12 px-6">
      <h2 className="text-3xl font-bold text-center">{d.heading}</h2>
      {d.subtitle && (
        <p className="text-center text-gray-400 mt-2 mb-8">{d.subtitle}</p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {d.items.map((item, i) => (
          <div
            key={i}
            className="p-6 bg-gray-800/30 rounded-xl border border-gray-700/50"
          >
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-lg">{item.name}</h3>
              {item.badge && (
                <span className="inline px-2 py-0.5 bg-indigo-600/20 text-indigo-300 text-xs rounded-full ml-2 whitespace-nowrap">
                  {item.badge}
                </span>
              )}
            </div>
            {item.description && (
              <p className="text-gray-400 text-sm mt-1">{item.description}</p>
            )}
            <div className="flex items-center justify-between mt-2">
              <p className="text-indigo-400 font-bold">{item.price}</p>
              {item.payAmount && item.payAmount > 0 && merchantKey && (
                <PayButtonInline
                  merchantKey={merchantKey}
                  amount={item.payAmount}
                  label="Buy"
                  description={item.name}
                />
              )}
            </div>
          </div>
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
  const d = data as MenuWidgetData;
  return (
    <div>
      <FieldEditor
        label="Heading"
        value={d.heading}
        onChange={(v) => onChange({ ...d, heading: v })}
      />
      <FieldEditor
        label="Subtitle"
        value={d.subtitle ?? ""}
        onChange={(v) => onChange({ ...d, subtitle: v })}
      />
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">Items</label>
        {d.items.map((item, i) => (
          <div
            key={i}
            className="p-2 mb-2 bg-gray-700/50 rounded-lg border border-gray-600"
          >
            <div className="flex justify-between mb-1">
              <span className="text-xs text-gray-500">#{i + 1}</span>
              <button
                onClick={() =>
                  onChange({ ...d, items: d.items.filter((_, j) => j !== i) })
                }
                className="text-xs text-red-400 hover:text-red-300"
              >
                ✕
              </button>
            </div>
            <div className="mb-1">
              <label className="block text-[10px] text-gray-500 mb-0.5">Name</label>
              <input
                type="text"
                value={item.name}
                onChange={(e) => {
                  const next = [...d.items];
                  next[i] = { ...next[i], name: e.target.value } as typeof d.items[number];
                  onChange({ ...d, items: next });
                }}
                className="w-full px-2 py-1 text-xs bg-gray-700 border border-gray-600 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="mb-1">
              <label className="block text-[10px] text-gray-500 mb-0.5">Description</label>
              <textarea
                value={item.description}
                onChange={(e) => {
                  const next = [...d.items];
                  next[i] = { ...next[i], description: e.target.value } as typeof d.items[number];
                  onChange({ ...d, items: next });
                }}
                rows={2}
                className="w-full px-2 py-1 text-xs bg-gray-700 border border-gray-600 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:border-transparent resize-vertical"
              />
            </div>
            <div className="mb-1">
              <label className="block text-[10px] text-gray-500 mb-0.5">Price (display)</label>
              <input
                type="text"
                value={item.price}
                onChange={(e) => {
                  const next = [...d.items];
                  next[i] = { ...next[i], price: e.target.value } as typeof d.items[number];
                  onChange({ ...d, items: next });
                }}
                className="w-full px-2 py-1 text-xs bg-gray-700 border border-gray-600 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="mb-1">
              <label className="block text-[10px] text-gray-500 mb-0.5">Badge (optional)</label>
              <input
                type="text"
                value={item.badge ?? ""}
                onChange={(e) => {
                  const next = [...d.items];
                  next[i] = { ...next[i], badge: e.target.value || undefined } as typeof d.items[number];
                  onChange({ ...d, items: next });
                }}
                className="w-full px-2 py-1 text-xs bg-gray-700 border border-gray-600 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="mb-1">
              <label className="block text-[10px] text-gray-500 mb-0.5">Pay Amount (NGN)</label>
              <input
                type="number"
                min={0}
                value={item.payAmount ?? ""}
                onChange={(e) => {
                  const next = [...d.items];
                  const val = parseInt(e.target.value) || 0;
                  next[i] = { ...next[i], payAmount: val > 0 ? val : undefined } as typeof d.items[number];
                  onChange({ ...d, items: next });
                }}
                placeholder="0 = disabled"
                className="w-full px-2 py-1 text-xs bg-gray-700 border border-gray-600 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          </div>
        ))}
        <button
          onClick={() =>
            onChange({
              ...d,
              items: [
                ...d.items,
                { name: "", description: "", price: "", badge: "", payAmount: undefined },
              ],
            })
          }
          className="text-xs text-indigo-400 hover:text-indigo-300"
        >
          + Add item
        </button>
      </div>
    </div>
  );
}

export { Renderer, Editor };
