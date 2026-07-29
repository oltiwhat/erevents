import { motion } from "framer-motion";
import {
  MapPin,
  Globe,
  MessageCircle,
  Handshake,
  UserCheck,
  Sparkles,
} from "lucide-react";

const reasons = [
  {
    icon: MapPin,
    title: "Local Expertise in Kosovo",
    description:
      "Deep knowledge of venues, vendors, and traditions across Kosovo ensures your wedding is uniquely yours.",
  },
  {
    icon: Globe,
    title: "Designed for Couples Abroad",
    description:
      "Remote planning tools, virtual consultations, and seamless communication across time zones.",
  },
  {
    icon: MessageCircle,
    title: "Transparent Communication",
    description:
      "Regular updates, clear timelines, and honest pricing — no surprises, ever.",
  },
  {
    icon: Handshake,
    title: "Trusted Vendor Network",
    description:
      "Exclusive partnerships with Kosovo&apos;s finest photographers, florists, caterers, and more.",
  },
  {
    icon: UserCheck,
    title: "Personalized Planning",
    description:
      "Every wedding is a story. We listen, understand, and craft a plan that reflects yours.",
  },
  {
    icon: Sparkles,
    title: "Stress-Free Experience",
    description:
      "Sit back and relax while we handle every detail, from visas to vows.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function WhyChooseUs() {
  return (
    <section className="relative py-section overflow-hidden bg-white">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label">Why Erevents</span>
            <h2 className="section-title mt-3">
              The Difference Is
              <span className="text-gradient"> in Every Detail</span>
            </h2>
            <p className="section-subtitle mt-4">
              We understand the unique challenges of planning a wedding from
              abroad. Our approach combines local expertise with international
              standards of luxury and professionalism.
            </p>
            <div className="divider mt-6" />
          </motion.div>

          <motion.div
            className="grid grid-cols-1 gap-8 sm:grid-cols-2"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {reasons.map((reason) => (
              <motion.div
                key={reason.title}
                variants={itemVariants}
                className="flex gap-4 rounded-2xl p-6 transition-all duration-300 hover:bg-accent/5"
              >
                <div className="flex shrink-0 h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <reason.icon size={22} />
                </div>
                <div>
                  <h4 className="font-heading text-base font-semibold tracking-tight text-text-primary">
                    {reason.title}
                  </h4>
                  <p className="mt-2 font-body text-sm leading-relaxed text-text-secondary">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}