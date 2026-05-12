"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownCircle } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

const skills = [
  "Python",
  "PyTorch",
  "TensorFlow",
  "Computer vision",
  "Deep learning",
  "Neural networks",
  "Embedded systems",
  "Linux",
];

const experience = [
  { role: "CE student · AIML focus", place: "University", period: "Present" },
  { role: "ML & CV projects", place: "Coursework & labs", period: "2024-2026" },
  { role: "Self-directed research", place: "Personal portfolio", period: "2023-2024" },
];

export default function AboutSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-28 md:py-36" id="about">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={containerVariants}
        className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20"
      >
        <div>
          <motion.h2 variants={itemVariants} className="mb-8 text-4xl font-semibold tracking-tight text-white md:text-6xl md:leading-[1.08]">
            Meet Khushi
          </motion.h2>

          <motion.p variants={itemVariants} className="mb-5 text-lg leading-relaxed text-zinc-400 md:text-xl">
            I&apos;m Khushi Surti, a Computer Engineering student specializing in AI/ML. I care about turning ideas into
            working systems: datasets, models, and code that hold up outside the notebook.
          </motion.p>

          <motion.p variants={itemVariants} className="mb-10 text-lg leading-relaxed text-zinc-500 md:text-xl">
            With Python and modern ML stacks, I build projects that connect theory to applications in computer vision,
            deep learning, and intelligent software.
          </motion.p>

          <motion.div variants={containerVariants} className="mb-14 flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <motion.span
                key={skill}
                variants={itemVariants}
                whileHover={{ scale: 1.04, y: -2 }}
                className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-medium text-zinc-200 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/[0.09]"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="mb-16 overflow-hidden rounded-2xl border border-white/[0.08]">
            <div className="grid grid-cols-[1.2fr_1.4fr_0.75fr] gap-4 border-b border-white/[0.06] px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 md:px-5">
              <span>Focus</span>
              <span>Context</span>
              <span className="text-right">Time</span>
            </div>
            {experience.map((row) => (
              <div
                key={row.role}
                className="grid grid-cols-[1.2fr_1.4fr_0.75fr] gap-4 border-b border-white/[0.05] px-4 py-4 text-sm last:border-0 md:px-5 md:text-[15px]"
              >
                <span className="font-medium text-zinc-200">{row.role}</span>
                <span className="text-zinc-500">{row.place}</span>
                <span className="text-right text-zinc-500">{row.period}</span>
              </div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link
              href="#projects"
              className="group inline-flex items-center gap-3 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              <span className="uppercase tracking-[0.2em]">Recent works</span>
              <motion.span
                whileHover={{ y: 3 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition-colors group-hover:border-white/40"
              >
                <ArrowDownCircle className="h-5 w-5" strokeWidth={1.25} />
              </motion.span>
            </Link>
          </motion.div>
        </div>

        <motion.div variants={itemVariants} className="relative lg:sticky lg:top-28">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-900/50 shadow-[0_40px_100px_-40px_rgba(255,255,255,0.15)]">
            <Image
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85"
              alt="Desk with laptop showing code, editorial photography"
              fill
              className="object-cover grayscale"
              sizes="(max-width: 1024px) 100vw, 42vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
