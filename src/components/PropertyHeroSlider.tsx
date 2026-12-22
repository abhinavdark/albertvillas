"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";

interface PropertyHeroSliderProps {
  images: string[];
  alts: string[];
  title: string;
  excerpt: string;
  areaLabel: string;
  refCode: string;
  viewGalleryLabel: string;
  onOpenGallery: (index: number) => void;
}

export function PropertyHeroSlider({
  images,
  alts,
  title,
  excerpt,
  areaLabel,
  refCode,
  viewGalleryLabel,
  onOpenGallery,
}: PropertyHeroSliderProps) {
  const [index, setIndex] = useState(0);
  const total = images.length;

  function prev() {
    setIndex((i) => (i - 1 + total) % total);
  }

  function next() {
    setIndex((i) => (i + 1) % total);
  }

  return (
    <section className="relative w-full bg-navy-deep text-chalk overflow-hidden">
      <div className="relative h-[62vh] min-h-[420px] max-h-[680px] w-full">
        <Image
          src={images[index] ?? images[0]}
          alt={alts[index] ?? title}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={72}
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/35 to-navy-deep/20"
          aria-hidden="true"
        />

        <div className="editorial-wrap absolute inset-x-0 bottom-0 pb-10 pt-16 sm:pb-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[56ch] space-y-3">
              <p className="text-xs font-semibold tracking-[0.04em] text-azahar tabular-nums">
                {areaLabel} · {refCode}
              </p>
              <h1 className="font-serif text-[2rem] leading-[1.08] text-chalk sm:text-[2.75rem] lg:text-[3.25rem]">
                {title}
              </h1>
              <p className="text-sm leading-relaxed text-chalk/90 sm:text-base">{excerpt}</p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenGallery(index)}
                  className="btn-luxury inline-flex h-11 items-center gap-2 rounded-full border border-chalk/60 bg-chalk/15 px-5 text-sm font-medium text-chalk backdrop-blur-sm hover:bg-chalk hover:text-navy"
                >
                  <Images className="h-4 w-4" aria-hidden="true" />
                  <span>{viewGalleryLabel}</span>
                </button>
              </div>
            </div>

            {total > 1 ? (
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium tabular-nums text-chalk/90">
                  {index + 1} / {total}
                </span>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous photograph"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-chalk/60 bg-navy-deep/60 text-chalk hover:bg-chalk hover:text-navy transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photograph"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-chalk/60 bg-navy-deep/60 text-chalk hover:bg-chalk hover:text-navy transition-colors"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
