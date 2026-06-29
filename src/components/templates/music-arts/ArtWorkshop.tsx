import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import SplitArchetype from "~/components/templates/archetypes/Split";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Create Together";
  const headlineFirst = hero?.headlineFirst as string ?? "Make Art,";
  const headlineAccent = hero?.headlineAccent as string ?? "Make Friends";
  const description = hero?.description as string ?? "A welcoming community art studio offering workshops for all skill levels. Come create, learn, and connect.";
  const primaryCta = hero?.primaryCta as string ?? "Browse Workshops";
  const secondaryCta = hero?.secondaryCta as string ?? "Visit Our Shop";
  const features = hero?.features as string[] ?? ["30+ Workshops", "1,200+ Members", "All Ages"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-rose-50 via-white to-amber-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/80 text-rose-600 text-xs font-medium tracking-wide mb-6">{badge}</span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headlineFirst}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-amber-400">{headlineAccent}</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-md leading-relaxed mb-8">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-rose-400 to-amber-400 hover:opacity-90 transition-all shadow-lg shadow-rose-400/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-rose-500 border border-rose-200 hover:border-rose-300 transition-all">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string, i: number) => (
                <span key={i} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-rose-100 via-amber-50 to-rose-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-rose-200 via-amber-100 to-amber-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-rose-700 font-semibold text-sm">Create & Connect</p>
                  <p className="text-rose-500 text-xs mt-1">Art is for everyone</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-rose-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-rose-500">4.9</div>
                  <div className="text-[10px] text-rose-300">★★★★★</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WorkshopCatalog({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.workshopCatalog as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Our Workshop Catalog";
  const subtitle = section?.subtitle as string ?? "Something for every age, skill, and interest";
  const cta = section?.cta as string ?? "Full Schedule →";
  const workshops = section?.workshops as Array<{ name: string; level: string; duration: string; price: string; desc: string }> ?? [
    { name: "Watercolor Basics", level: "Beginner", duration: "2 hours", price: "$35", desc: "Learn fundamental techniques in a relaxed, supportive setting" },
    { name: "Pottery Wheel", level: "All Levels", duration: "2.5 hours", price: "$45", desc: "Throw your own ceramic pieces on the wheel" },
    { name: "Acrylic Painting", level: "Beginner+", duration: "3 hours", price: "$40", desc: "Explore color mixing and expressive brushwork" },
    { name: "Sketch & Sip", level: "Social", duration: "2 hours", price: "$30", desc: "Casual drawing session with refreshments included" },
    { name: "Block Printing", level: "Intermediate", duration: "3 hours", price: "$50", desc: "Design and carve your own stamp patterns" },
    { name: "Kids Art Club", level: "Ages 6-12", duration: "1.5 hours", price: "$25", desc: "Fun weekly art projects for young creators" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-rose-400 font-semibold mb-2 block">Workshops</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-rose-500 hover:text-rose-600 transition-colors">{cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {workshops.map((w: { name: string; level: string; duration: string; price: string; desc: string }, i: number) => (
            <motion.div key={w.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-gradient-to-br from-rose-50 to-amber-50 border border-rose-100 hover:border-rose-200 transition-colors">
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-rose-100 text-rose-600">{w.level}</span>
                <span className="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-amber-100 text-amber-600">{w.duration}</span>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{w.name}</h3>
              <p className="text-sm text-gray-500 mb-4">{w.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-gray-900">{w.price}</span>
                <a href="#" className="text-xs font-medium text-white bg-gradient-to-r from-rose-400 to-amber-400 hover:opacity-90 px-4 py-2 rounded-full transition-all">Book Now</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudentGallery({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.studentGallery as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Artwork by Our Community";
  const subtitle = section?.subtitle as string ?? "Every artist started as a beginner — here is what our members create";
  const studentArt = section?.gallery as Array<{ title: string; artist: string; medium: string }> ?? [
    { title: "Morning Light", artist: "Alice M.", medium: "Watercolor" },
    { title: "Urban Garden", artist: "Carlos R.", medium: "Acrylic" },
    { title: "Dreamscape", artist: "Priya K.", medium: "Mixed Media" },
    { title: "Tranquil", artist: "Sam T.", medium: "Oil Pastel" },
    { title: "Rhythm & Flow", artist: "Jordan W.", medium: "Ink" },
    { title: "Bloom", artist: "Emma L.", medium: "Collage" },
  ];
  return (
    <section className="py-20 bg-gradient-to-b from-white to-rose-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-rose-400 font-semibold mb-2 block">Student Gallery</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {studentArt.map((a: { title: string; artist: string; medium: string }, i: number) => (
            <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${i % 2 === 0 ? "from-rose-100 to-rose-200" : "from-amber-100 to-amber-200"} p-6 flex flex-col justify-end ${i % 3 === 0 ? "aspect-[4/5]" : "aspect-square"}`}>
              <div className="bg-white/80 backdrop-blur rounded-xl p-3">
                <h3 className="text-sm font-semibold text-gray-900">{a.title}</h3>
                <p className="text-xs text-gray-500">{a.artist} — {a.medium}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SupplyShop({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.supplyShop as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Art Supply Shop";
  const subtitle = section?.subtitle as string ?? "Quality materials at community-friendly prices";
  const cta = section?.cta as string ?? "Visit Shop →";
  const shopItems = section?.items as Array<{ name: string; price: string; desc: string }> ?? [
    { name: "Watercolor Set", price: "$24", desc: "12 vibrant colors, professional grade" },
    { name: "Sketchbook Pack", price: "$18", desc: "3-pack of A5 spiral-bound sketchbooks" },
    { name: "Clay Starter Kit", price: "$32", desc: "5 lbs air-dry clay with tool set" },
    { name: "Brush Collection", price: "$28", desc: "10-piece brush set for all techniques" },
    { name: "Canvas Panels", price: "$22", desc: "5-pack of 12x16 primed canvases" },
    { name: "Printmaking Kit", price: "$45", desc: "Carving tools, ink, and brayer included" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-amber-400 font-semibold mb-2 block">Shop</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-amber-500 hover:text-amber-600 transition-colors">{cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {shopItems.map((item: { name: string; price: string; desc: string }, i: number) => (
            <motion.div key={item.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-gradient-to-br from-amber-50 to-rose-50 border border-amber-100">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mb-3">
                <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{item.name}</h3>
              <p className="text-xs text-gray-500 mb-2">{item.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-base font-bold text-gray-900">{item.price}</span>
                <a href="#" className="text-xs font-medium text-amber-500 hover:text-amber-600">Add to Cart →</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommunityEvents({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.communityEvents as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Community Events";
  const subtitle = section?.subtitle as string ?? "Connect with fellow creators at our gatherings";
  const events = section?.events as Array<{ date: string; title: string; location: string; desc: string }> ?? [
    { date: "Jul 10", title: "Community Paint-Out", location: "Riverside Park", desc: "Plein air painting meetup — all supplies provided" },
    { date: "Jul 24", title: "Artist Talk & Demo", location: "Main Studio", desc: "Featured artist discusses their creative process" },
    { date: "Aug 7", title: "Open Studio Night", location: "All Studios", desc: "Free community evening — try any medium" },
    { date: "Aug 21", title: "Member Showcase", location: "Gallery Room", desc: "Exhibition and celebration of member artwork" },
    { date: "Sep 4", title: "Kids Art Fair", location: "Community Hall", desc: "Young artists exhibit and sell their work" },
    { date: "Sep 18", title: "Pumpkin Carving Fest", location: "Courtyard", desc: "Annual fall tradition — fun for all ages" },
  ];
  return (
    <section className="py-20 bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-rose-400 font-semibold mb-2 block">Events</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.map((e: { date: string; title: string; location: string; desc: string }, i: number) => (
            <motion.div key={e.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-rose-100 shadow-sm">
              <span className="inline-flex px-3 py-1 rounded-full text-[11px] font-medium bg-gradient-to-r from-rose-100 to-amber-100 text-rose-700 mb-3">{e.date}</span>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{e.title}</h3>
              <p className="text-xs text-gray-400 mb-1">{e.location}</p>
              <p className="text-xs text-gray-500">{e.desc}</p>
              <a href="#" className="mt-3 inline-block text-xs font-medium text-rose-500 hover:text-rose-600">RSVP →</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ArtWorkshop({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <SplitArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Workshops", href: "#" },
            { label: "Gallery", href: "#" },
            { label: "Shop", href: "#" },
            { label: "Events", href: "#" },
            { label: "Contact", href: "#" },
          ],
          cta: { label: "Join a Workshop", href: "#" },
        },
        newsletter: {
          title: "Stay Inspired",
          subtitle: "Weekly workshop updates, creative tips, and community news delivered to your inbox.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Make art, make friends — everyone is welcome here.",
          groups: [
            { title: "Activities", links: ["Workshops", "Gallery", "Shop", "Events"] },
            { title: "Resources", links: ["FAQs", "Membership", "Gift Cards", "Blog"] },
            { title: "Contact", links: ["(555) 567-8901", "hello@artworkshop.com", "567 Creative Lane", "Tue–Sun 9am–7pm"] },
          ],
          socials: ["Instagram", "Pinterest", "Facebook"],
          copyright: "© 2026 ArtWorkshop. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <WorkshopCatalog category={category.slug} variantId={variant.id} />
      <StudentGallery category={category.slug} variantId={variant.id} />
      <SupplyShop category={category.slug} variantId={variant.id} />
      <CommunityEvents category={category.slug} variantId={variant.id} />
    </SplitArchetype>
  );
}

registerTemplate("music-arts", "art-workshop", ArtWorkshop);
