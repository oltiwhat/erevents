import { motion } from "framer-motion";
import Image from "next/image";

export function About() {
  return (
    <section id="about" className="relative py-section bg-cream">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-0 h-[400px] w-[400px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1522673607200-164d136d8e6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=75"
                alt="Erevents team at work"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-2xl bg-accent/20 -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="section-label">Our Story</span>
            <h2 className="section-title mt-3">
              Born from
              <span className="text-gradient"> Passion &amp; Purpose</span>
            </h2>
            <p className="section-subtitle mt-4">
              Erevents was founded by a team of Kosovo-based wedding
              professionals who understood the unique journey of couples
              living abroad. Having seen friends and family navigate the
              complexities of planning a destination wedding remotely,
              we set out to make the process beautiful, transparent, and
              entirely stress-free.
            </p>
            <p className="section-subtitle mt-4">
              Today, we are proudly the go-to wedding planning company for
              the Albanian diaspora, serving couples across Switzerland,
              Germany, Austria, the UK, the USA, and beyond.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { number: "150+", label: "Weddings Planned" },
                { number: "98%", label: "Client Satisfaction" },
                { number: "50+", label: "Trusted Vendors" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-heading text-3xl font-bold text-accent">
                    {stat.number}
                  </p>
                  <p className="mt-1 font-body text-xs text-text-secondary">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}