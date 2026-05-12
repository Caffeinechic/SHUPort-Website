"use client";

import { motion } from "framer-motion";
import FluidBackdrop from "../ui/FluidBackdrop";
import GrainOverlay from "../ui/GrainOverlay";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  },
};

HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden text-center">
      <div className="absolute inset-0 -z-30 bg-black" />

      <div className="absolute inset-0 -z-20">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full scale-105 object-cover opacity-[0.35] grayscale"
          poster="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1920&q=70"
        >
          <source
            src="https://videos.pexels.com/video-files/4811987/4811987-hd_1920_1080_25fps.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      <div className="absolute inset-0 -z-15 bg-gradient-to-b from-black/70 via-black/55 to-black" />
      <FluidBackdrop className="-z-14" />
      <GrainOverlay className="-z-13" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 pb-8 pt-24 md:pt-28"
      >
        <motion.h1
          variants={itemVariants}
          className="mb-8 text-balance text-5xl font-semibold leading-[1.08] tracking-tight text-white md:text-7xl md:leading-[1.05]"
        >
          Learning Never Really Ends
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mx-auto mb-14 max-w-2xl text-lg leading-relaxed text-zinc-400 md:text-xl md:leading-relaxed"
        >
          Designing intelligent experiences while constantly evolving as an engineer and thinker.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <motion.a
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="https://www.linkedin.com/in/khushi-surti-938962336/"
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden rounded-full border border-white/25 bg-white/[0.07] px-10 py-4 text-base font-semibold text-white shadow-[0_0_40px_-12px_rgba(255,255,255,0.35)] backdrop-blur-md transition-colors hover:border-white/45 hover:bg-white/[0.11]"
          >
            View my work
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="#about"
            className="rounded-full border border-white/20 bg-transparent px-10 py-4 text-base font-semibold text-white/90 transition-colors hover:border-white/40 hover:bg-white/[0.06]"
          >
            Learn more
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="relative z-10 mt-auto flex w-full justify-center px-6 pb-10 pt-6 md:pb-12"
      >
        <a
          href="#projects"
          className="group inline-flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.32em] text-zinc-500 transition-colors hover:text-zinc-400 md:gap-8"
        >
          <span className="shrink-0">Scroll</span>
          <span className="hidden h-px w-10 shrink-0 bg-gradient-to-r from-transparent via-white/20 to-transparent sm:block" aria-hidden />
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-9 w-[1.375rem] shrink-0 items-start justify-center rounded-full border border-white/20 bg-black/20 px-1.5 pb-1.5 pt-1.5 backdrop-blur-sm"
          >
            <motion.span
              className="block h-1.5 w-1 rounded-full bg-zinc-400"
              animate={{ y: [0, 8, 0], opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.span>
          <span className="hidden h-px w-10 shrink-0 bg-gradient-to-r from-transparent via-white/20 to-transparent sm:block" aria-hidden />
          <span className="shrink-0">Projects</span>
        </a>
      </motion.div>
    </section>
  );
}
