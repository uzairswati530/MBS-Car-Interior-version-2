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
    image: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?q=80&w=2069&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Phantom Suite",
    category: "Wood",
    image: "https://images.unsplash.com/photo-1550524514-4eb4f9443e0d?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Carbon Edition",
    category: "Carbon",
    image: "https://images.unsplash.com/photo-1599839619722-39751411ea63?q=80&w=2072&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Desert Rose",
    category: "Bespoke",
    image: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Midnight Velvet",
    category: "Leather",
    image: "https://images.unsplash.com/photo-1612089304386-e41c4f686ce8?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Heritage Line",
    category: "Wood",
    image: "https://images.unsplash.com/photo-1520630737476-b6010d869ce0?q=80&w=2070&auto=format&fit=crop",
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
              <Image
                src={project.image}
                alt={project.name}
                fill
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.04]"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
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
