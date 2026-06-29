import { useRouter } from "next/router";
import Head from "next/head";
import { categoryBySlug, variantBySlug } from "~/data/templates";
import { getTemplateComponent } from "~/components/templates/registry";
import "~/components/templates/loader";
import VariantPreview from "~/components/templates/VariantPreview";

export default function VariantPage() {
  const router = useRouter();
  const { slug, variant: variantId } = router.query as { slug: string; variant: string };

  const category = categoryBySlug(slug);
  const variant = variantBySlug(slug, variantId);

  if (!category || !variant) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Template not found</h1>
          <a href="/templates" className="text-indigo-400 hover:text-indigo-300 transition-colors">
            Browse all templates
          </a>
        </div>
      </div>
    );
  }

  const TemplateComponent = getTemplateComponent(slug, variantId);

  return (
    <>
      <Head>
        <title>{variant.name} — {category.name} Template | MSME Suite</title>
        <meta name="description" content={variant.description} />
      </Head>
      {TemplateComponent ? (
        <TemplateComponent category={category} variant={variant} />
      ) : (
        <VariantPreview category={category} variant={variant} />
      )}
    </>
  );
}
