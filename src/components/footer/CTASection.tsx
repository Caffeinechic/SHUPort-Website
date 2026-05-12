"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import FluidBackdrop from "../ui/FluidBackdrop";
import GrainOverlay from "../ui/GrainOverlay";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden px-6 pb-0 pt-28 md:pt-36" id="contact">
      <div className="absolute inset-0 -z-20 bg-black" />
      <FluidBackdrop className="-z-18 opacity-90" />
      <GrainOverlay className="-z-17" />

      {/* Smoke / wave layer */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-16 h-[min(55vh,520px)] animate-wave-shift opacity-[0.85]">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_100%,rgba(255,255,255,0.22),transparent_55%),radial-gradient(ellipse_90%_60%_at_30%_90%,rgba(250,250,250,0.12),transparent_50%),radial-gradient(ellipse_80%_50%_at_70%_95%,rgba(255,255,255,0.08),transparent_45%)]"
          style={{ filter: "blur(60px)" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl pb-32 text-center md:pb-40">
        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-10 text-balance text-3xl font-semibold leading-snug tracking-tight text-white md:text-5xl md:leading-[1.15]"
        >
          Curious what we could build together? Let&apos;s ship something thoughtful, with rigor and clarity.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.12 }}
        >
          <motion.a
            href="mailto:your.email@example.com"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block rounded-full border border-white/25 bg-zinc-950/80 px-12 py-4 text-sm font-semibold text-white shadow-[0_0_44px_-12px_rgba(255,255,255,0.45)] backdrop-blur-md transition-colors hover:border-white/45"
          >
            Email me
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="mx-auto mt-14 flex max-w-md items-center justify-center gap-6 text-zinc-500"
        >
          <Link
            href="https://www.linkedin.com/in/khushi-surti-938962336/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium transition-colors hover:text-white"
          >
            LinkedIn
          </Link>
          <span className="h-4 w-px bg-white/15" aria-hidden />
          <span className="text-sm font-medium text-zinc-600">GitHub</span>
          <span className="h-4 w-px bg-white/15" aria-hidden />
          <a href="mailto:your.email@example.com" className="text-sm font-medium transition-colors hover:text-white">
            Email
          </a>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 -z-12 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
    </section>
  );
}
