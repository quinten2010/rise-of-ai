"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PageProgressProps {
  title: string;
  readTimeMinutes: number;
}

const STORAGE_KEY = "ai-site-progress";

interface PageProgress {
  title: string;
  completed: boolean;
  timestamp: number;
}

export default function PageProgress({ title, readTimeMinutes }: PageProgressProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showBadge, setShowBadge] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const progress: PageProgress[] = JSON.parse(saved);
      const page = progress.find((p) => p.title === title);
      if (page?.completed) {
        setIsCompleted(true);
      }
    }
  }, [title]);

  const markAsComplete = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const progress: PageProgress[] = saved ? JSON.parse(saved) : [];
    
    const existingIndex = progress.findIndex((p) => p.title === title);
    if (existingIndex >= 0) {
      progress[existingIndex].completed = true;
      progress[existingIndex].timestamp = Date.now();
    } else {
      progress.push({ title, completed: true, timestamp: Date.now() });
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    setIsCompleted(true);
    setShowBadge(true);
    setTimeout(() => setShowBadge(false), 2000);
  };

  return (
    <div className="fixed right-4 bottom-24 z-40 flex flex-col items-end gap-2">
      <AnimatePresence>
        {showBadge && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.8 }}
            className="rounded-lg bg-emerald-500/90 px-3 py-2 text-sm font-medium text-white shadow-lg"
          >
            ✓ Completed!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3 rounded-full border border-violet-400/30 bg-[#1a1a2e]/90 px-4 py-2 backdrop-blur-xl">
        <div className="flex flex-col items-end">
          <span className="text-xs text-zinc-400">Read time</span>
          <span className="text-sm font-medium text-white">{readTimeMinutes} min</span>
        </div>
        
        <div className="h-8 w-px bg-zinc-700" />
        
        <button
          onClick={markAsComplete}
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
            isCompleted
              ? "bg-emerald-500 text-white"
              : "bg-zinc-800 text-zinc-400 hover:bg-violet-600 hover:text-white"
          }`}
        >
          {isCompleted ? "✓" : "○"}
        </button>
      </div>

      {scrollProgress > 5 && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="rounded-full border border-violet-400/40 bg-[#1a1a2e]/90 p-2 text-white backdrop-blur-xl hover:bg-violet-600"
        >
          ↑
        </motion.button>
      )}
    </div>
  );
}