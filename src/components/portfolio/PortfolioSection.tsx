"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownCircle, ArrowUpRight, ChevronRight } from "lucide-react";
import { projects } from "@/data/projects";

export default function PortfolioSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const delta = (card?.offsetWidth ?? 320) + 24;
    el.scrollBy({ left: dir * delta, behavior: "smooth" });
  };

  return (
    <section className="border-t border-white/[0.06] bg-black py-28 md:py-36" id="projects">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col items-start justify-between gap-8 md:mb-16 md:flex-row md:items-end"
        >
          <div>
            <Link
              href="#projects"
              className="group mb-5 inline-flex items-center gap-3 text-zinc-500 transition-colors hover:text-zinc-300"
            >
              <span className="text-sm font-medium uppercase tracking-[0.25em] text-white/90">Recent works</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors group-hover:border-white/35">
                <ArrowDownCircle className="h-4 w-4" strokeWidth={1.25} />
              </span>
            </Link>
            <h2 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">Featured projects</h2>
            <p className="mt-4 max-w-xl text-lg text-zinc-500">
              Snapshots of AIML and systems work: computer vision, experimentation, and tooling.
            </p>
          </div>

          <motion.button
            type="button"
            onClick={() => scrollBy(1)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white backdrop-blur-md transition-colors hover:border-white/40"
            aria-label="Scroll projects right"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
          </motion.button>
        </motion.div>

        <div className="relative">
          <div
            ref={scrollerRef}
            className="scrollbar-hide flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pt-1"
            style={{ scrollPaddingInline: "0" }}
          >
            {projects.map((project, i) => (
              <motion.article
                data-card
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group relative w-[min(100%,380px)] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-950 sm:w-[360px]"
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    className="object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    sizes="360px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center p-6">
                  <motion.div whileHover={{ y: -2 }} className="pointer-events-auto w-full max-w-[260px]">
                    <Link
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.12] px-5 py-3 text-sm font-medium text-white shadow-lg backdrop-blur-xl transition-colors hover:border-white/45 hover:bg-white/[0.18]"
                    >
                      View case study
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                    </Link>
                  </motion.div>
                </div>

                <div className="absolute left-5 top-5 right-5">
                  <p className="text-sm font-semibold leading-snug text-white drop-shadow-md line-clamp-2">{project.title}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-16 flex flex-col items-center justify-center gap-8 border-t border-white/[0.06] pt-14 sm:flex-row sm:gap-16"
        >
          <Link
            href="https://www.linkedin.com/in/khushi-surti-938962336/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-base font-medium text-white underline decoration-white/35 underline-offset-8 transition-colors hover:decoration-white"
          >
            All projects
          </Link>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="relative overflow-hidden rounded-full border border-white/25 bg-zinc-950/90 px-10 py-4 text-sm font-semibold text-white shadow-[0_0_48px_-16px_rgba(255,255,255,0.45)] backdrop-blur-md transition-colors hover:border-white/45"
          >
            Let&apos;s talk
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
