import { useState, useCallback, useRef } from "react";

interface Props {
  merchantKey: string;
  amount: number;
  label: string;
  description?: string;
}

export function PayButtonInline({ merchantKey, amount, label, description }: Props) {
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
    if (!merchantKey || amount <= 0) return;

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
          amount: amount * 100,
          currency: "NGN",
          description: description || label,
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
  }, [merchantKey, amount, label, description, loadPaystack]);

  return (
    <span>
      <button
        onClick={handleClick}
        disabled={paying}
        className="inline-block px-4 py-2 text-xs font-medium rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {paying ? "Processing..." : label}
      </button>
      {error && (
        <span className="block text-xs text-red-400 mt-1">{error}</span>
      )}
    </span>
  );
}
