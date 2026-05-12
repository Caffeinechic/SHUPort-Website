"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Database, Network, Rocket } from "lucide-react";

const steps = [
  {
    step: 1,
    title: "Data & requirements",
    desc: "Clarifying goals, constraints, and datasets so models train on signal, not noise.",
    icon: Database,
  },
  {
    step: 2,
    title: "Model & architecture",
    desc: "Designing and iterating on networks and pipelines tailored to vision, latency, or deployment targets.",
    icon: Network,
  },
  {
    step: 3,
    title: "Integration & shipping",
    desc: "Connecting trained models to apps and systems with an eye on performance, stability, and maintainability.",
    icon: Rocket,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function ProcessSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-28 md:py-36" id="work">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={containerVariants}
        className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16"
      >
        <motion.div variants={itemVariants} className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-900/40 shadow-[0_40px_100px_-48px_rgba(255,255,255,0.12)]">
            <Image
              src="https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=900&q=85"
              alt="Mechanical keyboard and IDE, workspace photography"
              fill
              className="object-cover grayscale"
              sizes="(max-width: 1024px) 100vw, 44vw"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-black/30" />
          </div>
        </motion.div>

        <div className="order-1 lg:order-2">
          <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full border border-white/40" />
            Development workflow
          </motion.div>

          <motion.h2 variants={itemVariants} className="mb-4 text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
            How I build
          </motion.h2>

          <motion.p variants={itemVariants} className="mb-10 max-w-xl text-lg leading-relaxed text-zinc-500">
            A CE-first mindset for AI/ML: rigorous about data and systems, pragmatic about shipping experiments that
            actually teach you something.
          </motion.p>

          <motion.div variants={itemVariants} className="mb-12 flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="https://www.linkedin.com/in/khushi-surti-938962336/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/25 bg-white/[0.07] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_36px_-10px_rgba(255,255,255,0.35)] backdrop-blur-md transition-colors hover:border-white/45"
            >
              Connect
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white/90 transition-colors hover:border-white/40 hover:bg-white/[0.06]"
            >
              View projects
            </motion.a>
          </motion.div>

          <motion.div variants={containerVariants} className="space-y-4">
            {steps.map((s) => (
              <motion.div
                key={s.step}
                variants={itemVariants}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className="relative rounded-2xl border border-white/[0.07] bg-zinc-950/80 p-6 backdrop-blur-sm transition-colors hover:border-white/[0.14]"
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <s.icon className="h-6 w-6 text-zinc-400" strokeWidth={1.25} />
                  <span className="text-sm font-semibold tabular-nums text-zinc-600">{s.step}</span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">{s.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-500 md:text-[15px]">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
