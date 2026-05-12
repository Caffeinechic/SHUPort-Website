"use client";

import { motion } from "framer-motion";

export default function FluidBackdrop({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <motion.div
        className="blur-blob absolute -left-1/4 top-0 h-[min(90vw,720px)] w-[min(90vw,720px)] rounded-full bg-gradient-to-br from-white/[0.12] to-transparent"
        animate={{ x: [0, 40, 0], y: [0, 24, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="blur-blob absolute -right-1/4 bottom-0 h-[min(80vw,640px)] w-[min(80vw,640px)] rounded-full bg-gradient-to-tl from-white/[0.08] to-transparent"
        animate={{ x: [0, -32, 0], y: [0, -20, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div
        className="blur-blob absolute left-1/3 top-1/2 h-[min(70vw,520px)] w-[min(70vw,520px)] -translate-x-1/2 rounded-full bg-gradient-to-tr from-white/[0.06] to-transparent"
        animate={{ opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
