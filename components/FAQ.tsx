"use client";

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Can I plan my wedding in Kosovo if I live abroad?",
    answer:
      "Absolutely. That is what we do. Erevents specializes in helping couples living in Switzerland, Germany, Austria, the UK, the USA, and other countries plan weddings in Kosovo. We handle everything remotely, with virtual consultations and on-ground coordination.",
  },
  {
    question: "How much does your wedding planning service cost?",
    answer:
      "Our pricing depends on the scope of services and the type of wedding you envision. We offer transparent pricing and will provide a detailed quote after our initial consultation. We are competitive with other premium wedding planners while offering unparalleled local expertise.",
  },
  {
    question: "How do I book a consultation?",
    answer:
      "Booking is easy — simply fill out the contact form on our website or reach out directly via WhatsApp or email. We will schedule a free consultation at a time that works for you, typically within 48 hours.",
  },
  {
    question: "How far in advance should we start planning?",
    answer:
      "We recommend starting the planning process at least 12 months before your wedding date. This gives us ample time to secure your preferred venue, vendors, and handle all legal requirements. For peak wedding season (May through September), we suggest starting even earlier.",
  },
  {
    question: "How do you select vendors?",
    answer:
      "Our vendor network is carefully curated based on quality, reliability, and reputation. We have long-standing partnerships with Kosovo&apos;s finest photographers, florists, caterers, musicians, and more. Every vendor is vetted to ensure they meet our standards of excellence.",
  },
  {
    question: "How will we communicate during the planning process?",
    answer:
      "We maintain open, transparent communication through video calls, WhatsApp, email, and project management tools. You will have direct access to your dedicated wedding planner, and we provide regular updates on every aspect of the planning process.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-section bg-white">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">FAQ</span>
          <h2 className="section-title mt-3">
            Answers to Your
            <span className="text-gradient"> Questions</span>
          </h2>
          <p className="section-subtitle mx-auto">
            We understand that planning a wedding from abroad comes with many
            questions. Here are the most common ones.
          </p>
          <div className="divider mx-auto mt-6" />
        </motion.div>

        <motion.div
          className="mt-12 space-y-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              variants={itemVariants}
              className="border border-white/50 rounded-2xl bg-white overflow-hidden shadow-sm transition-all duration-300 hover:shadow-lg"
            >
              <button
                className="flex w-full items-center justify-between px-6 py-5 text-left"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
              >
                <h3 className="font-heading text-base font-semibold pr-4 text-text-primary">
                  {faq.question}
                </h3>
                <ChevronDown
                  size={20}
                  className={`shrink-0 text-accent transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5">
                      <p className="font-body text-sm leading-relaxed text-text-secondary">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}