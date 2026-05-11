"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const pages = [
  { name: "Home", href: "/", description: "Welcome to The Rise of AI" },
  { name: "History", href: "/history", description: "Timeline from 1950 to 2026" },
  { name: "Applications", href: "/applications", description: "AI use cases across industries" },
  { name: "Future", href: "/future", description: "Predictions and emerging trends" },
  { name: "Ethics", href: "/ethics", description: "Bias, privacy, governance" },
  { name: "Glossary", href: "/glossary", description: "AI terminology and definitions" },
  { name: "Sources", href: "/sources", description: "References and data sources" },
  { name: "About", href: "/about", description: "Project information" },
];

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const filteredPages = pages.filter(
    (page) =>
      page.name.toLowerCase().includes(query.toLowerCase()) ||
      page.description.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredPages.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredPages.length) % filteredPages.length);
    } else if (e.key === "Enter" && filteredPages[selectedIndex]) {
      window.location.href = filteredPages[selectedIndex].href;
    }
  };

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 rounded-full border border-violet-400/40 bg-[#1a1a2e] px-4 py-2 text-sm text-zinc-400 shadow-lg backdrop-blur-xl hover:text-white"
      >
        <span className="text-base">🔍</span>
        <span className="hidden md:inline">Search</span>
        <kbd className="hidden rounded bg-zinc-800 px-1.5 py-0.5 text-xs md:inline">⌘K</kbd>
      </motion.button>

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
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed left-1/2 top-[20%] z-50 w-full max-w-xl -translate-x-1/2 rounded-2xl border border-violet-400/40 bg-[#12121c] p-4 shadow-2xl backdrop-blur-xl"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search pages..."
                autoFocus
                className="w-full rounded-xl border border-zinc-700 bg-black/50 px-4 py-3 text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
              />
              <div className="mt-3 max-h-64 space-y-1 overflow-y-auto">
                {filteredPages.length === 0 ? (
                  <p className="p-3 text-center text-sm text-zinc-500">No results found</p>
                ) : (
                  filteredPages.map((page, idx) => (
                    <a
                      key={page.href}
                      href={page.href}
                      className={`flex flex-col rounded-lg p-3 transition-colors ${
                        idx === selectedIndex ? "bg-violet-600/30" : "hover:bg-zinc-800/50"
                      }`}
                    >
                      <span className="font-medium text-white">{page.name}</span>
                      <span className="text-sm text-zinc-400">{page.description}</span>
                    </a>
                  ))
                )}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-zinc-800 pt-3 text-xs text-zinc-500">
                <span>Use ↑↓ to navigate, Enter to select</span>
                <span>ESC to close</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}