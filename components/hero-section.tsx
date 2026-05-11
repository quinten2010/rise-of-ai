"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <motion.section
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="relative overflow-hidden rounded-[24px] border border-violet-300/30 bg-[rgba(20,20,34,.55)] p-6 shadow-glow backdrop-blur-xl md:p-10"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
      <p className="relative text-xs uppercase tracking-[0.2em] text-cyan-300">Editorial Tech Portal</p>
      <h1 className="relative mt-3 text-4xl font-semibold leading-tight text-white md:text-6xl">
        The Rise of Artificial Intelligence
      </h1>
      <p className="relative mt-5 max-w-4xl text-base text-zinc-200 md:text-xl">
        AI has shifted from a research niche to a global utility layer. It now shapes how we diagnose disease,
        build products, write software, and make decisions across every major industry.
      </p>
      <div className="relative mt-7 flex flex-wrap gap-3">
        <button className="rounded-[20px] bg-violet-600 px-5 py-3 font-medium text-white transition hover:-translate-y-0.5 hover:bg-violet-500">
          Start with history
        </button>
        <button className="rounded-[20px] border border-zinc-500/60 bg-zinc-900/50 px-5 py-3 font-medium text-zinc-100 transition hover:-translate-y-0.5 hover:border-cyan-300/60">
          Explore applications
        </button>
      </div>
    </motion.section>
  );
}
