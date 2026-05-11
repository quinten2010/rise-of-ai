"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface GlossaryTerm {
  term: string;
  definition: string;
}

const glossaryTerms: Record<string, string> = {
  "artificial intelligence": "Systems designed to perform tasks that typically require human intelligence, such as reasoning, learning, and problem-solving.",
  "machine learning": "A subset of AI where systems learn from data to improve performance on a task without explicit programming.",
  "deep learning": "Neural networks with multiple layers that can learn complex patterns from large amounts of data.",
  "neural network": "Computing systems inspired by biological neural networks, consisting of interconnected nodes that process information.",
  "generative ai": "AI systems that can create new content like text, images, audio, or code based on training data.",
  "large language model": "AI models trained on vast amounts of text data that can understand and generate human-like language.",
  "transformer": "A neural network architecture that uses attention mechanisms to process sequential data efficiently.",
  "turing test": "A test proposed by Alan Turing to determine if a machine can exhibit intelligent behavior equivalent to or indistinguishable from a human.",
  "natural language processing": "AI technology that enables computers to understand, interpret, and generate human language.",
  "computer vision": "AI field focused on enabling computers to interpret and understand visual information from images and videos.",
};

interface GlossaryTooltipProps {
  children: React.ReactNode;
  term: string;
}

export default function GlossaryTooltip({ children, term }: GlossaryTooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const triggerRef = useRef<HTMLSpanElement>(null);
  const definition = glossaryTerms[term.toLowerCase()];

  if (!definition) return <>{children}</>;

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      setPosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <span
      ref={triggerRef}
      className="relative cursor-help border-b border-dotted border-cyan-400/60 text-cyan-300 transition-colors hover:text-cyan-200"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onMouseMove={handleMouseMove}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.span
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 rounded-lg border border-violet-400/40 bg-[#1a1a2e] p-3 text-sm text-zinc-200 shadow-lg backdrop-blur-xl"
            style={{ pointerEvents: "none" }}
          >
            {definition}
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-4 border-transparent border-t-violet-400/40" />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}