"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export function About() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section ref={containerRef} id="about" className="bg-[#0a0a0a] py-32 px-6 overflow-hidden">
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-20 items-center">
        
        {/* Left: Overlapping Images (40%) */}
        <div className="w-full lg:w-[40%] relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-[85%] h-[85%] left-0 top-0"
          >
            <motion.div style={{ y: y1 }} className="w-full h-full relative rotate-[-2deg] opacity-70 rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?q=80&w=2069&auto=format&fit=crop"
                alt="Studio Detail"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 80vw, 40vw"
              />
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 bottom-0 w-[70%] h-[70%] z-10"
          >
            <motion.div style={{ y: y2 }} className="w-full h-full relative rotate-[2deg] rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1599839619722-39751411ea63?q=80&w=2072&auto=format&fit=crop"
                alt="Artisan at work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 60vw, 30vw"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Right: Content (60%) */}
        <div className="w-full lg:w-[60%] flex flex-col items-start lg:pl-10">
          <motion.span
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-[11px] tracking-[0.3em] text-white/40 mb-4 uppercase"
          >
            The Studio
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-[32px] font-serif font-light text-white mb-8"
          >
            Dubai&apos;s Quietest <span className="text-[#c9a96e]">Revolution</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[14px] text-white/70 leading-relaxed max-w-[600px]"
          >
            Nestled in Al Quoz Industrial Area, MBS operates as a sanctuary of making. Here, 12 master artisans work in silence, transforming the world&apos;s finest automobiles into personal sanctuaries. We don&apos;t advertise. We don&apos;t hurry. We simply create.
          </motion.p>
        </div>

      </div>
    </section>
  );
}
