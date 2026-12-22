"use client";

import { useEffect, useRef, useState } from "react";

interface WordHighlightProps {
  text: string;
}

export function WordHighlight({ text }: WordHighlightProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let ticking = false;
    function update() {
      ticking = false;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.85 - rect.top) / (vh * 0.55 + rect.height * 0.4);
      setProgress(Math.max(0.15, Math.min(1, raw)));
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const words = text.split(" ");

  return (
    <p
      ref={containerRef}
      className="font-serif text-[1.65rem] leading-[1.35] text-ink sm:text-[2.2rem] lg:text-[2.75rem] max-w-[34ch]"
    >
      {words.map((word, idx) => {
        const threshold = idx / Math.max(1, words.length - 1);
        const lit = progress >= threshold * 0.88;
        return (
          <span
            key={`${word}-${idx}`}
            style={{ opacity: lit ? 1 : 0.24 }}
            className="transition-opacity duration-300"
          >
            {word}{" "}
          </span>
        );
      })}
    </p>
  );
}
