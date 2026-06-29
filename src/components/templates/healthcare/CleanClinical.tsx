import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Trusted healthcare since 2005";
  const headline = hero?.headline as string ?? "Your Health, Our Priority";
  const description = hero?.description as string ?? "Expert care from board-certified physicians.";
  const primaryCta = hero?.primaryCta as string ?? "Schedule Appointment";
  const secondaryCta = hero?.secondaryCta as string ?? "Meet Our Team";
  const features = hero?.features as string[] ?? ["24/7 Availability", "200+ Specialists", "4.9★ Patient Rating"];
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-white to-cyan-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-100/40 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-cyan-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-500" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {firstPart && <>{firstPart},<br /></>}
              <span className="text-cyan-600">{lastWord}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-cyan-500 hover:bg-cyan-600 transition-all shadow-lg shadow-cyan-500/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-cyan-700 bg-cyan-50 hover:bg-cyan-100 transition-colors">{secondaryCta}</a>
            </div>
            {features.length > 0 && (
              <div className="flex items-center gap-6 mt-10">
                {features.map((t: string) => (
                  <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
                ))}
              </div>
            )}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-100 via-blue-50 to-cyan-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-cyan-200 via-blue-100 to-cyan-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/80 flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <p className="text-cyan-800 font-semibold text-sm">Compassionate Care</p>
                  <p className="text-cyan-600 text-xs mt-1">Board-certified physicians</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-cyan-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-cyan-600">4.9</div>
                  <div className="text-[10px] text-cyan-400">★★★★★</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Doctors({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const doctorsSection = content?.doctors as Record<string, unknown> | undefined;
  const heading = doctorsSection?.heading as string ?? "Meet Our Physicians";
  const subtitle = doctorsSection?.subtitle as string ?? "Expert care from experienced doctors";
  const doctors = doctorsSection?.doctors as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-cyan-500 font-semibold mb-2 block">Our Team</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-cyan-600 hover:text-cyan-700 transition-colors">View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {doctors.map((d, i) => (
            <motion.div key={d.name as string} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-cyan-100 to-blue-50 mb-4 relative overflow-hidden border border-gray-100">
                <div className="absolute inset-0 bg-gradient-to-t from-black/[0.02] to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-white/80 backdrop-blur text-[11px] font-medium text-cyan-700 mb-2">{d.exp as string}</span>
                </div>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{d.name as string}</h3>
              <p className="text-sm text-cyan-600">{d.specialty as string}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const servicesSection = content?.services as Record<string, unknown> | undefined;
  const heading = servicesSection?.heading as string ?? "Medical Services";
  const subtitle = servicesSection?.subtitle as string ?? "Comprehensive care under one roof";
  const services = servicesSection?.services as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-cyan-500 font-semibold mb-2 block">What We Offer</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <motion.div key={s.name as string} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-cyan-100 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{s.name as string}</h3>
              <p className="text-sm text-gray-500">{s.desc as string}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Insurance({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const insurance = content?.insurance as Record<string, unknown> | undefined;
  const heading = insurance?.heading as string ?? "We Accept Most Major Insurance Plans";
  const description = insurance?.description as string ?? "We believe quality healthcare should be accessible.";
  const plans = insurance?.plans as string[] ?? [];
  const cta = insurance?.cta as string ?? "Verify Your Coverage →";
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-cyan-500 font-semibold mb-2 block">Insurance</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 leading-relaxed mb-8">{description}</p>
            {plans.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
                {plans.map((p: string) => (
                  <div key={p} className="px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-100 text-sm font-medium text-gray-700 text-center">{p}</div>
                ))}
              </div>
            )}
            <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-cyan-600 hover:text-cyan-700 transition-colors">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-cyan-50 to-blue-50 border border-gray-100 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 mx-auto rounded-full bg-cyan-100 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <p className="text-gray-700 font-semibold">Coverage Check</p>
                <p className="text-gray-400 text-sm mt-1">Free insurance verification</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PatientForms({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const patientForms = content?.patientForms as Record<string, unknown> | undefined;
  const heading = patientForms?.heading as string ?? "Simplify Your Visit With Digital Forms";
  const description = patientForms?.description as string ?? "Complete your registration and medical history forms online before your appointment.";
  const items = patientForms?.items as string[] ?? [];
  const cta = patientForms?.cta as string ?? "Access Patient Portal";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative order-last lg:order-first">
            <div className="aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-cyan-100 to-blue-50 border border-gray-100 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 mx-auto rounded-full bg-white/80 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-gray-700 font-semibold">Digital Forms</p>
                <p className="text-gray-400 text-sm mt-1">Complete paperwork online</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-cyan-500 font-semibold mb-2 block">Patient Resources</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 leading-relaxed mb-6">{description}</p>
            {items.length > 0 && (
              <ul className="space-y-3 mb-8">
                {items.map((item: string) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-cyan-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            )}
            <a href="#" className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium text-white bg-cyan-500 hover:bg-cyan-600 transition-all shadow-lg shadow-cyan-500/25">{cta}</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function CleanClinical({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Doctors", href: "#" },
            { label: "Services", href: "#" },
            { label: "Insurance", href: "#" },
            { label: "Patients", href: "#" },
          ],
          cta: { label: "Book Now", href: "#" },
        },
        newsletter: {
          title: "Stay Healthy, Stay Informed",
          subtitle: "Get health tips, clinic updates, and wellness resources delivered to your inbox.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Expert healthcare with a human touch. Serving our community since 2005.",
          groups: [
            { title: "Services", links: ["General Medicine", "Cardiology", "Neurology", "Pediatrics"] },
            { title: "Patients", links: ["Patient Portal", "Medical Records", "Insurance", "Forms"] },
            { title: "Contact", links: ["(555) 123-4567", "info@cleanclinical.com", "123 Medical Dr, Suite 100", "Mon–Fri 8am–6pm"] },
          ],
          socials: ["Facebook", "Twitter", "LinkedIn"],
          copyright: "© 2026 CleanClinical. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <Doctors category={category.slug} variantId={variant.id} />
      <ServicesSection category={category.slug} variantId={variant.id} />
      <Insurance category={category.slug} variantId={variant.id} />
      <PatientForms category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("healthcare", "clean-clinical", CleanClinical);
