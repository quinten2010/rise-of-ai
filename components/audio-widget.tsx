"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AudioWidget() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed bottom-6 right-20 z-50"
    >
      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex h-12 items-center gap-2 rounded-full border border-violet-400/40 bg-[#1a1a2e] px-4 py-2 shadow-lg backdrop-blur-xl"
      >
        <span className="text-lg">🔊</span>
        <span className="text-sm font-medium text-white">Listen</span>
      </motion.button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-14 right-0 w-64 rounded-xl border border-violet-400/40 bg-[#12121c] p-4 shadow-xl backdrop-blur-xl"
          >
            <p className="mb-3 text-sm text-zinc-300">Listen to this page</p>
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-white hover:bg-violet-500"
              >
                {isPlaying ? "⏸" : "▶"}
              </button>
              <div className="flex-1">
                <div className="h-1.5 w-full rounded-full bg-zinc-700">
                  <div
                    className="h-1.5 rounded-full bg-cyan-400"
                    style={{ width: isPlaying ? "35%" : "0%" }}
                  />
                </div>
                <p className="mt-1 text-xs text-zinc-500">0:35 / 1:42</p>
              </div>
            </div>
            <p className="mt-2 text-xs text-zinc-500">Audio generation coming soon</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}