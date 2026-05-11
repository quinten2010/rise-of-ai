"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const cards = [
  {
    title: "History",
    body: "From Turing and Dartmouth to deep learning and generative AI, trace the key milestones.",
    href: "/history",
    icon: "🕒",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Applications",
    body: "Healthcare, finance, transport, and knowledge workflows transformed by AI.",
    href: "/applications",
    icon: "⚡",
  },
  {
    title: "Future",
    body: "Near-, mid-, and long-term scenarios for AI systems and society.",
    href: "/future",
    icon: "🚀",
  },
  {
    title: "Ethics",
    body: "Bias, privacy, accountability, and governance guardrails.",
    href: "/ethics",
    icon: "🛡",
  },
  {
    title: "Sources",
    body: "References and data sources behind the educational narrative.",
    href: "/sources",
    icon: "📚",
  },
];

export default function BentoGrid() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-2">
      {cards.map((card) => (
        <motion.div
          key={card.title}
          whileHover={{ y: -6, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className={`${card.className ?? ""} group relative overflow-hidden rounded-[24px] border border-violet-400/25 bg-[rgba(20,24,40,.55)] p-5 shadow-glow backdrop-blur-xl`}
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-violet-500/20 opacity-0 blur-2xl transition group-hover:opacity-100" />
          <span className="relative text-2xl" aria-hidden="true">
            {card.icon}
          </span>
          <h3 className="relative mt-3 text-2xl font-semibold text-white">{card.title}</h3>
          <p className="relative mt-2 text-zinc-300">{card.body}</p>
          <Link href={card.href} className="relative mt-4 inline-block text-sm font-medium text-cyan-300 hover:text-cyan-200">
            Open section {"\u2192"}
          </Link>
        </motion.div>
      ))}
    </section>
  );
}
