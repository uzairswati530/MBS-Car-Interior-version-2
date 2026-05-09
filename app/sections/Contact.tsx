"use client";

import { motion } from "framer-motion";

export function Contact() {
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
          className="flex flex-col gap-6"
        >
          <a
            href="mailto:studio@mbs-dubai.com"
            className="text-[14px] text-white hover:text-[#c9a96e] transition-colors duration-300"
          >
            studio@mbs-dubai.com
          </a>
          <a
            href="tel:+97143205762"
            className="text-[14px] text-white/70 hover:text-white transition-colors duration-300"
          >
            +971 4 320 5762
          </a>
          <span className="text-[14px] text-white/70">
            Al Quoz Industrial Area 3, Dubai, UAE
          </span>
        </motion.div>
      </div>
    </section>
  );
}
