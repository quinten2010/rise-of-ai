"use client";

import { useState } from "react";

export default function TldrToggle({ items }: { items: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="rounded-[24px] border border-violet-300/30 bg-[rgba(20,20,34,.55)] p-5 shadow-glow backdrop-blur-xl">
      <button
        onClick={() => setOpen((v) => !v)}
        className="rounded-xl border border-violet-400/40 bg-violet-500/15 px-4 py-2 text-sm font-semibold text-white"
      >
        {open ? "Hide TL;DR" : "Show TL;DR"}
      </button>
      {open && (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-zinc-200">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
