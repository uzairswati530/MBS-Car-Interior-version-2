"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "Collections", href: "#collections" },
  { name: "Craftsmanship", href: "#craftsmanship" },
  { name: "Our Story", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 h-[72px] z-[100] transition-all duration-500",
          scrolled
            ? "bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/5"
            : "bg-transparent"
        )}
      >
        <div className="max-w-[1600px] mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="#home" className="flex items-center group relative z-[60]" onClick={closeMenu}>
            <svg width="48" height="48" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white transition-opacity duration-300 group-hover:opacity-80">
              <path d="M32 8 L35 20 L32 32 L29 20 Z" fill="white" />
              <path d="M30 18 C 20 16 10 20 6 24 C 14 22 24 20 30 21 Z" fill="#e5e5e5" />
              <path d="M34 18 C 44 16 54 20 58 24 C 50 22 40 20 34 21 Z" fill="#e5e5e5" />
              <path d="M30 22 C 22 20 14 24 10 27 C 18 25 26 23 30 24 Z" fill="#a3a3a3" />
              <path d="M34 22 C 42 20 50 24 54 27 C 46 25 38 23 34 24 Z" fill="#a3a3a3" />
              <path d="M30 26 C 24 24 18 28 14 30 C 20 28 26 26 30 27 Z" fill="#525252" />
              <path d="M34 26 C 40 24 46 28 50 30 C 44 28 38 26 34 27 Z" fill="#525252" />
              <text x="50%" y="58" textAnchor="middle" fill="currentColor" className="font-serif text-[24px] tracking-[0.05em]">MBS</text>
            </svg>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="group relative text-[13px] uppercase tracking-[0.2em] font-medium text-white/70 hover:text-white transition-colors duration-300 py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#c9a96e] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Right Action */}
          <div className="hidden md:block">
            <Link
              href="#contact"
              className="text-[13px] uppercase tracking-[0.2em] text-white hover:text-[#c9a96e] transition-colors duration-300"
            >
              Inquire
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden relative z-[60] w-8 h-8 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span
              className={cn(
                "block w-6 h-[1px] bg-white transition-transform duration-300 origin-center",
                mobileMenuOpen ? "rotate-45 translate-y-[3.5px]" : ""
              )}
            />
            <span
              className={cn(
                "block w-6 h-[1px] bg-white transition-transform duration-300 origin-center",
                mobileMenuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
              )}
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-[90] bg-[#0a0a0a] flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.08, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="text-xl md:text-2xl uppercase tracking-[0.2em] font-medium text-white hover:text-[#c9a96e] transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: NAV_LINKS.length * 0.08, duration: 0.4 }}
                className="mt-8 pt-8 border-t border-white/10"
              >
                <Link
                  href="#contact"
                  onClick={closeMenu}
                  className="text-[13px] uppercase tracking-[0.3em] text-[#c9a96e]"
                >
                  Inquire
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
