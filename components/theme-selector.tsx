"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Theme = "dark" | "white" | "pink" | "cyber" | "ocean";

const themes: Record<Theme, { bg: string; bg2: string; text: string; accent: string; name: string }> = {
  dark: { bg: "#0a0a0a", bg2: "#121212", text: "#f5f5ff", accent: "#7c3aed", name: "Dark" },
  white: { bg: "#fafafa", bg2: "#f4f4f5", text: "#18181b", accent: "#7c3aed", name: "Light" },
  pink: { bg: "#1a0a1a", bg2: "#2d1a2d", text: "#fce7f3", accent: "#ec4899", name: "Pink" },
  cyber: { bg: "#0a1a0a", bg2: "#0f2a0f", text: "#d4fdd4", accent: "#22c55e", name: "Cyber" },
  ocean: { bg: "#0a1a2a", bg2: "#0f2a3d", text: "#e0f2fe", accent: "#0ea5e9", name: "Ocean" },
};

export default function ThemeSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<Theme>("dark");

  useEffect(() => {
    const saved = localStorage.getItem("theme") as Theme;
    if (saved && themes[saved]) {
      setCurrentTheme(saved);
      applyTheme(saved);
    }
  }, []);

  const applyTheme = (theme: Theme) => {
    const t = themes[theme];
    document.documentElement.style.setProperty("--bg", t.bg);
    document.documentElement.style.setProperty("--bg2", t.bg2);
    document.documentElement.style.setProperty("--text", t.text);
    document.documentElement.style.setProperty("--accent", t.accent);
    localStorage.setItem("theme", theme);
  };

  const handleThemeChange = (theme: Theme) => {
    setCurrentTheme(theme);
    applyTheme(theme);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-full border border-violet-400/40 bg-[#1a1a2e]/80 px-3 py-2 text-sm text-zinc-300 backdrop-blur-xl hover:text-white"
      >
        <span className="h-3 w-3 rounded-full" style={{ backgroundColor: themes[currentTheme].accent }} />
        <span>{themes[currentTheme].name}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 top-12 z-50 w-48 rounded-xl border border-violet-400/40 bg-[#12121c] p-2 shadow-xl backdrop-blur-xl"
          >
            <p className="mb-2 px-2 text-xs text-zinc-500">Select Theme</p>
            {(Object.keys(themes) as Theme[]).map((theme) => (
              <button
                key={theme}
                onClick={() => handleThemeChange(theme)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                  currentTheme === theme ? "bg-violet-600/30" : "hover:bg-zinc-800/50"
                }`}
              >
                <span
                  className="h-4 w-4 rounded-full border border-zinc-600"
                  style={{ backgroundColor: themes[theme].bg }}
                />
                <span className="text-sm text-white">{themes[theme].name}</span>
                {currentTheme === theme && <span className="ml-auto text-violet-400">✓</span>}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}