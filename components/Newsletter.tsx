"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="relative py-section-sm bg-accent">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 h-[300px] w-[300px] rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-[300px] w-[300px] rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-white mb-6">
            <Mail size={24} />
          </div>
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Stay in the Loop
          </h2>
          <p className="mt-3 font-body text-sm text-white/80 max-w-md mx-auto">
            Get wedding inspiration, exclusive tips, and early
            access to our latest events and packages.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8"
          >
            <p className="font-body text-white/90">
              Thank you! We will be in touch soon.
            </p>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 rounded-full px-6 py-3 font-body text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-white/30 bg-white/90 backdrop-blur-sm"
              required
            />
            <button
              type="submit"
              className="rounded-full bg-text-primary px-8 py-3 font-body text-sm font-medium text-accent transition-colors duration-300 hover:bg-white"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}