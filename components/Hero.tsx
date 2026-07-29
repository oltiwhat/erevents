import { motion } from "framer-motion";
import Image from "next/image";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 1.2,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.5 } },
};

const contentVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.5, ease: "easeOut" },
  },
};

const ctaVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.8, ease: "easeOut" },
  },
};

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Elegant wedding with golden tones"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-accent/30 via-black/40 to-black/60"
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
      />

      <motion.div
        className="relative z-10 mx-auto max-w-5xl px-6 text-center"
        variants={contentVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm mb-8">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
          <span className="font-body text-xs font-medium tracking-wider text-white/90 uppercase">
            Premium Wedding Planning
          </span>
        </div>

        <h1 className="font-heading text-4xl font-light leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          We Plan Your Dream
          <span className="block text-gradient">Wedding in Kosovo</span>
          <span className="block text-lg font-extralight tracking-wide text-white/80">
            While You&apos;re Abroad
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl font-body text-base leading-relaxed text-white/80 sm:text-lg">
          From the first idea to the final dance, Erevents manages every
          detail so you can enjoy your special day without stress.
        </p>

        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          variants={ctaVariants}
        >
          <a href="#contact" className="btn-primary text-base">
            Book Consultation
          </a>
          <a href="#portfolio" className="btn-secondary text-base">
            View Portfolio
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-body text-xs tracking-wider text-white/60 uppercase">
            Scroll
          </span>
          <div className="h-6 w-px bg-white/30">
            <motion.div
              className="h-2 w-px bg-accent"
              animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut",
              }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}