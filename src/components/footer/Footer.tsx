"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative border-t border-white/[0.06] bg-black px-6 py-10"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-sm text-zinc-500 md:flex-row md:gap-4">
        <a href="mailto:your.email@example.com" className="transition-colors hover:text-zinc-300">
          your.email@example.com
        </a>
        <p className="text-center text-zinc-600">Computer Engineering · AI &amp; ML</p>
        <p className="tabular-nums text-zinc-600">© {new Date().getFullYear()} Khushi Surti</p>
      </div>
    </motion.footer>
  );
}
