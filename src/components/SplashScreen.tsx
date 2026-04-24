"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export function SplashScreen() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Video duration + fade out time (adjust based on your video length)
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 5500); // 5.5 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {showSplash && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-background"
        >
          <motion.video
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover"
            autoPlay
            muted
            playsInline
          >
            <source
              src="/Website_Logo_Animation_In_a_minimalist_style_a_dark_blue_abstract_logo_aLl4Wm2A.mp4"
              type="video/mp4"
            />
          </motion.video>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
