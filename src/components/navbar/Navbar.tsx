"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Workflow", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 top-0 z-50 w-full border-b border-white/[0.06] bg-black/50 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:py-5">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.05] transition-colors group-hover:border-white/35">
            <span className="h-2 w-2 rounded-full bg-white/90" />
          </span>
          <span className="text-lg font-semibold tracking-tight text-white md:text-xl">Khushi Surti</span>
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((item) => (
            <motion.li key={item.href} whileHover={{ y: -1 }}>
              <Link
                href={item.href}
                className="group relative text-sm font-medium text-zinc-400 transition-colors hover:text-white"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-white/50 transition-all duration-300 group-hover:w-full" />
              </Link>
            </motion.li>
          ))}
        </ul>

        <motion.a
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          href="https://www.linkedin.com/in/khushi-surti-938962336/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/20 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-white/95 backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white/[0.1]"
        >
          LinkedIn
        </motion.a>
      </nav>
    </motion.header>
  );
}
