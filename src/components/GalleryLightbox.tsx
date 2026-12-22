"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PropertyHeroSlider } from "./PropertyHeroSlider";

interface GalleryLightboxProps {
  images: string[];
  alts: string[];
  title: string;
  excerpt: string;
  areaLabel: string;
  refCode: string;
  viewGalleryLabel: string;
}

export function PropertyGallerySection({
  images,
  alts,
  title,
  excerpt,
  areaLabel,
  refCode,
  viewGalleryLabel,
}: GalleryLightboxProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") setActive((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setActive((i) => (i - 1 + images.length) % images.length);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  function openAt(idx: number) {
    setActive(idx);
    setOpen(true);
  }

  return (
    <>
      <PropertyHeroSlider
        images={images}
        alts={alts}
        title={title}
        excerpt={excerpt}
        areaLabel={areaLabel}
        refCode={refCode}
        viewGalleryLabel={viewGalleryLabel}
        onOpenGallery={openAt}
      />

      {/* Asymmetric 5-photo preview grid */}
      <div className="editorial-wrap mt-10">
        <div className="grid gap-3 md:grid-cols-4 md:grid-rows-2">
          {images.slice(0, 5).map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => openAt(idx)}
              className={`img-frame relative border border-rule text-left ${
                idx === 0 ? "aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto md:min-h-[380px]" : "aspect-[4/3]"
              }`}
              aria-label={`${viewGalleryLabel} ${idx + 1} / ${images.length}`}
            >
              <Image
                src={src}
                alt={alts[idx] ?? title}
                fill
                sizes={idx === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                quality={72}
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Fullscreen Lightbox */}
      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex flex-col bg-navy-deep/95 text-chalk"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            if (Math.abs(delta) > 48) {
              setActive((i) =>
                delta < 0 ? (i + 1) % images.length : (i - 1 + images.length) % images.length,
              );
            }
            touchStartX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-rule-dark">
            <span className="text-sm font-medium tabular-nums">
              {active + 1} / {images.length} — {title}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close gallery"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-chalk/50 text-chalk hover:bg-chalk hover:text-navy"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center px-4 py-6">
            <div className="relative h-full w-full max-w-5xl max-h-[68vh]">
              <Image
                src={images[active]}
                alt={alts[active] ?? title}
                fill
                sizes="90vw"
                quality={80}
                className="object-contain"
              />
            </div>

            {images.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => setActive((i) => (i - 1 + images.length) % images.length)}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-chalk/50 bg-navy-deep/70 text-chalk hover:bg-chalk hover:text-navy"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActive((i) => (i + 1) % images.length)}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-chalk/50 bg-navy-deep/70 text-chalk hover:bg-chalk hover:text-navy"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            ) : null}
          </div>

          {/* Thumbnail strip */}
          <div className="flex gap-2 overflow-x-auto border-t border-rule-dark px-5 py-3 justify-center">
            {images.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(idx)}
                className={`relative h-14 w-20 shrink-0 overflow-hidden border-2 transition-opacity ${
                  idx === active ? "border-azahar opacity-100" : "border-transparent opacity-60 hover:opacity-100"
                }`}
                aria-label={`Image ${idx + 1}`}
              >
                <Image src={src} alt="" fill sizes="80px" quality={66} className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
