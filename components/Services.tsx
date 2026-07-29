import { motion } from "framer-motion";
import {
  Camera,
  MapPin,
  Palette,
  GraduationCap,
  Music,
  Utensils,
  Car,
  BedDouble,
  Scale,
  Users,
  Calendar,
  Package,
} from "lucide-react";

const services = [
  {
    name: "Wedding Planning",
    icon: Calendar,
    description:
      "End-to-end wedding coordination from concept to completion, ensuring every moment flows effortlessly.",
  },
  {
    name: "Venue Selection",
    icon: MapPin,
    description:
      "Curated selection of Kosovo&apos;s most exclusive venues for intimate ceremonies and grand celebrations.",
  },
  {
    name: "Luxury Decoration",
    icon: Palette,
    description:
      "Bespoke floral designs, lighting, and styling that transform your venue into a dreamscape.",
  },
  {
    name: "Photography & Videography",
    icon: Camera,
    description:
      "Professional cinematography and photography capturing every precious moment in cinematic detail.",
  },
  {
    name: "Music & Entertainment",
    icon: Music,
    description:
      "Curated playlists, live bands, and DJs to set the perfect atmosphere for your celebration.",
  },
  {
    name: "Catering",
    icon: Utensils,
    description:
      "Gourmet menus crafted by top chefs, featuring local flavors and international cuisine.",
  },
  {
    name: "Transportation",
    icon: Car,
    description:
      "Luxury vehicle arrangements for you and your guests, including airport transfers and shuttles.",
  },
  {
    name: "Accommodation",
    icon: BedDouble,
    description:
      "Handpicked hotel and villa bookings ensuring comfort for you and your entire wedding party.",
  },
  {
    name: "Legal Assistance",
    icon: Scale,
    description:
      "Guidance on marriage regulations and paperwork so you can marry seamlessly in Kosovo.",
  },
  {
    name: "Guest Management",
    icon: Users,
    description:
      "Invitations, RSVP tracking, and concierge services for your guests from arrival to departure.",
  },
  {
    name: "Wedding Day Coordination",
    icon: GraduationCap,
    description:
      "Dedicated day-of coordinator ensuring every vendor, timeline, and detail is perfectly executed.",
  },
  {
    name: "Destination Packages",
    icon: Package,
    description:
      "All-inclusive travel and wedding packages designed for couples traveling from abroad.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function Services() {
  return (
    <section id="services" className="relative py-section bg-cream">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">What We Offer</span>
          <h2 className="section-title mt-3">
            Your Dream Wedding, Our
            <span className="text-gradient"> Craftsmanship</span>
          </h2>
          <p className="section-subtitle mx-auto">
            From the moment you say &ldquo;yes&rdquo; to the last dance,
            we design every element with precision and passion.
          </p>
          <div className="divider mx-auto mt-6" />
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service) => (
            <motion.div
              key={service.name}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group relative flex flex-col rounded-2xl border border-white/50 bg-white/80 p-8 backdrop-blur-sm transition-all duration-500 hover:bg-white hover:shadow-lg hover:shadow-accent/5"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                <service.icon size={24} />
              </div>
              <h3 className="font-heading text-lg font-semibold tracking-tight text-text-primary">
                {service.name}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-text-secondary">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}