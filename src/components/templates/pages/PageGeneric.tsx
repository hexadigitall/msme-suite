import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";

const ease = [0.25, 0.1, 0.25, 1] as const;

const pageContent: Record<string, { sections: ContentSection[] }> = {
  shop: {
    sections: [
      { heading: "Featured Categories", items: [
        { title: "New Arrivals", desc: "Fresh products just added to our catalog." },
        { title: "Best Sellers", desc: "Customer favorites you will love." },
        { title: "On Sale", desc: "Limited-time offers at great prices." },
        { title: "Coming Soon", desc: "Preview upcoming product launches." },
      ]},
    ],
  },
  product: {
    sections: [
      { heading: "Product Details", items: [
        { title: "Specifications", desc: "Detailed specs, dimensions, and materials." },
        { title: "Features", desc: "Key features that set this product apart." },
        { title: "Reviews", desc: "What our customers are saying." },
        { title: "Shipping Info", desc: "Delivery estimates and return policy." },
      ]},
    ],
  },
  cart: {
    sections: [
      { heading: "Your Cart", items: [
        { title: "Review Items", desc: "Check quantities and remove items." },
        { title: "Apply Coupon", desc: "Enter a discount code if you have one." },
        { title: "Estimated Total", desc: "Subtotal, tax, and shipping calculated." },
        { title: "Proceed to Checkout", desc: "Secure checkout with multiple payment options." },
      ]},
    ],
  },
  menu: {
    sections: [
      { heading: "Our Menu", items: [
        { title: "Appetizers", desc: "Start your meal with our chef's selections." },
        { title: "Main Courses", desc: "Hearty entrees crafted with fresh ingredients." },
        { title: "Desserts", desc: "Sweet endings to complete your experience." },
        { title: "Beverages", desc: "Craft drinks, wines, and non-alcoholic options." },
      ]},
    ],
  },
  reservations: {
    sections: [
      { heading: "Book a Table", items: [
        { title: "Select Date & Time", desc: "Choose your preferred dining time." },
        { title: "Party Size", desc: "Let us know how many guests." },
        { title: "Special Requests", desc: "Allergies, celebrations, or seating preferences." },
        { title: "Confirmation", desc: "Receive instant confirmation via email." },
      ]},
    ],
  },
  pricing: {
    sections: [
      { heading: "Plans & Pricing", items: [
        { title: "Starter", desc: "Perfect for getting started. All the essentials." },
        { title: "Professional", desc: "For growing teams and serious creators." },
        { title: "Enterprise", desc: "Custom solutions for large organizations." },
        { title: "Compare Plans", desc: "Detailed feature comparison to find your fit." },
      ]},
    ],
  },
  booking: {
    sections: [
      { heading: "Book an Appointment", items: [
        { title: "Select Service", desc: "Choose from our full menu of offerings." },
        { title: "Pick a Time", desc: "View available slots and book instantly." },
        { title: "Your Details", desc: "Quick form to confirm your appointment." },
        { title: "Manage Booking", desc: "Reschedule or cancel with one click." },
      ]},
    ],
  },
  programs: {
    sections: [
      { heading: "Our Programs", items: [
        { title: "Foundations", desc: "Core curriculum for beginners." },
        { title: "Intermediate", desc: "Build on your skills with advanced concepts." },
        { title: "Advanced", desc: "Master-level training for experienced learners." },
        { title: "Specialized Tracks", desc: "Focus on specific areas of interest." },
      ]},
    ],
  },
  courses: {
    sections: [
      { heading: "Available Courses", items: [
        { title: "Beginner Level", desc: "Start your learning journey here." },
        { title: "Intermediate Level", desc: "Deepen your understanding." },
        { title: "Advanced Level", desc: "Expert knowledge and practical skills." },
        { title: "Workshops", desc: "Short, intensive sessions on specific topics." },
      ]},
    ],
  },
  classes: {
    sections: [
      { heading: "Class Schedule", items: [
        { title: "Group Classes", desc: "Learn together in a supportive environment." },
        { title: "Private Lessons", desc: "One-on-one instruction tailored to you." },
        { title: "Workshops", desc: "Intensive sessions on specific techniques." },
        { title: "Online Options", desc: "Learn from anywhere with virtual classes." },
      ]},
    ],
  },
  faculty: {
    sections: [
      { heading: "Our Faculty", items: [
        { title: "Instructors", desc: "Experienced educators dedicated to your growth." },
        { title: "Guest Artists", desc: "Industry professionals sharing real-world expertise." },
        { title: "Staff", desc: "Support team ensuring a great experience." },
        { title: "Office Hours", desc: "Schedule one-on-one time with faculty." },
      ]},
    ],
  },
  admissions: {
    sections: [
      { heading: "Admissions", items: [
        { title: "Requirements", desc: "Prerequisites and application checklist." },
        { title: "Deadlines", desc: "Important dates for the application cycle." },
        { title: "Financial Aid", desc: "Scholarships, grants, and payment plans." },
        { title: "Apply Now", desc: "Start your application process today." },
      ]},
    ],
  },
  research: {
    sections: [
      { heading: "Research & Innovation", items: [
        { title: "Current Projects", desc: "Ongoing research across multiple disciplines." },
        { title: "Publications", desc: "Papers, articles, and conference presentations." },
        { title: "Facilities", desc: "State-of-the-art labs and research centers." },
        { title: "Collaborate", desc: "Partnership opportunities with our researchers." },
      ]},
    ],
  },
  academics: {
    sections: [
      { heading: "Academic Programs", items: [
        { title: "Undergraduate", desc: "Bachelor's degrees across diverse fields." },
        { title: "Graduate", desc: "Master's and doctoral programs." },
        { title: "Certificates", desc: "Professional and continuing education." },
        { title: "Academic Calendar", desc: "Key dates, terms, and deadlines." },
      ]},
    ],
  },
  campus: {
    sections: [
      { heading: "Campus Life", items: [
        { title: "Housing", desc: "Residential options and amenities." },
        { title: "Athletics", desc: "Sports teams, facilities, and events." },
        { title: "Student Organizations", desc: "Clubs, groups, and activities." },
        { title: "Dining", desc: "Meal plans and campus dining options." },
      ]},
    ],
  },
  providers: {
    sections: [
      { heading: "Our Providers", items: [
        { title: "Physicians", desc: "Board-certified doctors across specialties." },
        { title: "Specialists", desc: "Expert care for specific health needs." },
        { title: "Nurses & Staff", desc: "Compassionate professionals at your service." },
        { title: "New Patients", desc: "Information for your first visit." },
      ]},
    ],
  },
  insurance: {
    sections: [
      { heading: "Insurance & Billing", items: [
        { title: "Accepted Plans", desc: "Major insurance providers we work with." },
        { title: "Coverage Check", desc: "Verify your benefits before your visit." },
        { title: "Self-Pay Options", desc: "Affordable rates for uninsured patients." },
        { title: "Financial Assistance", desc: "Programs to help with medical expenses." },
      ]},
    ],
  },
  careers: {
    sections: [
      { heading: "Join Our Team", items: [
        { title: "Open Positions", desc: "Current job openings across departments." },
        { title: "Culture", desc: "What it is like to work with us." },
        { title: "Benefits", desc: "Compensation, perks, and growth opportunities." },
        { title: "Apply", desc: "Submit your application and resume." },
      ]},
    ],
  },
  resources: {
    sections: [
      { heading: "Resources", items: [
        { title: "Guides", desc: "Helpful guides and how-to articles." },
        { title: "Tools", desc: "Downloadable tools and templates." },
        { title: "Support Groups", desc: "Connect with others on similar journeys." },
        { title: "FAQ", desc: "Quick answers to common questions." },
      ]},
    ],
  },
  projects: {
    sections: [
      { heading: "Our Projects", items: [
        { title: "Featured Work", desc: "Selected projects showcasing our expertise." },
        { title: "Case Studies", desc: "Deep dives into our most impactful work." },
        { title: "Process", desc: "How we approach each project." },
        { title: "Testimonials", desc: "What our clients say about working with us." },
      ]},
    ],
  },
  lookbook: {
    sections: [
      { heading: "Lookbook", items: [
        { title: "Seasonal Collections", desc: "Curated looks for every season." },
        { title: "Style Guides", desc: "Tips for mixing, matching, and layering." },
        { title: "Behind the Scenes", desc: "Editorial shoots and creative process." },
        { title: "Trend Reports", desc: "What is trending now and next." },
      ]},
    ],
  },
  catalog: {
    sections: [
      { heading: "Product Catalog", items: [
        { title: "By Category", desc: "Browse products organized by type." },
        { title: "Bulk Pricing", desc: "Volume discounts and wholesale rates." },
        { title: "New Items", desc: "Recently added to our catalog." },
        { title: "Request Quote", desc: "Get a custom quote for bulk orders." },
      ]},
    ],
  },
};

interface ContentSection {
  heading: string;
  items: { title: string; desc: string }[];
}

export default function PageGeneric({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  const c = variant.color;
  const pageSlug = typeof window !== "undefined" ? window.location.pathname.split("/").pop() || "" : "";
  const content: { sections: ContentSection[] } | undefined = pageContent[pageSlug];

  const pageName = category.pages?.find((p) => p.slug === pageSlug)?.name || "Page";

  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${c}11, white, ${c}08)` }} />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="max-w-3xl">
            <span className="text-xs font-semibold tracking-[0.15em] uppercase" style={{ color: c }}>{variant.name}</span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mt-4 mb-6">{pageName}</h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              {category.pages?.find((p) => p.slug === pageSlug)?.description || `Explore our ${pageName.toLowerCase()} page.`}
            </p>
          </motion.div>
        </div>
      </section>

      {content?.sections.map((section, si) => (
        <section key={section.heading} className={`py-20 ${si % 2 === 1 ? "bg-gray-50" : ""}`}>
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">{section.heading}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {section.items.map((item) => (
                  <div key={item.title} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="font-semibold text-gray-900 mb-2 text-sm">{item.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {!content && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-gray-400">Content for this page is being prepared.</p>
          </div>
        </section>
      )}
    </>
  );
}
