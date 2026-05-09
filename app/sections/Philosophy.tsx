"use client";

import { motion } from "framer-motion";
import { Gem, ShieldCheck, Eye, Clock } from "lucide-react";

const FEATURES = [
  {
    icon: Gem,
    title: "Bespoke by Design",
    description: "No two interiors leave our atelier alike. Every element is conceived for its owner.",
  },
  {
    icon: ShieldCheck,
    title: "Material Integrity",
    description: "We source only the world's finest leathers, woods, and metals — ethically and exclusively.",
  },
  {
    icon: Eye,
    title: "Uncompromising Detail",
    description: "Our artisans examine every millimeter. If it isn't perfect, it doesn't exist.",
  },
  {
    icon: Clock,
    title: "Timeless Craft",
    description: "We don't follow trends. We create heirlooms that appreciate with age.",
  },
];

export function Philosophy() {
  return (
    <section className="bg-[#0a0a0a] border-t border-white/5 py-32 px-6">
      <div className="max-w-[1280px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-[32px] font-serif font-light text-white text-center mb-20"
        >
          The MBS Difference
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12 lg:gap-16">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              className="flex flex-col items-start"
            >
              <feature.icon className="w-9 h-9 text-[#c9a96e] mb-6" strokeWidth={1.5} />
              <h3 className="text-[13px] uppercase tracking-[0.2em] font-medium text-white mb-4">
                {feature.title}
              </h3>
              <p className="text-[14px] text-white/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
