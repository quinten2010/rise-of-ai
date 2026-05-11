"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (!cursor || !follower) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let followerX = 0;
    let followerY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;
      followerX += (mouseX - followerX) * 0.08;
      followerY += (mouseY - followerY) * 0.08;

      cursor.style.transform = `translate(${cursorX - 8}px, ${cursorY - 8}px)`;
      follower.style.transform = `translate(${followerX - 24}px, ${followerY - 24}px)`;

      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed left-0 top-0 z-[100] h-4 w-4 rounded-full border border-cyan-400 bg-transparent pointer-events-none transition-opacity duration-200"
        style={{ transform: "translate(-8px, -8px)" }}
      />
      <div
        ref={followerRef}
        className="fixed left-0 top-0 z-[99] h-12 w-12 rounded-full border border-cyan-400/50 bg-cyan-400/10 pointer-events-none transition-opacity duration-200"
        style={{ transform: "translate(-24px, -24px)" }}
      />
    </>
  );
}
