import type { PricingWidgetData, WidgetData } from "~/data/widgets/types";
import { FieldEditor } from "../editor/widgets/FieldEditor";
import { useMerchantKey } from "~/data/payment/context";
import { PayButtonInline } from "./shared/PayButtonInline";

function Renderer({ data }: { data: WidgetData }) {
  const d = data as PricingWidgetData;
  const merchantKey = useMerchantKey();
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {d.heading && (
          <h2 className="text-3xl font-bold text-white text-center mb-2">{d.heading}</h2>
        )}
        {d.subtitle && (
          <p className="text-gray-400 text-center mb-10">{d.subtitle}</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {d.tiers.map((tier, i) => (
            <div
              key={i}
              className={`bg-gray-800/50 rounded-2xl p-8 border text-center ${
                tier.popular
                  ? "border-indigo-500 ring-2 ring-indigo-500"
                  : "border-gray-700"
              }`}
            >
              <h3 className="text-xl font-bold text-white">{tier.name}</h3>
              <p className="text-4xl font-bold text-white mt-4">{tier.price}</p>
              <ul className="mt-6 space-y-3 text-left">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-gray-300">
                    <svg
                      className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              {tier.payAmount && tier.payAmount > 0 && merchantKey ? (
                <div className="mt-8">
                  <PayButtonInline
                    merchantKey={merchantKey}
                    amount={tier.payAmount}
                    label={tier.cta || "Buy Now"}
                    description={`${tier.name} - ${tier.price}`}
                  />
                </div>
              ) : tier.cta ? (
                <a
                  href="#"
                  className={`mt-8 block w-full py-3 px-6 rounded-lg font-medium text-center transition ${
                    tier.popular
                      ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                      : "border border-indigo-400 text-indigo-400 hover:bg-indigo-400/10"
                  }`}
                >
                  {tier.cta}
                </a>
              ) : null}
            </div>
          ))}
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
  const d = data as PricingWidgetData;
  return (
    <div>
      <FieldEditor
        label="Heading"
        value={d.heading ?? ""}
        onChange={(v) => onChange({ ...d, heading: v })}
      />
      <FieldEditor
        label="Subtitle"
        value={d.subtitle ?? ""}
        onChange={(v) => onChange({ ...d, subtitle: v })}
      />
      <div className="mb-3">
        <label className="block text-xs font-medium text-gray-400 mb-1">Tiers</label>
        {d.tiers.map((tier, i) => (
          <div
            key={i}
            className="p-2 mb-2 bg-gray-700/50 rounded-lg border border-gray-600"
          >
            <div className="flex justify-between mb-1">
              <span className="text-xs text-gray-500">#{i + 1}</span>
              <button
                onClick={() =>
                  onChange({ ...d, tiers: d.tiers.filter((_, j) => j !== i) })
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
                value={tier.name}
                onChange={(e) => {
                  const next = [...d.tiers];
                  next[i] = { ...next[i], name: e.target.value } as typeof d.tiers[number];
                  onChange({ ...d, tiers: next });
                }}
                className="w-full px-2 py-1 text-xs bg-gray-700 border border-gray-600 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="mb-1">
              <label className="block text-[10px] text-gray-500 mb-0.5">Price (display)</label>
              <input
                type="text"
                value={tier.price}
                onChange={(e) => {
                  const next = [...d.tiers];
                  next[i] = { ...next[i], price: e.target.value } as typeof d.tiers[number];
                  onChange({ ...d, tiers: next });
                }}
                className="w-full px-2 py-1 text-xs bg-gray-700 border border-gray-600 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="mb-1">
              <label className="block text-[10px] text-gray-500 mb-0.5">Pay Amount (NGN)</label>
              <input
                type="number"
                min={0}
                value={tier.payAmount ?? ""}
                onChange={(e) => {
                  const next = [...d.tiers];
                  next[i] = { ...next[i], payAmount: parseInt(e.target.value) || 0 } as typeof d.tiers[number];
                  onChange({ ...d, tiers: next });
                }}
                placeholder="0 = disabled"
                className="w-full px-2 py-1 text-xs bg-gray-700 border border-gray-600 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="mb-1">
              <label className="block text-[10px] text-gray-500 mb-0.5">
                Features (comma separated)
              </label>
              <input
                type="text"
                value={tier.features.join(", ")}
                onChange={(e) => {
                  const next = [...d.tiers];
                  next[i] = {
                    ...next[i],
                    features: e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  } as typeof d.tiers[number];
                  onChange({ ...d, tiers: next });
                }}
                className="w-full px-2 py-1 text-xs bg-gray-700 border border-gray-600 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="mb-1">
              <label className="block text-[10px] text-gray-500 mb-0.5">CTA Button</label>
              <input
                type="text"
                value={tier.cta ?? ""}
                onChange={(e) => {
                  const next = [...d.tiers];
                  next[i] = { ...next[i], cta: e.target.value } as typeof d.tiers[number];
                  onChange({ ...d, tiers: next });
                }}
                className="w-full px-2 py-1 text-xs bg-gray-700 border border-gray-600 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="mt-2 flex items-center gap-2">
              <input
                type="checkbox"
                id={`popular-${i}`}
                checked={!!tier.popular}
                onChange={(e) => {
                  const next = [...d.tiers];
                  next[i] = { ...next[i], popular: e.target.checked } as typeof d.tiers[number];
                  onChange({ ...d, tiers: next });
                }}
                className="rounded bg-gray-700 border-gray-600 text-indigo-500 focus:ring-indigo-500"
              />
              <label htmlFor={`popular-${i}`} className="text-xs text-gray-400">
                Mark as popular
              </label>
            </div>
          </div>
        ))}
        <button
          onClick={() =>
            onChange({
              ...d,
              tiers: [
                ...d.tiers,
                { name: "", price: "", features: [], cta: "", popular: false, payAmount: 0 },
              ],
            })
          }
          className="text-xs text-indigo-400 hover:text-indigo-300"
        >
          + Add tier
        </button>
      </div>
    </div>
  );
}

export { Renderer, Editor };
