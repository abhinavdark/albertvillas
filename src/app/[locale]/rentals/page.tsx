import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { PropertyCard } from "@/components/PropertyCard";
import { EnquiryForm } from "@/components/EnquiryForm";
import { getDictionary } from "@/data/i18n";
import { COMPANY } from "@/data/site";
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
    title: dict.nav.rentals,
    description: dict.sections.rentalsBandBody,
  };
}

export default async function RentalsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "es";
  const dict = getDictionary(locale);
  const rentals = getPropertySummaries(locale).filter((p) => p.category === "rental");

  return (
    <>
      <section className="bg-chalk py-14 lg:py-20 border-b border-rule">
        <div className="editorial-wrap grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="font-serif text-[2.4rem] leading-[1.08] text-navy sm:text-[3.2rem]">
              {dict.sections.rentalsBandTitle}
            </h1>
            <p className="max-w-[60ch] text-base leading-relaxed text-ink-muted">
              {dict.sections.rentalsBandBody}
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-6 border-t border-rule pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
            <div>
              <p className="font-serif text-4xl text-navy tabular-nums">
                {COMPANY.verifiedRentalCounts.alcossebre}
              </p>
              <p className="mt-1 text-xs text-ink-muted">Alcossebre</p>
            </div>
            <div>
              <p className="font-serif text-4xl text-navy tabular-nums">
                {COMPANY.verifiedRentalCounts.peniscola}
              </p>
              <p className="mt-1 text-xs text-ink-muted">Peñíscola</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-chalk py-14 lg:py-20">
        <div className="editorial-wrap space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-2xl text-navy sm:text-3xl">
              {dict.sections.featuredTitle}
            </h2>
            <a
              href={COMPANY.liveRentalsPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw text-sm font-semibold text-navy"
            >
              <span>apartamentos-alcoceber.es</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {rentals.map((p) => (
              <PropertyCard key={p.id} property={p} locale={locale} dict={dict} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-stone/60 py-16 lg:py-24">
        <div className="editorial-wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-serif text-2xl text-navy sm:text-3xl">
              {dict.sections.rentalsBandSecondary}
            </h2>
            <p className="max-w-[44ch] text-base leading-relaxed text-ink-muted">
              {dict.form.pathwayManage}
            </p>
            <div className="pt-2">
              <Link
                href={`/${locale}/services`}
                className="link-draw text-sm font-semibold text-navy"
              >
                {dict.nav.services}
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7 border border-rule bg-chalk p-6 sm:p-8">
            <EnquiryForm dict={dict} defaultPathway="rent" />
          </div>
        </div>
      </section>
    </>
  );
}
