"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

function MagneticLink({ children, href, onClick, className }: { children: React.ReactNode, href?: string, onClick?: (e: React.MouseEvent) => void, className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.3, y: middleY * 0.3 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.a
      href={href}
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      onClick={onClick}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={cn("inline-block cursor-pointer", className)}
    >
      {children}
    </motion.a>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText("studio@mbs-dubai.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="bg-[#111111] py-32 px-6 flex flex-col items-center justify-center text-center">
      <div className="max-w-[600px] mx-auto w-full">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="block text-[11px] tracking-[0.3em] text-white/40 mb-6 uppercase"
        >
          Begin a Conversation
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-[28px] font-serif font-light text-white mb-8"
        >
          Every Masterpiece Starts with a Word
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-[14px] text-white/70 leading-relaxed mb-16"
        >
          We accept a limited number of commissions each year. If you believe your vision aligns with our craft, we invite you to reach out.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col items-center gap-8"
        >
          <MagneticLink
            onClick={handleCopy}
            className="group relative text-[18px] md:text-[22px] font-serif tracking-[0.05em] text-white hover:text-[#c9a96e] transition-colors duration-300"
          >
            <span className="relative z-10 block overflow-hidden">
              <motion.span
                animate={{ y: copied ? "-100%" : "0%" }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                studio@mbs-dubai.com
              </motion.span>
              <motion.span
                animate={{ y: copied ? "-100%" : "0%" }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 block text-[#c9a96e]"
              >
                Copied to clipboard.
              </motion.span>
            </span>
            <span className="absolute -bottom-2 left-1/2 w-0 h-[1px] bg-[#c9a96e] -translate-x-1/2 transition-all duration-500 group-hover:w-full" />
          </MagneticLink>

          <MagneticLink
            href="tel:+97143205762"
            className="text-[14px] tracking-[0.1em] text-white/70 hover:text-white transition-colors duration-300"
          >
            +971 4 320 5762
          </MagneticLink>

          <span className="text-[12px] tracking-[0.1em] text-white/40 mt-4">
            Al Quoz Industrial Area 3, Dubai, UAE
          </span>
        </motion.div>
      </div>
    </section>
  );
}
