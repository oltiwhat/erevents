"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    category: "all",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75",
    title: "Romantic Ceremony",
  },
  {
    id: 2,
    category: "decoration",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75",
    title: "Floral Design",
  },
  {
    id: 3,
    category: "venue",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75",
    title: "Venue Interior",
  },
  {
    id: 4,
    category: "catering",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75",
    title: "Gourmet Dining",
  },
  {
    id: 5,
    category: "decoration",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75",
    title: "Candlelit Reception",
  },
  {
    id: 6,
    category: "venue",
    image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75",
    title: "Outdoor Setting",
  },
  {
    id: 7,
    category: "catering",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75",
    title: "Wedding Cake",
  },
  {
    id: 8,
    category: "photography",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75",
    title: "Golden Hour",
  },
  {
    id: 9,
    category: "photography",
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75",
    title: "First Dance",
  },
  {
    id: 10,
    category: "decoration",
    image: "https://images.unsplash.com/photo-1522673607200-165d66b0e457?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75",
    title: "Lavish Centerpieces",
  },
  {
    id: 11,
    category: "venue",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75",
    title: "Champagne Toast",
  },
  {
    id: 12,
    category: "all",
    image: "https://images.unsplash.com/photo-1521551505618-f4c056e0e3f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75",
    title: "Celebration Moment",
  },
];

const categories = ["all", "decoration", "venue", "catering", "photography"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const openLightbox = (image: string) => {
    setSelectedImage(image);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage(null);
  };

  return (
    <section id="portfolio" className="relative bg-white">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/3 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Our Work</span>
          <h2 className="section-title mt-3">
            A Gallery of
            <span className="text-gradient"> Love Stories</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Each project is a celebration of love, crafted with
            intention and artistic vision.
          </p>
          <div className="divider mx-auto mt-6" />
        </motion.div>

        <motion.div
          className="mt-10 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2 text-sm font-medium tracking-wide transition-all duration-300 ${
                activeCategory === category
                  ? "bg-accent text-white shadow-md shadow-accent/20"
                  : "bg-cream text-text-secondary hover:bg-accent hover:text-white"
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                layout
                className="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl"
                onClick={() => openLightbox(item.image)}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="font-body text-sm font-medium text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 font-body text-xs text-white/70 capitalize">
                      {item.category}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {lightboxOpen && selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
              onClick={closeLightbox}
            >
              <button
                className="absolute top-6 right-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                aria-label="Close lightbox"
                onClick={(e) => {
                  e.stopPropagation();
                  closeLightbox();
                }}
              >
                <X size={20} />
              </button>
              <motion.img
                src={selectedImage}
                alt="Enlarged gallery item"
                className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}