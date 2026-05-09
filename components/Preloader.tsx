"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Lock scroll
    document.body.style.overflow = "hidden";
    
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "";
    }, 2500); // 2.5s total time

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[200] bg-[#0a0a0a] flex flex-col items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative flex flex-col items-center justify-center w-full max-w-sm">
            <motion.div
              className="text-white mb-8 flex justify-center items-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              exit={{ y: -50, opacity: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
            >
              <svg width="120" height="120" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                <path d="M32 8 L35 20 L32 32 L29 20 Z" fill="white" />
                <path d="M30 18 C 20 16 10 20 6 24 C 14 22 24 20 30 21 Z" fill="#e5e5e5" />
                <path d="M34 18 C 44 16 54 20 58 24 C 50 22 40 20 34 21 Z" fill="#e5e5e5" />
                <path d="M30 22 C 22 20 14 24 10 27 C 18 25 26 23 30 24 Z" fill="#a3a3a3" />
                <path d="M34 22 C 42 20 50 24 54 27 C 46 25 38 23 34 24 Z" fill="#a3a3a3" />
                <path d="M30 26 C 24 24 18 28 14 30 C 20 28 26 26 30 27 Z" fill="#525252" />
                <path d="M34 26 C 40 24 46 28 50 30 C 44 28 38 26 34 27 Z" fill="#525252" />
                <text x="50%" y="58" textAnchor="middle" fill="currentColor" className="font-serif text-[24px] tracking-[0.05em]">MBS</text>
              </svg>
            </motion.div>
            
            <motion.div
              className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/20 origin-center"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
