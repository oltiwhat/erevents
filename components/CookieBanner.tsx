"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("erevents-cookies");
    if (!accepted) {
      setVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("erevents-cookies", "accepted");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-accent/10 shadow-lg"
        >
          <div className="mx-auto flex max-w-7xl items-start justify-between gap-6 px-6 py-5 md:px-10 md:py-4">
            <div className="flex-1">
              <p className="font-body text-sm text-text-secondary">
                We use cookies to enhance your experience. By continuing to
                browse, you agree to our use of cookies.
              </p>
            </div>
            <button onClick={acceptCookies} className="btn-primary text-xs whitespace-nowrap">
              Accept Cookies
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}