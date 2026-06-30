import type { MerchantPaymentSettings } from "~/data/payment/types";
import { PaystackSetupGuide } from "./PaystackSetupGuide";

interface Props {
  settings: MerchantPaymentSettings;
  onChange: (settings: MerchantPaymentSettings) => void;
}

export function MerchantPaystackEditor({ settings, onChange }: Props) {
  const isValidKey = settings.paystackPublicKey.startsWith("pk_");

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-white mb-1">
          Accept Payments
      </h3>
        <p className="text-xs text-gray-400 mb-4">
          Let your customers pay you directly. Enter your Paystack public key below.
        </p>
      </div>

      {isValidKey && settings.paystackPublicKey && (
        <div className="px-4 py-3 bg-emerald-900/30 border border-emerald-700 rounded-xl">
          <p className="text-sm text-emerald-300 font-medium">
            Paystack Connected
          </p>
          <p className="text-xs text-emerald-400/70 mt-0.5">
            Your customers can now pay you directly via Pay Button widgets, or through
            Buy buttons on menu items and pricing tiers.
          </p>
        </div>
      )}

      {!isValidKey && settings.paystackPublicKey && (
        <div className="px-4 py-3 bg-red-900/30 border border-red-700 rounded-xl">
          <p className="text-sm text-red-300 font-medium">
            Invalid Public Key
          </p>
          <p className="text-xs text-red-400/70 mt-0.5">
            Public keys start with <code className="text-red-200">pk_</code>.
            Make sure you&apos;re pasting the Public Key, not the Secret Key.
          </p>
        </div>
      )}

      <div>
        <label className="block text-xs text-gray-400 mb-1.5">
          Paystack Public Key
        </label>
        <input
          type="text"
          value={settings.paystackPublicKey}
          onChange={(e) => onChange({ ...settings, paystackPublicKey: e.target.value })}
          placeholder="pk_live_xxxxxxxxxxxxxxxxxxxx"
          className="w-full px-3 py-2 text-sm bg-gray-700 border border-gray-600 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <PaystackSetupGuide />

      {!settings.paystackPublicKey && (
        <div className="px-4 py-6 bg-gray-800/50 border border-dashed border-gray-600 rounded-xl text-center">
          <p className="text-sm text-gray-400">
            No Paystack key set. Your customers won&apos;t be able to pay until you add one.
          </p>
        </div>
      )}

      <div className="pt-4 border-t border-gray-700">
        <h4 className="text-sm font-medium text-gray-300 mb-2">
          Add payments to your page
        </h4>
        <ul className="space-y-2 text-xs text-gray-400">
          <li className="flex items-start gap-2">
            <span className="text-indigo-400 mt-0.5 font-bold">1.</span>
            <span>
              Go to the <strong className="text-gray-300">Widgets</strong> tab and click{" "}
              <strong className="text-gray-300">Pay Button</strong> to add a standalone
              payment button
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-400 mt-0.5 font-bold">2.</span>
            <span>
              Or add <strong className="text-gray-300">Menu Items</strong> or{" "}
              <strong className="text-gray-300">Pricing Table</strong> widgets and set a
              <strong className="text-gray-300"> Pay Amount</strong> on each item to
              make it purchasable
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-400 mt-0.5 font-bold">✓</span>
            <span>
              When customers click &quot;Buy&quot;, they enter their email and pay via
              Paystack. Money goes straight to <em>your</em> bank account.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
