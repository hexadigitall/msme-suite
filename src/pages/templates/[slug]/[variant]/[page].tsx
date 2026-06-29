import { useRouter } from "next/router";
import Head from "next/head";
import { categoryBySlug, variantBySlug } from "~/data/templates";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import SidebarArchetype from "~/components/templates/archetypes/Sidebar";
import SplitArchetype from "~/components/templates/archetypes/Split";
import MagazineArchetype from "~/components/templates/archetypes/Magazine";
import { getPageComponent } from "~/components/templates/pages";

const archetypes = {
  classic: ClassicArchetype,
  bold: BoldArchetype,
  sidebar: SidebarArchetype,
  split: SplitArchetype,
  magazine: MagazineArchetype,
} as const;

export default function InnerPage() {
  const router = useRouter();
  const { slug, variant: variantId, page: pageSlug } = router.query as {
    slug: string;
    variant: string;
    page: string;
  };

  const category = categoryBySlug(slug);
  const variant = variantBySlug(slug, variantId);
  const pageDef = category?.pages?.find((p) => p.slug === pageSlug);

  if (!category || !variant || !pageDef) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Page not found</h1>
          <a href={`/templates/${slug}/${variantId}`} className="text-indigo-500 hover:text-indigo-600 text-sm transition-colors">
            Back to template
          </a>
        </div>
      </div>
    );
  }

  const Archetype = archetypes[variant.archetype] || ClassicArchetype;

  const navLinks = category.pages
    .filter((p) => p.slug !== pageSlug)
    .map((p) => ({
      label: p.name,
      href: `/templates/${category.slug}/${variant.id}/${p.slug}`,
    }));

  navLinks.unshift({
    label: "Home",
    href: `/templates/${category.slug}/${variant.id}`,
  });

  const config = {
    nav: {
      links: navLinks,
      cta: { label: "Get Started", href: `/templates/${category.slug}/${variant.id}/setup` },
      search: false,
      cart: category.slug === "ecommerce" || category.slug === "fashion",
    },
    newsletter: {
      title: "Stay in the Loop",
      subtitle: `Get updates and offers from ${variant.name}.`,
      placeholder: "Your email",
    },
    footer: {
      description: `${variant.name} — ${variant.tagline}`,
      groups: [
        { title: "Pages", links: category.pages.map((p) => p.name) },
        { title: "Support", links: ["Contact", "FAQ", "Privacy", "Terms"] },
      ],
      socials: ["Twitter", "Instagram", "Facebook"],
      copyright: `\u00A9 2026 ${variant.name}. All rights reserved.`,
    },
  };

  const PageComponent = getPageComponent(pageSlug);

  return (
    <>
      <Head>
        <title>
          {pageDef.name} — {variant.name} | MSME Suite
        </title>
        <meta name="description" content={pageDef.description} />
        <meta name="robots" content="noindex" />
      </Head>
      <Archetype variant={variant} category={category} config={config}>
        <PageComponent category={category} variant={variant} />
      </Archetype>
    </>
  );
}
