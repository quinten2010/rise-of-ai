"use client";

import { useState } from "react";

type Item = { year: string; title: string; detail: string };

export default function InteractiveTimeline({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="rounded-[24px] border border-violet-300/30 bg-[rgba(20,20,34,.55)] p-5 shadow-glow backdrop-blur-xl">
      <h2 className="mb-4 text-2xl font-semibold text-white">Interactive timeline</h2>
      <div className="relative ml-3 border-l border-violet-400/35 pl-5">
        {items.map((item, idx) => {
          const isOpen = open === idx;
          return (
            <button
              key={item.year + item.title}
              className="mb-3 block w-full rounded-2xl border border-violet-400/20 bg-black/25 p-4 text-left"
              onClick={() => setOpen(isOpen ? null : idx)}
            >
              <p className="text-xs uppercase tracking-[0.16em] text-cyan-300">{item.year}</p>
              <h3 className="mt-1 text-lg font-semibold text-white">{item.title}</h3>
              {isOpen && <p className="mt-2 text-zinc-200">{item.detail}</p>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
