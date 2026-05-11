"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const shortcuts = [
  { key: "⌘ K", description: "Open search" },
  { key: "?", description: "Show keyboard shortcuts" },
  { key: "J", description: "Next page" },
  { key: "K", description: "Previous page" },
  { key: "T", description: "Cycle theme" },
  { key: "C", description: "Toggle chatbot" },
  { key: "↑", description: "Scroll up" },
  { key: "↓", description: "Scroll down" },
  { key: "ESC", description: "Close dialogs" },
];

const pages = ["/", "/history", "/applications", "/future", "/ethics", "/glossary", "/sources", "/about"];

export default function KeyboardShortcuts() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(0);
  const themes = ["dark", "white", "pink", "cyber", "ocean"];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "?" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }

      if (e.key === "Escape") {
        setIsOpen(false);
      }

      const key = e.key.toLowerCase();
      
      if (key === "j" && !e.metaKey && !e.ctrlKey) {
        const currentIndex = pages.indexOf(window.location.pathname);
        const nextIndex = (currentIndex + 1) % pages.length;
        window.location.href = pages[nextIndex];
      }
      
      if (key === "k" && !e.metaKey && !e.ctrlKey) {
        const currentIndex = pages.indexOf(window.location.pathname);
        const prevIndex = (currentIndex - 1 + pages.length) % pages.length;
        window.location.href = pages[prevIndex];
      }

      if (key === "t" && !e.metaKey && !e.ctrlKey) {
        const saved = localStorage.getItem("theme") || "dark";
        const currentIndex = themes.indexOf(saved);
        const nextIndex = (currentIndex + 1) % themes.length;
        localStorage.setItem("theme", themes[nextIndex]);
        window.location.reload();
      }

      if (key === "c" && !e.metaKey && !e.ctrlKey) {
        const chatbotBtn = document.querySelector("[data-chatbot-toggle]");
        if (chatbotBtn) {
          (chatbotBtn as HTMLButtonElement).click();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-24 z-40 rounded-full border border-violet-400/40 bg-[#1a1a2e]/80 px-3 py-2 text-sm text-zinc-400 backdrop-blur-xl hover:text-white"
      >
        ?
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-violet-400/40 bg-[#12121c] p-6 shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Keyboard Shortcuts</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-2 py-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                >
                  ✕
                </button>
              </div>
              <div className="space-y-2">
                {shortcuts.map((s) => (
                  <div key={s.key} className="flex items-center justify-between rounded-lg bg-black/30 px-3 py-2">
                    <span className="text-sm text-zinc-300">{s.description}</span>
                    <kbd className="rounded bg-zinc-800 px-2 py-1 text-xs font-mono text-zinc-400">{s.key}</kbd>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}