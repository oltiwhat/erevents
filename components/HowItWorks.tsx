import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Book Consultation",
    description:
      "Share your vision, preferences, and timeline. We listen carefully and ask the right questions.",
  },
  {
    number: "02",
    title: "Planning Meeting",
    description:
      "We walk through ideas, styles, and budgets together, building a clear roadmap for your wedding.",
  },
  {
    number: "03",
    title: "Vendor Selection",
    description:
      "We present curated options from our trusted network of Kosovo&apos;s best vendors for every category.",
  },
  {
    number: "04",
    title: "Wedding Preparation",
    description:
      "We handle appointments, logistics, and coordination so you can focus on what matters most.",
  },
  {
    number: "05",
    title: "Dream Wedding",
    description:
      "On the big day, our coordinator is on the ground ensuring everything unfolds perfectly.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const stepVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const connectorVariants = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-section bg-cream">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">How It Works</span>
          <h2 className="section-title mt-3">
            Your Journey to the Perfect
            <span className="text-gradient"> Wedding Day</span>
          </h2>
          <p className="section-subtitle mx-auto">
            A simple, transparent process designed to make wedding planning
            from abroad feel effortless.
          </p>
          <div className="divider mx-auto mt-6" />
        </motion.div>

        <div className="mt-20">
          <motion.div
            className="relative"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <div className="absolute left-8 top-0 bottom-0 w-px bg-accent/20" />

            <div className="space-y-12">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  variants={stepVariants}
                  className="relative flex gap-8"
                >
                  <div className="flex shrink-0 flex-col items-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white font-heading text-lg font-bold">
                      {step.number}
                    </div>
                    {index < steps.length - 1 && (
                      <motion.div
                        className="mt-4 h-full w-px bg-accent/20"
                        variants={connectorVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + index * 0.2 }}
                      />
                    )}
                  </div>

                  <div className="pb-12">
                    <h3 className="font-heading text-xl font-semibold tracking-tight text-text-primary">
                      {step.title}
                    </h3>
                    <p className="mt-3 font-body text-base leading-relaxed text-text-secondary max-w-lg">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}