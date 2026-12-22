import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/data/i18n";
import { DEPARTMENTS } from "@/data/site";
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
    title: dict.nav.services,
    description: dict.sections.heritageBody,
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "es";
  const dict = getDictionary(locale);

  return (
    <section className="bg-chalk py-14 lg:py-20">
      <div className="editorial-wrap space-y-14">
        <div className="max-w-[60ch] space-y-4">
          <h1 className="font-serif text-[2.4rem] leading-[1.08] text-navy sm:text-[3.2rem]">
            {dict.nav.services}
          </h1>
          <p className="text-base leading-relaxed text-ink-muted">
            {dict.sections.heritageBody}
          </p>
        </div>

        <div className="divide-y divide-rule border-y border-rule">
          {DEPARTMENTS.map((dept, idx) => (
            <article key={dept.id} className="grid gap-6 py-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5 space-y-2">
                <p className="text-xs font-semibold tabular-nums text-navy">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <h2 className="font-serif text-2xl leading-snug text-ink sm:text-[1.85rem]">
                  {dept.title[locale]}
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <p className="max-w-[62ch] text-base leading-relaxed text-ink-muted">
                  {dept.summary[locale]}
                </p>
                <ul className="grid gap-2.5 sm:grid-cols-2 text-sm text-ink">
                  {dept.deliverables.map((d, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" aria-hidden="true" />
                      <span>{d[locale]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="border border-rule bg-stone/60 p-8 sm:p-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl text-navy">{dict.sections.contactTitle}</h2>
            <p className="max-w-[52ch] text-sm text-ink-muted">{dict.sections.contactIntro}</p>
          </div>
          <Link
            href={`/${locale}/contact`}
            className="btn-luxury inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-navy px-7 text-sm font-semibold text-chalk hover:bg-navy-hover"
          >
            {dict.nav.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
