"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import MagneticButton from "./magnetic-button";

const links = [
  { href: "/history", label: "History" },
  { href: "/applications", label: "Apps" },
  { href: "/future", label: "Future" },
  { href: "/ethics", label: "Ethics" },
  { href: "/glossary", label: "Glossary" },
  { href: "/sources", label: "Sources" },
  { href: "/about", label: "About" },
];

export default function FloatingNav() {
  return (
    <motion.nav
      initial={false}
      animate={{ y: 0, opacity: 1 }}
      className="fixed left-4 right-4 top-4 z-50 rounded-full border border-violet-400/30 bg-black/45 px-2 py-2 shadow-glow backdrop-blur-xl md:left-6 md:right-6 md:px-3"
    >
      <div className="flex flex-wrap items-center gap-1 md:gap-2">
        <MagneticButton>
          <Link href="/" className="shrink-0 rounded-full px-2 py-2 text-xs font-semibold text-white md:px-4 md:text-sm">
            The Rise of AI
          </Link>
        </MagneticButton>
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-1 pr-1">
          {links.map((link) => (
            <MagneticButton key={link.href}>
              <Link
                href={link.href}
                className="rounded-full border border-transparent px-2 py-2 text-xs text-zinc-300 transition hover:border-violet-400/40 hover:bg-violet-500/15 hover:text-white md:px-3 md:text-sm"
              >
                {link.label}
              </Link>
            </MagneticButton>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
