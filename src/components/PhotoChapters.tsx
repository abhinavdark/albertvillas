"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { AreaEnclave, Locale } from "@/data/types";

interface PhotoChaptersProps {
  enclaves: AreaEnclave[];
  locale: Locale;
  title: string;
  intro: string;
  viewLabel: string;
}

export function PhotoChapters({ enclaves, locale, title, intro, viewLabel }: PhotoChaptersProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const refs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 },
    );

    for (const el of refs.current) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const current = enclaves[activeIndex] ?? enclaves[0];

  return (
    <section className="border-t border-rule bg-stone/60 py-20 lg:py-28">
      <div className="editorial-wrap">
        <div className="mb-14 flex flex-col gap-4 border-b border-rule pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[54ch]">
            <h2 className="font-serif text-[2rem] leading-[1.1] text-navy sm:text-[2.6rem] lg:text-[3rem]">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">{intro}</p>
          </div>
          <p className="text-sm font-medium text-navy tabular-nums">
            {String(activeIndex + 1).padStart(2, "0")} / {String(enclaves.length).padStart(2, "0")}
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Sticky photo plate on desktop */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-rule bg-stone">
              {enclaves.map((enc, idx) => (
                <Image
                  key={enc.id}
                  src={enc.image}
                  alt={enc.imageAlt[locale]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  quality={72}
                  className={`object-cover transition-opacity duration-500 ${
                    idx === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                />
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-rule pt-3 text-sm">
              <span className="font-medium text-navy">{current.name}</span>
              <span className="text-ink-muted">{current.distanceNote[locale]}</span>
            </div>
          </div>

          {/* Scrollable editorial chapters */}
          <div className="lg:col-span-5 divide-y divide-rule">
            {enclaves.map((enc, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={enc.id}
                  data-index={idx}
                  ref={(el) => {
                    refs.current[idx] = el;
                  }}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer py-8 first:pt-0 lg:py-12 transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-65 hover:opacity-90"
                  }`}
                >
                  <p className="text-xs font-semibold tabular-nums text-navy">
                    {String(idx + 1).padStart(2, "0")} — {enc.name}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl leading-snug text-ink sm:text-[1.75rem]">
                    {enc.title[locale]}
                  </h3>
                  <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-ink-muted sm:text-base">
                    {enc.summary[locale]}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm text-ink">
                    {enc.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-navy" aria-hidden="true" />
                        <span>{h[locale]}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5">
                    <Link
                      href={`/${locale}/properties?area=${enc.id === "peniscola" ? "all" : enc.id}`}
                      className="link-draw text-sm font-semibold text-navy"
                    >
                      <span>{viewLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
