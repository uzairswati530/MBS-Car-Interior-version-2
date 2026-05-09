"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function Craftsmanship() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={containerRef} id="craftsmanship" className="bg-[#111111] py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left Image with Parallax */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[60vh] lg:h-[80vh] w-full rounded-lg overflow-hidden"
        >
          <motion.div style={{ y }} className="absolute inset-[-15%] w-[130%] h-[130%]">
            <iframe
              src="https://player.vimeo.com/video/1190633829?background=1&autoplay=1&loop=1&byline=0&title=0&muted=1"
              allow="autoplay; fullscreen; picture-in-picture"
              className="absolute top-1/2 left-1/2 w-[180%] h-[180%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            />
          </motion.div>
        </motion.div>

        {/* Right Content */}
        <div className="flex flex-col justify-center">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[11px] tracking-[0.3em] text-white/40 mb-4 uppercase"
          >
            The Process
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-[32px] font-serif font-light text-white mb-6"
          >
            3,000 Hours of Obsession
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-[14px] text-white/70 leading-relaxed mb-12 max-w-[500px]"
          >
            Every MBS interior begins with a conversation. We listen, sketch, source, and sculpt — transforming raw materials into environments that feel alive. From hand-selected veneers to individually stitched leather panels, no detail is too small for our artisans.
          </motion.p>

          <div className="grid grid-cols-3 gap-6">
            {[
              { value: "30+", label: "Years of Mastery" },
              { value: "500+", label: "Unique Interiors" },
              { value: "12", label: "Master Artisans" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.55 + i * 0.15 }}
                className="flex flex-col"
              >
                <span className="font-serif text-[28px] font-light text-[#c9a96e] mb-2">{stat.value}</span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-white/40">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
