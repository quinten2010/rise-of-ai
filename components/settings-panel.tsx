"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import ThemeSelector from "@/components/theme-selector";

type TextSize = "small" | "normal" | "large";

export default function SettingsPanel() {
  const [size, setSize] = useState<TextSize>("normal");

  useEffect(() => {
    const savedSize = (localStorage.getItem("site-size") as TextSize) || "normal";
    setSize(savedSize);
    applySize(savedSize);
  }, []);

  const applySize = (s: TextSize) => {
    document.documentElement.style.setProperty("font-size", s === "small" ? "14px" : s === "large" ? "18px" : "16px");
  };

  const handleSizeChange = (s: TextSize) => {
    setSize(s);
    localStorage.setItem("site-size", s);
    applySize(s);
  };

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className="fixed right-4 top-24 z-50 rounded-full border border-violet-400/35 bg-black/60 p-3 text-white backdrop-blur-xl hover:bg-violet-500/20" aria-label="Open settings">
          ⚙
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-[24px] border border-violet-300/30 bg-[rgba(16,18,30,.8)] p-5 text-white shadow-glow backdrop-blur-2xl">
          <Dialog.Title className="text-xl font-semibold">Display settings</Dialog.Title>
          <div className="mt-4 space-y-5">
            <div>
              <p className="mb-2 text-sm text-zinc-300">Theme (5 options)</p>
              <ThemeSelector />
            </div>
            <div>
              <p className="mb-2 text-sm text-zinc-300">Text size</p>
              <div className="flex gap-2">
                {(["small", "normal", "large"] as TextSize[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSizeChange(s)}
                    className={`flex-1 rounded-xl border py-2 text-sm font-medium transition-colors ${
                      size === s
                        ? "border-violet-500 bg-violet-600/30 text-white"
                        : "border-zinc-700 bg-zinc-900/50 text-zinc-400 hover:border-zinc-600"
                    }`}
                  >
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-lg bg-zinc-800/50 p-3">
              <p className="text-xs text-zinc-400">Press <kbd className="rounded bg-zinc-700 px-1">?</kbd> to see all keyboard shortcuts</p>
            </div>
          </div>
          <Dialog.Close asChild>
            <button className="mt-5 rounded-xl bg-violet-600 px-4 py-2 font-medium hover:bg-violet-500">Done</button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}