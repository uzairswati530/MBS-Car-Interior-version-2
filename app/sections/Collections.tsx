"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Leather", "Wood", "Carbon", "Bespoke"];

const PROJECTS = [
  {
    id: 1,
    name: "The Nightingale",
    category: "Leather",
    video: "1190633829",
  },
  {
    id: 2,
    name: "Phantom Suite",
    category: "Wood",
    video: "1190633962",
  },
  {
    id: 3,
    name: "Carbon Edition",
    category: "Carbon",
    video: "1190633689",
  },
  {
    id: 4,
    name: "Desert Rose",
    category: "Bespoke",
    video: "1190633829",
  },
  {
    id: 5,
    name: "Midnight Velvet",
    category: "Leather",
    video: "1190633962",
  },
  {
    id: 6,
    name: "Heritage Line",
    category: "Wood",
    video: "1190633689",
  },
];

export function Collections() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = PROJECTS.filter(
    (p) => activeFilter === "All" || p.category === activeFilter
  );

  return (
    <section id="collections" className="bg-[#0a0a0a] py-32 px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-[11px] tracking-[0.3em] text-white/40 mb-4">OUR WORK</span>
          <h2 className="text-[32px] font-serif font-light text-white mb-6">Signature Collections</h2>
          <p className="text-[14px] text-white/70 max-w-[600px] leading-relaxed">
            Each interior is a singular vision, brought to life through months of meticulous handwork.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "text-[13px] uppercase tracking-[0.1em] pb-2 transition-all duration-300 relative",
                activeFilter === filter
                  ? "text-white"
                  : "text-white/40 hover:text-white"
              )}
            >
              {filter}
              {activeFilter === filter && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#c9a96e]"
                />
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.12 }}
              className="group relative aspect-[4/3] rounded-lg overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.3)] bg-[#1a1a1a]"
            >
              <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.04]">
                <iframe
                  src={`https://player.vimeo.com/video/${project.video}?background=1&autoplay=1&loop=1&byline=0&title=0&muted=1`}
                  allow="autoplay; fullscreen; picture-in-picture"
                  className="absolute top-1/2 left-1/2 w-[180%] h-[180%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                />
              </div>
              <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/40" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <h3 className="font-serif text-[18px] font-light text-white mb-2 translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                  {project.name}
                </h3>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#c9a96e] translate-y-4 transition-transform duration-500 delay-75 group-hover:translate-y-0">
                  {project.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
