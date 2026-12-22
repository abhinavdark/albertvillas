"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface CollectionRow {
  id: string;
  label: string;
  subtitle: string;
  count: string;
  href: string;
  image: string;
  imageAlt: string;
}

interface CollectionsIndexProps {
  title: string;
  intro: string;
  items: CollectionRow[];
}

export function CollectionsIndex({ title, intro, items }: CollectionsIndexProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const active = items.find((it) => it.id === activeId) ?? items[0];

  return (
    <section className="border-t border-rule bg-chalk py-20 lg:py-28">
      <div className="editorial-wrap">
        <div className="mb-12 max-w-[54ch]">
          <h2 className="font-serif text-[2rem] leading-[1.1] text-navy sm:text-[2.6rem] lg:text-[3rem]">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">{intro}</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 divide-y divide-rule border-y border-rule">
            {items.map((item) => {
              const selected = item.id === active?.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  className="group flex items-center justify-between gap-4 py-6 transition-colors hover:bg-stone/50 px-2 -mx-2"
                >
                  <div className="min-w-0">
                    <h3
                      className={`font-serif text-xl sm:text-2xl transition-colors ${
                        selected ? "text-navy" : "text-ink group-hover:text-navy"
                      }`}
                    >
                      {item.label}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">{item.subtitle}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <span className="font-serif text-xl tabular-nums text-navy">{item.count}</span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule text-navy transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-chalk">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="hidden lg:block lg:col-span-5">
            {active ? (
              <div className="editorial-plate">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone">
                  <Image
                    src={active.image}
                    alt={active.imageAlt}
                    fill
                    sizes="40vw"
                    quality={72}
                    className="object-cover"
                  />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
