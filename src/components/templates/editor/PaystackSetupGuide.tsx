import { useState } from "react";

interface Props {
  onlySteps?: boolean;
}

export function PaystackSetupGuide({ onlySteps }: Props) {
  const [expanded, setExpanded] = useState(false);

  const steps = (
    <ol className="space-y-4 text-sm">
      <li className="flex items-start gap-3">
        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">
          1
        </span>
        <div>
          <p className="font-medium text-gray-200">Log into your Paystack dashboard</p>
          <p className="text-gray-400 text-xs mt-0.5">
            Go to{" "}
            <a
              href="https://dashboard.paystack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 underline"
            >
              dashboard.paystack.com
            </a>{" "}
            and sign in. If you don&apos;t have an account, create one (it&apos;s free).
          </p>
        </div>
      </li>
      <li className="flex items-start gap-3">
        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">
          2
        </span>
        <div>
          <p className="font-medium text-gray-200">Go to Settings &rarr; API Keys &amp; Webhooks</p>
          <p className="text-gray-400 text-xs mt-0.5">
            In the left sidebar, click <strong>Settings</strong>, then select{" "}
            <strong>API Keys &amp; Webhooks</strong>.
          </p>
        </div>
      </li>
      <li className="flex items-start gap-3">
        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">
          3
        </span>
        <div>
          <p className="font-medium text-gray-200">Copy your Public Key</p>
          <p className="text-gray-400 text-xs mt-0.5">
            You&apos;ll see two keys: <strong>Public Key</strong> (starts with{" "}
            <code className="text-indigo-300">pk_</code>) and{" "}
            <strong>Secret Key</strong> (starts with{" "}
            <code className="text-amber-300">sk_</code>).
            <br />
            <span className="text-emerald-400 font-medium">
              Copy only the Public Key.
            </span>{" "}
            The Secret Key stays secret &mdash; never share it.
          </p>
        </div>
      </li>
      <li className="flex items-start gap-3">
        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">
          4
        </span>
        <div>
          <p className="font-medium text-gray-200">Paste it below</p>
          <p className="text-gray-400 text-xs mt-0.5">
            Paste your Public Key into the field above. It should look like{" "}
            <code className="text-indigo-300">pk_live_xxxxxxxxxxxxxxxxxxxx</code>.
          </p>
        </div>
      </li>
      <li className="flex items-start gap-3">
        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">
          5
        </span>
        <div>
          <p className="font-medium text-gray-200">Your customers can now pay you</p>
          <p className="text-gray-400 text-xs mt-0.5">
            Add a <strong>Pay Button</strong> widget to your page, or set a{" "}
            <strong>Pay Amount</strong> on menu items or pricing tiers.
            When customers click &quot;Buy&quot;, they pay you directly via Paystack.
          </p>
        </div>
      </li>
    </ol>
  );

  if (onlySteps) return steps;

  return (
    <div className="border border-gray-700 rounded-xl overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-4 py-3 bg-gray-750 hover:bg-gray-700 transition-colors"
      >
        <span className="text-sm font-medium text-gray-200">
          How to get your Paystack key
        </span>
        <span className={`text-gray-400 transition-transform ${expanded ? "rotate-180" : ""}`}>
          ▼
        </span>
      </button>
      {expanded && (
        <div className="p-4 border-t border-gray-700">
          {steps}
        </div>
      )}
    </div>
  );
}
