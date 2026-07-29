"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Alina K.",
    location: "Zrich, Switzerland",
    text: "Erevents made our wedding in Kosovo absolutely magical. From the first call, they understood our vision and executed it flawlessly. We were abroad the entire time and never felt out of the loop.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=75",
  },
  {
    id: 2,
    name: "Dardan S.",
    location: "Berlin, Germany",
    text: "The level of professionalism and care is unmatched. Every vendor was top-notch, and the day ran like clockwork. I highly recommend Erevents to any couple in the diaspora.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=75",
  },
  {
    id: 3,
    name: "Ermal B.",
    location: "Vienna, Austria",
    text: "Thanks to Erevents, our families came together in a beautiful venue in Prishtina. They handled everything — from legal papers to the florist. Pure professionalism.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=75",
  },
  {
    id: 4,
    name: "Lira M.",
    location: "London, UK",
    text: "Planning a destination wedding from the UK seemed impossible until we found Erevents. They made it possible, stress-free, and absolutely beautiful. Our wedding was a dream come true.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=75",
  },
  {
    id: 5,
    name: "Arben H.",
    location: "New York, USA",
    text: "The communication was seamless. Time zone differences never mattered — Erevents was always available and on top of every detail. Our wedding was beyond our wildest dreams.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=75",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <section id="testimonials" className="relative py-section bg-text-primary overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label" style={{ color: "#C8A97E" }}>
            Testimonials
          </span>
          <h2 className="section-title mt-3 text-white">
            What Our Clients
            <span className="text-accent"> Say</span>
          </h2>
          <p className="section-subtitle mx-auto text-white/70">
            Real stories from real couples who trusted us with their
            most important day.
          </p>
          <div className="divider mx-auto mt-6" />
        </motion.div>

        <div className="mt-16">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl"
          >
            <div className="glass-card p-8 md:p-12 text-center">
              <Quote size={40} className="mx-auto text-accent/30 mb-6" />
              <p className="font-body text-lg leading-relaxed text-text-primary md:text-xl">
                &ldquo;{testimonials[currentIndex].text}&rdquo;
              </p>

              <div className="mt-8 flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-accent text-accent"
                  />
                ))}
              </div>

              <div className="mt-8 flex items-center justify-center gap-4">
                <Image
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-full object-cover"
                />
                <div className="text-left">
                  <p className="font-heading text-lg font-semibold text-white">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="font-body text-sm text-white/60">
                    {testimonials[currentIndex].location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={prevTestimonial}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white/60 transition-colors duration-300 hover:bg-accent hover:text-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === currentIndex
                      ? "w-8 bg-accent"
                      : "w-2 bg-white/20"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={nextTestimonial}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white/60 transition-colors duration-300 hover:bg-accent hover:text-white"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}