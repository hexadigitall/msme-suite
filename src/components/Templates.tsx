import Reveal from "./Reveal";
import TemplateCard from "./TemplateCard";

const templates = [
  {
    title: "Fashion & Apparel",
    description: "Showcase your collection with a stunning, image-first layout that puts your products front and center.",
    image: "",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    title: "E-commerce Store",
    description: "A complete online store with cart, checkout, and inventory management built right in.",
    image: "",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    title: "Digital Products",
    description: "Sell courses, downloads, and memberships with a platform optimized for digital content.",
    image: "",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    title: "Restaurant & Cafe",
    description: "Online menus, table reservations, and delivery integration for food businesses.",
    image: "",
    gradient: "from-rose-500 to-pink-600",
  },
  {
    title: "Portfolio & Creative",
    description: "A beautiful canvas for photographers, designers, and artists to display their work.",
    image: "",
    gradient: "from-sky-500 to-indigo-600",
  },
  {
    title: "Healthcare & Wellness",
    description: "Appointment booking, service listings, and patient management for health professionals.",
    image: "",
    gradient: "from-cyan-500 to-blue-600",
  },
];

export default function Templates() {
  return (
    <section id="templates" className="relative py-32">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-white/30 mb-4">
              Templates
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Built for{" "}
              <span className="text-gradient">every industry</span>
            </h2>
            <p className="text-lg text-white/40 max-w-2xl mx-auto">
              Choose from professionally designed templates, then customize every detail to match your brand vision.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template, i) => (
            <TemplateCard key={template.title} {...template} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
