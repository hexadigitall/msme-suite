import Script from "next/script";
import { useRouter } from "next/router";
import Head from "next/head";
import { useEffect, useState, useCallback, useRef } from "react";
import { categoryBySlug, variantBySlug, type TemplateVariant } from "~/data/templates";
import { getTemplateComponent } from "~/components/templates/registry";
import { getContent, setContent, getAllContentDefaults } from "~/data/content";
import "~/components/templates/loader";
import VariantPreview from "~/components/templates/VariantPreview";
import ContentEditor from "~/components/templates/editor/ContentEditor";
import { WidgetListManager } from "~/components/templates/editor/WidgetListManager";
import { WidgetPageRenderer } from "~/components/templates/widgets/WidgetPageRenderer";
import type { PageWidget } from "~/data/widgets/types";
import { getDefaultWidgetData } from "~/data/widgets/registry";
import { BrandEditor } from "~/components/templates/editor/BrandEditor";
import { defaultBrandSettings, type BrandSettings } from "~/data/branding/types";
import { MerchantPaystackEditor } from "~/components/templates/editor/MerchantPaystackEditor";
import { defaultPaymentSettings, type MerchantPaymentSettings, PAYMENT_STORAGE_KEY_PREFIX } from "~/data/payment/types";
import { PaymentProvider } from "~/data/payment/context";
import { SetupGuide } from "~/components/templates/editor/SetupGuide";

interface Customization {
  businessName?: string;
  tagline?: string;
  color?: string;
  email?: string;
}

const PAYMENT_AMOUNT = 50; // 50 NGN

export default function SetupPage() {
  const router = useRouter();
  const { slug, variant: variantId } = router.query as { slug: string; variant: string };
  const [customization, setCustomization] = useState<Customization | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [content, setLocalContent] = useState<Record<string, Record<string, unknown>> | null>(null);
  const [renderKey, setRenderKey] = useState(0);
  const [isPaid, setIsPaid] = useState(false);
  const [paying, setPaying] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const paystackReady = useRef(false);
  const [editorTab, setEditorTab] = useState<"content" | "widgets" | "branding" | "payments">("content");
  const [widgets, setWidgets] = useState<PageWidget[]>([]);
  const [brandSettings, setBrandSettings] = useState<BrandSettings>(defaultBrandSettings());
  const [paymentSettings, setPaymentSettings] = useState<MerchantPaymentSettings>(defaultPaymentSettings());
  const [showGuide, setShowGuide] = useState(false);

  const loadContent = useCallback(() => {
    if (!slug || !variantId) return;
    const saved = localStorage.getItem(`content-${slug}-${variantId}`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Record<string, Record<string, unknown>>;
        setLocalContent(parsed);
        setContent(slug, variantId, parsed);
        return;
      } catch {
        /* ignore */
      }
    }
    const defaults = getAllContentDefaults(slug, variantId);
    if (defaults) {
      setLocalContent(defaults as unknown as Record<string, Record<string, unknown>>);
      setContent(slug, variantId, defaults as unknown as Record<string, Record<string, unknown>>);
    }
  }, [slug, variantId]);

  const loadWidgets = useCallback(() => {
    if (!slug || !variantId) return;
    const saved = localStorage.getItem(`widgets-${slug}-${variantId}`);
    if (saved) {
      try {
        setWidgets(JSON.parse(saved) as PageWidget[]);
        return;
      } catch {
        /* ignore */
      }
    }
  }, [slug, variantId]);

  const saveWidgets = useCallback(
    (next: PageWidget[]) => {
      setWidgets(next);
      localStorage.setItem(`widgets-${slug}-${variantId}`, JSON.stringify(next));
    },
    [slug, variantId]
  );

  const loadBrandSettings = useCallback(() => {
    if (!slug || !variantId) return;
    const saved = localStorage.getItem(`branding-${slug}-${variantId}`);
    if (saved) {
      try {
        setBrandSettings(JSON.parse(saved) as BrandSettings);
      } catch {
        /* ignore */
      }
    }
  }, [slug, variantId]);

  const loadPaymentSettings = useCallback(() => {
    if (!slug || !variantId) return;
    const saved = localStorage.getItem(`${PAYMENT_STORAGE_KEY_PREFIX}${slug}-${variantId}`);
    if (saved) {
      try {
        setPaymentSettings(JSON.parse(saved) as MerchantPaymentSettings);
      } catch {
        /* ignore */
      }
    }
  }, [slug, variantId]);

  const handlePaymentChange = useCallback(
    (settings: MerchantPaymentSettings) => {
      setPaymentSettings(settings);
      localStorage.setItem(`${PAYMENT_STORAGE_KEY_PREFIX}${slug}-${variantId}`, JSON.stringify(settings));
    },
    [slug, variantId]
  );

  const handleBrandChange = useCallback(
    (settings: BrandSettings) => {
      setBrandSettings(settings);
      localStorage.setItem(`branding-${slug}-${variantId}`, JSON.stringify(settings));
    },
    [slug, variantId]
  );

  useEffect(() => {
    if (slug && variantId) {
      try {
        const raw = localStorage.getItem(`template-${slug}-${variantId}`);
        if (raw) setCustomization(JSON.parse(raw));
        const paid = localStorage.getItem(`template-paid-${slug}-${variantId}`);
        if (paid) setIsPaid(true);
      } catch {
        /* ignore */
      }
      loadContent();
      loadWidgets();
        loadBrandSettings();
      loadPaymentSettings();
      setLoaded(true);
    }
  }, [slug, variantId, loadContent, loadWidgets, loadBrandSettings]);

  const category = categoryBySlug(slug);
  const variant = variantBySlug(slug, variantId);

  if (!category || !variant) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Template not found
          </h1>
          <a
            href="/templates"
            className="text-indigo-500 hover:text-indigo-600 transition-colors text-sm"
          >
            Browse all templates
          </a>
        </div>
      </div>
    );
  }

  if (!loaded) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-4">
        <div className="w-8 h-8 rounded-full border-2 border-gray-200 border-t-gray-900 animate-spin" />
        <p className="text-sm text-gray-500">Loading your customization...</p>
      </div>
    );
  }

  const activeColor = brandSettings.primaryColor || customization?.color || variant.color;

  const customizedVariant: TemplateVariant = customization
    ? {
        ...variant,
        name: customization.businessName || variant.name,
        tagline: customization.tagline || variant.tagline,
        color: activeColor,
      }
    : { ...variant, color: activeColor };

  const TemplateComponent = getTemplateComponent(slug, variantId);

  const handleContentChange = (sectionKey: string, fieldKey: string, value: unknown) => {
    if (!content) return;
    const updated = { ...content };
    const section = { ...updated[sectionKey] } as Record<string, unknown>;
    section[fieldKey] = value;
    updated[sectionKey] = section as Record<string, unknown>;
    setLocalContent(updated);
    setContent(slug, variantId, updated);
    localStorage.setItem(`content-${slug}-${variantId}`, JSON.stringify(updated));
  };

  const handleArrayChange = (
    sectionKey: string,
    fieldKey: string,
    index: number,
    item: Record<string, unknown>,
  ) => {
    if (!content) return;
    const updated = { ...content };
    const section = { ...updated[sectionKey] } as Record<string, unknown>;
    const arr = [...(section[fieldKey] as unknown[])];

    const isPrimitive = "" in item;
    if (isPrimitive) {
      arr[index] = item[""];
    } else {
      arr[index] = { ...(arr[index] as Record<string, unknown>), ...item };
    }
    section[fieldKey] = arr;
    updated[sectionKey] = section as Record<string, unknown>;
    setLocalContent(updated);
    setContent(slug, variantId, updated);
    localStorage.setItem(`content-${slug}-${variantId}`, JSON.stringify(updated));
    setRenderKey((k) => k + 1);
  };

  const handleArrayAdd = (
    sectionKey: string,
    fieldKey: string,
    template: Record<string, unknown>,
  ) => {
    if (!content) return;
    const updated = { ...content };
    const section = { ...updated[sectionKey] } as Record<string, unknown>;
    const arr = [...(section[fieldKey] as unknown[])];
    arr.push(template);
    section[fieldKey] = arr;
    updated[sectionKey] = section as Record<string, unknown>;
    setLocalContent(updated);
    setContent(slug, variantId, updated);
    localStorage.setItem(`content-${slug}-${variantId}`, JSON.stringify(updated));
    setRenderKey((k) => k + 1);
  };

  const handleArrayRemove = (sectionKey: string, fieldKey: string, index: number) => {
    if (!content) return;
    const updated = { ...content };
    const section = { ...updated[sectionKey] } as Record<string, unknown>;
    const arr = [...(section[fieldKey] as unknown[])];
    arr.splice(index, 1);
    section[fieldKey] = arr;
    updated[sectionKey] = section as Record<string, unknown>;
    setLocalContent(updated);
    setContent(slug, variantId, updated);
    localStorage.setItem(`content-${slug}-${variantId}`, JSON.stringify(updated));
    setRenderKey((k) => k + 1);
  };

  const handlePay = async () => {
    const email = customization?.email ?? "";
    if (!email) {
      setPaymentError("No email found. Please customize your template first.");
      return;
    }

    setPaying(true);
    setPaymentError(null);

    try {
      const res = await fetch("/api/paystack/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          amount: PAYMENT_AMOUNT,
          metadata: { template: `${slug}/${variantId}` },
        }),
      });

      const data = await res.json();

      if (!data.status) {
        setPaymentError(data.message ?? "Payment initialization failed");
        setPaying(false);
        return;
      }

      if (paystackReady.current && typeof window !== "undefined") {
        const PaystackPop = (window as unknown as Record<string, unknown>).PaystackPop as {
          setup: (config: {
            access_code: string;
            onSuccess: () => void;
            onCancel: () => void;
          }) => { openIframe: () => void };
        };
        PaystackPop.setup({
          access_code: data.data.access_code,
          onSuccess: () => {
            setIsPaid(true);
            localStorage.setItem(`template-paid-${slug}-${variantId}`, "true");
            setPaying(false);
          },
          onCancel: () => {
            setPaymentError("Payment cancelled");
            setPaying(false);
          },
        }).openIframe();
      } else {
        window.location.href = data.data.authorization_url;
      }
    } catch {
      setPaymentError("Payment failed. Please try again.");
      setPaying(false);
    }
  };

  return (
    <>
      <Head>
        <title>
          {customizedVariant.name} \u2014 {category.name} | MSME Suite
        </title>
        <meta name="description" content={variant.description} />
        <meta name="robots" content="noindex" />
      </Head>
      <Script
        src="https://js.paystack.co/v1/inline.js"
        strategy="afterInteractive"
        onLoad={() => { paystackReady.current = true; }}
      />
      <div className="relative">
        <div className="sticky top-0 z-40 flex items-center justify-between px-6 h-12 bg-white/80 backdrop-blur border-b border-gray-100">
          <span className="text-xs text-gray-500">
            {category.icon} {customizedVariant.name}
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowGuide(true)}
              className="text-xs text-indigo-600 hover:text-indigo-800 transition-colors font-medium"
            >
              Help
            </button>
            {brandSettings.primaryColor && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-purple-700 bg-purple-50 border border-purple-200">
                Branded
              </span>
            )}
            {isPaid && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-indigo-700 bg-indigo-50 border border-indigo-200">
                Full Access
              </span>
            )}
            <button
              onClick={() => router.push(`/templates/${slug}/${variantId}`)}
              className="text-xs text-gray-500 hover:text-gray-900 transition-colors"
            >
              Back to template
            </button>
          </div>
        </div>
        <div
          className="pt-0"
          style={{
            "--color-primary": activeColor,
            "--color-secondary": brandSettings.secondaryColor || activeColor,
            "--color-accent": brandSettings.accentColor || activeColor,
          } as React.CSSProperties}
        >
          <PaymentProvider value={{ merchantPublicKey: paymentSettings.paystackPublicKey }}>
            {TemplateComponent ? (
              <TemplateComponent key={renderKey} category={category} variant={customizedVariant} />
            ) : (
              <VariantPreview category={category} variant={variant} />
            )}
          </PaymentProvider>
          {widgets.length > 0 && (
            <div className="border-t border-gray-200 mt-8">
              <div className="max-w-7xl mx-auto px-4 py-4">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                  Extra Content
                </h3>
              </div>
              <PaymentProvider value={{ merchantPublicKey: paymentSettings.paystackPublicKey }}>
                <WidgetPageRenderer widgets={widgets} />
              </PaymentProvider>
            </div>
          )}
        </div>
        {content && (
          <div className="fixed right-0 top-12 bottom-0 z-50 w-96 bg-gray-900 border-l border-gray-700 overflow-y-auto shadow-2xl">
            <div className="flex border-b border-gray-700">
              <button
                onClick={() => setEditorTab("content")}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                  editorTab === "content"
                    ? "text-indigo-400 border-b-2 border-indigo-400"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                Content
              </button>
              <button
                onClick={() => setEditorTab("widgets")}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                  editorTab === "widgets"
                    ? "text-indigo-400 border-b-2 border-indigo-400"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                Widgets
              </button>
              <button
                onClick={() => setEditorTab("branding")}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                  editorTab === "branding"
                    ? "text-indigo-400 border-b-2 border-indigo-400"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                Branding
              </button>
              <button
                onClick={() => setEditorTab("payments")}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                  editorTab === "payments"
                    ? "text-indigo-400 border-b-2 border-indigo-400"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                Payments
              </button>
            </div>
            <div className="p-4">
              {editorTab === "content" ? (
                <ContentEditor
                  content={content}
                  onChange={handleContentChange}
                  onArrayChange={handleArrayChange}
                  onArrayAdd={handleArrayAdd}
                  onArrayRemove={handleArrayRemove}
                  isPaid={isPaid}
                  onPay={handlePay}
                />
              ) : editorTab === "widgets" ? (
                <WidgetListManager
                  widgets={widgets}
                  onChange={saveWidgets}
                  isPaid={isPaid}
                  onPay={handlePay}
                />
              ) : editorTab === "payments" ? (
                <MerchantPaystackEditor
                  settings={paymentSettings}
                  onChange={handlePaymentChange}
                />
              ) : (
                <BrandEditor
                  settings={brandSettings}
                  onChange={handleBrandChange}
                  variantColor={variant.color}
                />
              )}
            </div>
          </div>
        )}
        {paymentError && (
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[80] px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 shadow-lg">
            {paymentError}
            <button
              onClick={() => setPaymentError(null)}
              className="ml-3 text-red-500 hover:text-red-700"
            >
              Dismiss
            </button>
          </div>
        )}
        {showGuide && (
          <SetupGuide
            onClose={() => setShowGuide(false)}
            isPaid={isPaid}
            hasPaymentKey={!!paymentSettings.paystackPublicKey}
          />
        )}
        {paying && (
          <div className="fixed inset-0 bg-black/20 z-[80] flex items-center justify-center">
            <div className="bg-white rounded-2xl p-8 shadow-2xl text-center">
              <div className="w-8 h-8 rounded-full border-2 border-gray-200 border-t-indigo-500 animate-spin mx-auto mb-4" />
              <p className="text-sm text-gray-700">Processing payment...</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
