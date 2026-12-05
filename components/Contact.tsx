"use client";

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  weddingDate: z.string().optional(),
  country: z.string().optional(),
  guests: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success("Your message has been sent successfully! We will be in touch soon.");
      reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-section bg-cream">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/3 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title mt-3">
            Start Your Journey to
            <span className="text-gradient"> The Perfect Wedding</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Fill out the form below and we will reach out within 24 hours.
          </p>
          <div className="divider mx-auto mt-6" />
        </motion.div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="font-heading text-xl font-semibold text-text-primary">
                Contact Information
              </h3>
              <p className="mt-2 font-body text-sm text-text-secondary">
                Reach out to us through any of the following channels.
              </p>
            </motion.div>

            <div className="space-y-6">
              {[
                {
                  icon: MapPin,
                  label: "Address",
                  value: "Pristina, Kosovo",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+383 48 343 722",
                  href: "tel:+38348343722",
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: "oltiahmeti20@gmail.com",
                  href: "mailto:oltiahmeti20@gmail.com",
                },
              ].map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href || `#${item.label.toLowerCase()}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="flex shrink-0 h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="font-body text-xs font-medium uppercase tracking-wider text-text-secondary">
                      {item.label}
                    </p>
                    <p className="font-body text-sm font-medium text-text-primary">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="rounded-2xl border border-white/50 bg-accent/5 p-6">
              <h4 className="font-heading text-base font-semibold text-text-primary mb-2">
                Follow Us
              </h4>
              <p className="font-body text-xs text-text-secondary mb-4">
                Stay inspired by following our journey.
              </p>
              <div className="flex gap-3">
                <a href="#" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent transition-colors duration-300 hover:bg-accent hover:text-white">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent transition-colors duration-300 hover:bg-accent hover:text-white">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" aria-label="TikTok" className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent transition-colors duration-300 hover:bg-accent hover:text-white">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/></svg>
                </a>
              </div>
            </div>
          </div>

          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="rounded-3xl border border-white/50 bg-white/80 p-8 backdrop-blur-sm shadow-lg sm:p-10"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-body text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
                  >
                    Full Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register("name")}
                    className="w-full rounded-xl border border-white/50 bg-cream/50 px-4 py-3 font-body text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="mt-1 font-body text-xs text-red-500">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-body text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
                  >
                    Email <span className="text-accent">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register("email")}
                    className="w-full rounded-xl border border-white/50 bg-cream/50 px-4 py-3 font-body text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 font-body text-xs text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block font-body text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    className="w-full rounded-xl border border-white/50 bg-cream/50 px-4 py-3 font-body text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                    placeholder="+383 44 123 456"
                  />
                </div>

                <div>
                  <label
                    htmlFor="weddingDate"
                    className="block font-body text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
                  >
                    Wedding Date
                  </label>
                  <input
                    id="weddingDate"
                    type="date"
                    {...register("weddingDate")}
                    className="w-full rounded-xl border border-white/50 bg-cream/50 px-4 py-3 font-body text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="country"
                    className="block font-body text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
                  >
                    Country
                  </label>
                  <select
                    id="country"
                    {...register("country")}
                    className="w-full rounded-xl border border-white/50 bg-cream/50 px-4 py-3 font-body text-sm text-text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                  >
                    <option value="">Select country</option>
                    <option value="switzerland">Switzerland</option>
                    <option value="germany">Germany</option>
                    <option value="austria">Austria</option>
                    <option value="uk">United Kingdom</option>
                    <option value="usa">United States</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="guests"
                    className="block font-body text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
                  >
                    Number of Guests
                  </label>
                  <input
                    id="guests"
                    type="text"
                    {...register("guests")}
                    className="w-full rounded-xl border border-white/50 bg-cream/50 px-4 py-3 font-body text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                    placeholder="e.g. 80"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="budget"
                  className="block font-body text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
                >
                  Budget Range
                </label>
                <select id="budget" {...register("budget")} className="w-full rounded-xl border border-white/50 bg-cream/50 px-4 py-3 font-body text-sm text-text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all">
                  <option value="">Select budget</option>
                  <option value="under-10k">Under $10,000</option>
                  <option value="10k-25k">$10,000 - $25,000</option>
                  <option value="25k-50k">$25,000 - $50,000</option>
                  <option value="50k+">$50,000+</option>
                  <option value="not-sure">Not sure yet</option>
                </select>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="message"
                  className="block font-body text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
                >
                  Tell Us About Your Vision <span className="text-accent">*</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  {...register("message")}
                  className="w-full rounded-xl border border-white/50 bg-cream/50 px-4 py-3 font-body text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all resize-none"
                  placeholder="Share your vision, ideas, and any specific requirements..."
                />
                {errors.message && (
                  <p className="mt-1 font-body text-xs text-red-500">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="mt-8 w-full btn-primary flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Sending...
                  </span>
                ) : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}