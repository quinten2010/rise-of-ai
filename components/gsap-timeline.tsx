"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Item = { year: string; title: string; detail: string };

export default function GSAPTimeline({ items }: { items: Item[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!trackRef.current) return;

    const track = trackRef.current;
    const items = track.querySelectorAll(".timeline-item");

    items.forEach((item, i) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: i * 0.15,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
        }
      );
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="rounded-[24px] border border-violet-300/30 bg-[rgba(20,20,34,.55)] p-5 shadow-glow backdrop-blur-xl">
      <h2 className="mb-4 text-2xl font-semibold text-white">Timeline</h2>
      <div ref={trackRef} className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {items.map((item, idx) => (
          <motion.div
            key={item.year + item.title}
            className="timeline-item min-w-[200px] flex-shrink-0 rounded-2xl border border-violet-400/20 bg-black/35 p-4 transition-all duration-300 hover:border-violet-400/50 hover:bg-black/50"
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">{item.year}</p>
            <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
            <p className="mt-2 text-sm text-zinc-300">{item.detail}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}