import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/data/i18n";
import { COMPANY, HERITAGE_MILESTONES } from "@/data/site";
import { isValidLocale } from "@/lib/repository";
import type { Locale } from "@/data/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "es";
  const dict = getDictionary(locale);
  return {
    title: dict.sections.heritageTitle,
    description: dict.sections.statementText,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "es";
  const dict = getDictionary(locale);

  return (
    <>
      <section className="bg-chalk py-14 lg:py-20">
        <div className="editorial-wrap grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-medium text-ink-muted">
              {COMPANY.city} · {COMPANY.foundedYear}
            </p>
            <h1 className="font-serif text-[2.4rem] leading-[1.08] text-navy sm:text-[3.2rem]">
              {dict.sections.heritageTitle}
            </h1>
            <p className="max-w-[58ch] text-base leading-relaxed text-ink-muted">
              {dict.sections.statementText}
            </p>
            <p className="max-w-[58ch] text-base leading-relaxed text-ink-muted">
              {dict.sections.heritageBody}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/services`}
                className="btn-luxury inline-flex h-12 items-center rounded-full bg-navy px-6 text-sm font-semibold text-chalk hover:bg-navy-hover"
              >
                {dict.nav.services}
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="btn-luxury inline-flex h-12 items-center rounded-full border border-navy bg-chalk px-6 text-sm font-semibold text-navy hover:bg-navy hover:text-chalk"
              >
                {dict.nav.contact}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="editorial-plate">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone">
                <Image
                  src="/images/hero-coast.webp"
                  alt="Alcossebre Mediterranean coastline"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  quality={72}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy text-chalk py-16 lg:py-24">
        <div className="editorial-wrap grid gap-10 md:grid-cols-3">
          {HERITAGE_MILESTONES.map((m) => (
            <div key={m.year} className="border-t border-rule-dark pt-6 space-y-3">
              <p className="font-serif text-4xl text-azahar tabular-nums">{m.year}</p>
              <h2 className="font-serif text-xl text-chalk">{m.title[locale]}</h2>
              <p className="text-sm leading-relaxed text-chalk/80">{m.text[locale]}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
