"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type TimelineEvent = {
  year: string;
  title: string;
  detail: string;
  era: "birth" | "early" | "resurgence" | "deep-learning" | "transformer" | "mainstream" | "modern" | "future";
};

const timelineData: TimelineEvent[] = [
  { year: "1950", title: "The Turing Test", detail: "Alan Turing proposes the Imitation Game as a test for machine intelligence, asking whether a machine can imitate human conversation well enough to be indistinguishable.", era: "birth" },
  { year: "1956", title: "Dartmouth Conference", detail: "John McCarthy coins 'Artificial Intelligence' at the Dartmouth Summer Research Project, marking the official birth of AI as a formal discipline.", era: "birth" },
  { year: "1957", title: "Perceptron Introduced", detail: "Frank Rosenblatt introduces the Perceptron, the first artificial neural network, sparking early optimism about machine learning.", era: "early" },
  { year: "1966", title: "ELIZA - First Chatbot", detail: "Joseph Weizenbaum creates ELIZA at MIT, the first chatbot that could simulate conversation using pattern matching.", era: "early" },
  { year: "1972", title: "Expert Systems", detail: "MYCIN becomes one of the first expert systems, using rule-based reasoning for medical diagnosis.", era: "early" },
  { year: "1986", title: "Backpropagation Revival", detail: "Geoffrey Hinton and team popularize backpropagation, enabling deeper neural networks and reigniting neural network research.", era: "resurgence" },
  { year: "1997", title: "Deep Blue Beats Kasparov", detail: "IBM's Deep Blue defeats world chess champion Garry Kasparov, demonstrating AI's ability to outperform humans in structured tasks.", era: "resurgence" },
  { year: "2012", title: "AlexNet & Deep Learning", detail: "AlexNet wins ImageNet competition with 85% accuracy, proving convolutional neural networks outperform traditional methods, triggering the deep learning revolution.", era: "deep-learning" },
  { year: "2016", title: "AlphaGo Beats Lee Sedol", detail: "Google DeepMind's AlphaGo defeats world champion Lee Sedol in Go, a game previously thought impossible for AI due to its complexity.", era: "deep-learning" },
  { year: "2017", title: "Transformers Released", detail: "Google publishes 'Attention Is All You Need', introducing the Transformer architecture that powers all modern large language models.", era: "transformer" },
  { year: "2018", title: "BERT & GPT-1", detail: "Google releases BERT and OpenAI releases GPT-1, pioneering pre-trained language models that understand context.", era: "transformer" },
  { year: "2020", title: "GPT-3 Launches", detail: "OpenAI releases GPT-3 with 175 billion parameters, showing emergent capabilities like translation, coding, and creative writing.", era: "mainstream" },
  { year: "2022", title: "ChatGPT Goes Mainstream", detail: "OpenAI releases ChatGPT, reaching 100 million users faster than any technology in history, democratizing AI access.", era: "mainstream" },
  { year: "2023", title: "Multimodal AI Era", detail: "GPT-4, Claude, Gemini, and others debut multimodal capabilities, processing text, images, audio, and code together.", era: "modern" },
  { year: "2024", title: "Reasoning Models", detail: "Claude 3.5 Sonnet, GPT-4o, and others demonstrate advanced reasoning, code generation, and real-time multimodal interaction.", era: "modern" },
  { year: "2025", title: "Agentic AI", detail: "AI agents that can plan, execute multi-step tasks, use tools, and interact with real-world systems become mainstream.", era: "modern" },
  { year: "2026", title: "AGI Discussions", detail: "OpenAI o1, DeepSeek R1, and reasoning models spark intense debate about AGI timelines and superintelligence alignment.", era: "future" },
];

const eraColors: Record<string, string> = {
  birth: "#7c3aed",
  early: "#8b5cf6",
  resurgence: "#a78bfa",
  "deep-learning": "#c084fc",
  transformer: "#06b6d4",
  mainstream: "#22d3ee",
  modern: "#67e8f9",
  future: "#a5f3fc",
};

export default function VerticalTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const [expanded, setExpanded] = useState<number | null>(null);

  useGSAP(() => {
    if (!containerRef.current || !lineRef.current) return;

    const line = lineRef.current;
    const pathLength = line.getTotalLength();

    line.style.strokeDasharray = pathLength.toString();
    line.style.strokeDashoffset = pathLength.toString();

    gsap.to(line, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 70%",
        end: "bottom 70%",
        scrub: 1,
      },
    });

    const nodes = containerRef.current.querySelectorAll(".timeline-node");
    nodes.forEach((node, i) => {
      gsap.fromTo(
        node,
        { opacity: 0, scale: 0 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          delay: i * 0.08,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
          },
        }
      );
    });

    const cards = containerRef.current.querySelectorAll(".timeline-card");
    cards.forEach((card, i) => {
      const direction = i % 2 === 0 ? -50 : 50;
      gsap.fromTo(
        card,
        { opacity: 0, x: direction },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          delay: i * 0.1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 50%",
          },
        }
      );
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative py-8">
      <h2 className="mb-8 text-center text-3xl font-semibold text-white">The Evolution of AI</h2>
      
      <div className="relative mx-auto max-w-6xl">
        <svg className="absolute left-1/2 top-0 h-full w-4 -translate-x-1/2" style={{ zIndex: 1 }}>
          <path
            ref={lineRef}
            d="M 8 0 L 8 10000"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#67e8f9" />
            </linearGradient>
          </defs>
        </svg>

        {timelineData.map((item, idx) => {
          const isExpanded = expanded === idx;
          const isLeft = idx % 2 === 0;
          const color = eraColors[item.era];

          return (
            <div key={item.year} className="timeline-node relative mb-8 flex items-center justify-center">
              <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                  style={{ backgroundColor: color }}
                />
                <span
                  className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-bold text-white shadow-lg"
                  style={{ borderColor: color, backgroundColor: "#0a0a0a" }}
                >
                  {item.year}
                </span>
              </div>

              <div
                className={`timeline-card group relative w-[calc(50%-120px)] ${isLeft ? "mr-auto" : "ml-auto"}`}
                style={{ zIndex: 2 }}
              >
                <div
                  className={`absolute top-1/2 ${isLeft ? "-right-[100px]" : "-left-[100px]"}`}
                  style={{
                    width: "100px",
                    height: "2px",
                    transform: "translateY(-50%)",
                    background: isLeft 
                      ? `linear-gradient(to left, ${color}80, transparent)`
                      : `linear-gradient(to right, ${color}80, transparent)`
                  }}
                />
                <button
                  onClick={() => setExpanded(isExpanded ? null : idx)}
                  className="w-full rounded-2xl border border-violet-400/20 bg-[rgba(20,20,40,.75)] p-4 text-left backdrop-blur-xl transition-all duration-300 hover:border-violet-400/50 hover:bg-[rgba(20,20,40,.95)]"
                  style={{ boxShadow: isExpanded ? `0 0 30px ${color}40` : "none" }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="shrink-0 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white"
                      style={{ backgroundColor: color }}
                    >
                      {item.year}
                    </span>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  </div>
                  
                  <p className={`mt-2 text-sm text-zinc-400 transition-all duration-300 ${isExpanded ? "max-h-40 opacity-100" : "max-h-0 overflow-hidden opacity-0"}`}>
                    {item.detail}
                  </p>

                  <div className={`mt-2 flex items-center gap-2 text-xs transition-all duration-300 ${isExpanded ? "opacity-100" : "opacity-0"}`}>
                    <span style={{ color }}>Click to {isExpanded ? "collapse" : "expand"}</span>
                    <span className="text-zinc-500">{isExpanded ? "▲" : "▼"}</span>
                  </div>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-4">
        {Object.entries(eraColors).slice(0, 4).map(([era, color]) => (
          <div key={era} className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: color }} />
            <span className="text-xs capitalize text-zinc-400">{era.replace("-", " ")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}