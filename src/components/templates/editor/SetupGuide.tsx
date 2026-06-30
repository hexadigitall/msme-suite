interface Props {
  onClose: () => void;
  isPaid: boolean;
  hasPaymentKey: boolean;
}

export function SetupGuide({ onClose, isPaid, hasPaymentKey }: Props) {
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h2 className="text-lg font-semibold text-white">
            Setup Guide
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
              Getting Started
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Welcome to the MSME Suite website builder. This editor lets you customize
              your template&apos;s content, add interactive widgets, style your brand,
              and accept payments &mdash; all in one place.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
              Step 1: Edit Content
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-2">
              The <strong className="text-white">Content tab</strong> lets you change all
              the text, images, and data in your template. Update your business name, tagline,
              menu items, services, prices, and more.
            </p>
            <ul className="space-y-1.5 text-sm text-gray-400 ml-4 list-disc">
              <li>Click any field to edit it</li>
              <li>Add or remove items from lists (menu, features, team)</li>
              <li>Changes appear instantly in the preview</li>
              <li>All data saves automatically to your browser</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
              Step 2: Add Widgets
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-2">
              The <strong className="text-white">Widgets tab</strong> lets you enhance your
              page with interactive content blocks.
            </p>
            <ul className="space-y-1.5 text-sm text-gray-400 ml-4 list-disc">
              <li>Click any widget button to add it below your template</li>
              <li>Rearrange widgets with the up/down arrows</li>
              <li>Group multiple widgets into a container</li>
              <li>Use the Layout panel to control width and alignment</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
              Step 3: Brand Your Site
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-2">
              The <strong className="text-white">Branding tab</strong> customizes your
              site&apos;s look and feel.
            </p>
            <ul className="space-y-1.5 text-sm text-gray-400 ml-4 list-disc">
              <li>Set your business name, tagline, and logo URL</li>
              <li>Choose brand colors (primary, secondary, accent)</li>
              <li>Colors automatically apply to buttons and accents</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
              Step 4: Accept Payments
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-2">
              The <strong className="text-white">Payments tab</strong> connects your
              Paystack account so customers can pay you directly.
            </p>
            <ul className="space-y-1.5 text-sm text-gray-400 ml-4 list-disc">
              <li>Enter your Paystack Public Key (found in your Paystack dashboard)</li>
              <li>Add a <strong>Pay Button</strong> widget with an amount</li>
              <li>Or set a <strong>Pay Amount</strong> on menu items / pricing tiers</li>
              <li>Money goes straight to <em>your</em> bank account &mdash; we never touch it</li>
            </ul>
            {!hasPaymentKey && (
              <div className="mt-3 px-4 py-3 bg-amber-900/30 border border-amber-700 rounded-xl">
                <p className="text-sm text-amber-300 font-medium">
                  {!isPaid
                    ? "Pay first to unlock the editor, then come back to set up payments."
                    : "You haven't connected Paystack yet. Go to the Payments tab to set it up."}
                </p>
              </div>
            )}
            {hasPaymentKey && (
              <div className="mt-3 px-4 py-3 bg-emerald-900/30 border border-emerald-700 rounded-xl">
                <p className="text-sm text-emerald-300 font-medium">
                  Paystack is connected! Add a Pay Button widget to start accepting payments.
                </p>
              </div>
            )}
          </div>

          {!isPaid && (
            <div className="px-4 py-3 bg-indigo-900/30 border border-indigo-700 rounded-xl">
              <p className="text-sm text-indigo-300 leading-relaxed">
                <strong className="text-indigo-200">Pro tip:</strong> Some features are locked
                until you complete payment. Click &quot;Pay with Paystack&quot; in the Content
                tab to unlock full editing access.
              </p>
            </div>
          )}

          <div className="pt-2 border-t border-gray-700">
            <button
              onClick={onClose}
              className="w-full px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
