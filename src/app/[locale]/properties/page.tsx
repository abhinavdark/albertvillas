import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogueClient } from "@/components/CatalogueClient";
import { getDictionary } from "@/data/i18n";
import { getPropertySummaries, isValidLocale } from "@/lib/repository";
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
    title: dict.catalogue.title,
    description: dict.catalogue.intro,
  };
}

export default async function PropertiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "es";
  const dict = getDictionary(locale);
  const summaries = getPropertySummaries(locale);

  return (
    <section className="bg-chalk py-12 lg:py-16">
      <div className="editorial-wrap space-y-10">
        <div className="max-w-[58ch] space-y-3">
          <h1 className="font-serif text-[2.4rem] leading-[1.08] text-navy sm:text-[3.1rem]">
            {dict.catalogue.title}
          </h1>
          <p className="text-base leading-relaxed text-ink-muted">{dict.catalogue.intro}</p>
        </div>

        <Suspense
          fallback={
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-96 border border-rule bg-stone/50" />
              ))}
            </div>
          }
        >
          <CatalogueClient properties={summaries} locale={locale} dict={dict} />
        </Suspense>
      </div>
    </section>
  );
}
