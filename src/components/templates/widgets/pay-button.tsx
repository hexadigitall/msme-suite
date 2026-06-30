import { useState, useCallback, useRef } from "react";
import type { WidgetData } from "~/data/widgets/types";
import { useMerchantKey } from "~/data/payment/context";

export interface PayButtonWidgetData {
  label: string;
  amount: number;
  description: string;
  buttonVariant: "primary" | "secondary" | "outline";
}

export function Renderer({ data }: { data: WidgetData }) {
  const d = data as PayButtonWidgetData;
  const merchantKey = useMerchantKey();
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const paystackReady = useRef(false);

  const loadPaystack = useCallback(() => {
    if (typeof window === "undefined") return;
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://js.paystack.co/v1/inline.js"]'
    );
    if (existing) {
      paystackReady.current = true;
      return;
    }
    const script = document.createElement("script");
    script.src = "https://js.paystack.co/v1/inline.js";
    script.async = true;
    script.onload = () => {
      paystackReady.current = true;
    };
    document.head.appendChild(script);
  }, []);

  const handleClick = useCallback(() => {
    if (!merchantKey) {
      setError("Payment not configured. Merchant public key missing.");
      return;
    }
    if (!d.amount || d.amount <= 0) {
      setError("Invalid amount.");
      return;
    }

    setError(null);
    loadPaystack();

    setTimeout(() => {
      if (paystackReady.current && typeof window !== "undefined") {
        const PaystackPop = (window as unknown as Record<string, unknown>).PaystackPop as {
          setup: (config: {
            key: string;
            email: string;
            amount: number;
            currency: string;
            description?: string;
            onSuccess: () => void;
            onCancel: () => void;
          }) => { openIframe: () => void };
        };

        const customerEmail = prompt("Enter your email address for receipt:") ?? "";
        if (!customerEmail) return;

        PaystackPop.setup({
          key: merchantKey,
          email: customerEmail,
          amount: d.amount * 100,
          currency: "NGN",
          description: d.description || d.label,
          onSuccess: () => {
            setPaying(false);
          },
          onCancel: () => {
            setPaying(false);
            setError("Payment cancelled.");
          },
        }).openIframe();
        setPaying(true);
      } else {
        setError("Payment system loading. Please try again.");
      }
    }, 500);
  }, [merchantKey, d.amount, d.description, d.label, loadPaystack]);

  const baseClasses =
    "inline-block px-6 py-3 text-sm font-medium rounded-lg transition-all";

  const variantClass =
    d.buttonVariant === "secondary"
      ? "bg-gray-100 text-gray-900 hover:bg-gray-200"
      : d.buttonVariant === "outline"
        ? "border border-gray-300 text-gray-900 hover:bg-gray-50"
        : "bg-black text-white hover:bg-gray-800";

  return (
    <div className="text-center py-4">
      {d.description && (
        <p className="text-sm text-gray-500 mb-2">{d.description}</p>
      )}
      <button
        onClick={handleClick}
        disabled={paying}
        className={`${baseClasses} ${variantClass} disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        {paying ? "Processing..." : d.label}
      </button>
      {error && (
        <p className="text-xs text-red-500 mt-2">{error}</p>
      )}
      {!merchantKey && (
        <p className="text-xs text-amber-500 mt-2">
          No payment key configured. Add one in the Payments tab.
        </p>
      )}
    </div>
  );
}

export function Editor({ data, onChange }: { data: WidgetData; onChange: (d: WidgetData) => void }) {
  const d = data as PayButtonWidgetData;
  const update = (partial: Partial<PayButtonWidgetData>) =>
    onChange({ ...d, ...partial });

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs text-gray-400 mb-1">Button Label</label>
        <input
          type="text"
          value={d.label}
          onChange={(e) => update({ label: e.target.value })}
          className="w-full px-3 py-1.5 text-sm bg-gray-700 border border-gray-600 rounded text-white placeholder:text-gray-500"
        />
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1">Amount (NGN)</label>
        <input
          type="number"
          min={1}
          value={d.amount || ""}
          onChange={(e) => update({ amount: parseInt(e.target.value) || 0 })}
          className="w-full px-3 py-1.5 text-sm bg-gray-700 border border-gray-600 rounded text-white placeholder:text-gray-500"
        />
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1">Description (optional)</label>
        <input
          type="text"
          value={d.description}
          onChange={(e) => update({ description: e.target.value })}
          placeholder="e.g. Payment for order #123"
          className="w-full px-3 py-1.5 text-sm bg-gray-700 border border-gray-600 rounded text-white placeholder:text-gray-500"
        />
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1">Button Style</label>
        <select
          value={d.buttonVariant}
          onChange={(e) => update({ buttonVariant: e.target.value as PayButtonWidgetData["buttonVariant"] })}
          className="w-full px-3 py-1.5 text-sm bg-gray-700 border border-gray-600 rounded text-white"
        >
          <option value="primary">Primary (Black)</option>
          <option value="secondary">Secondary (Light)</option>
          <option value="outline">Outline</option>
        </select>
      </div>
    </div>
  );
}
