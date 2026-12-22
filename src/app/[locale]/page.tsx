import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { HeroSearchBar } from "@/components/HeroSearchBar";
import { PropertyCard } from "@/components/PropertyCard";
import { PhotoChapters } from "@/components/PhotoChapters";
import { CollectionsIndex, type CollectionRow } from "@/components/CollectionsIndex";
import { WordHighlight } from "@/components/WordHighlight";
import { getDictionary } from "@/data/i18n";
import { COMPANY, ENCLAVES, HERITAGE_MILESTONES } from "@/data/site";
import { getFeaturedSummaries, getTypeCounts, isValidLocale } from "@/lib/repository";
import type { Locale } from "@/data/types";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "es";
  const dict = getDictionary(locale);
  const featured = getFeaturedSummaries(locale);
  const counts = getTypeCounts();

  const leadProperty = featured[0];
  const diptych = featured.slice(1, 3);
  const triptych = featured.slice(3, 6);

  const collections: CollectionRow[] = [
    {
      id: "villas",
      label: dict.propertyTypes.villa,
      subtitle:
        locale === "es"
          ? "Chalets independientes con jardín y piscina privada"
          : locale === "de"
            ? "Freistehende Villen mit Garten und eigenem Pool"
            : locale === "fr"
              ? "Villas indépendantes avec jardin et piscine privée"
              : "Detached villas with private gardens and swimming pools",
      count: String(counts.villa).padStart(2, "0"),
      href: `/${locale}/properties?type=villa`,
      image: "/images/733265-1.webp",
      imageAlt: "Zen Garden Villa Alcossebre",
    },
    {
      id: "penthouses",
      label: dict.propertyTypes.penthouse,
      subtitle:
        locale === "es"
          ? "Áticos dúplex y terrazas abiertas al Mediterráneo"
          : locale === "de"
            ? "Duplex-Penthouses mit offenen Meerblick-Terrassen"
            : locale === "fr"
              ? "Penthouses duplex et terrasses face à la mer"
              : "Duplex penthouses with open sea-facing terraces",
      count: String(counts.penthouse).padStart(2, "0"),
      href: `/${locale}/properties?type=penthouse`,
      image: "/images/527909-1.webp",
      imageAlt: "Alcossebre Village II duplex penthouse",
    },
    {
      id: "apartments",
      label: dict.propertyTypes.apartment,
      subtitle:
        locale === "es"
          ? "Apartamentos en primera línea y complejos residenciales"
          : locale === "de"
            ? "Apartments in erster Reihe und ruhigen Anlagen"
            : locale === "fr"
              ? "Appartements en front de mer et résidences calmes"
              : "Frontline beach apartments and calm residential homes",
      count: String(counts.apartment).padStart(2, "0"),
      href: `/${locale}/properties?type=apartment`,
      image: "/images/425499-1.webp",
      imageAlt: "Playa Romana frontline apartment",
    },
    {
      id: "rentals",
      label: dict.nav.rentals,
      subtitle:
        locale === "es"
          ? "72 alojamientos publicados en Alcossebre y Peñíscola"
          : locale === "de"
            ? "72 aktive Objekte in Alcossebre und Peñíscola"
            : locale === "fr"
              ? "72 hébergements actifs à Alcossebre et Peñíscola"
              : "72 active holiday stays across Alcossebre & Peñíscola",
      count: String(COMPANY.verifiedRentalCounts.totalActiveRentals),
      href: `/${locale}/rentals`,
      image: "/images/63685-1.webp",
      imageAlt: "Private pool villa in Alcossebre",
    },
  ];

  return (
    <>
      {/* 1. HERO SPREAD — Above the Fold */}
      <section className="bg-chalk pt-8 pb-12 lg:pt-12 lg:pb-16">
        <div className="editorial-wrap">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-5 space-y-6">
              <p className="text-sm font-medium text-ink-muted">
                {dict.hero.locationLine}
              </p>

              <h1 className="font-serif text-[2.05rem] min-[380px]:text-[2.55rem] leading-[1.04] text-navy sm:text-[3.5rem] lg:text-[3.85rem] xl:text-[4.3rem] break-words">
                <span className="hero-mask-line">
                  <span className="hero-mask-word">{dict.hero.headlineLine1}</span>
                </span>
                <span className="hero-mask-line">
                  <span className="hero-mask-word hero-mask-delay-1">{dict.hero.headlineLine2}</span>
                </span>
                <span className="hero-mask-line">
                  <span className="hero-mask-word hero-mask-delay-2">{dict.hero.headlineLine3}</span>
                </span>
              </h1>

              <p className="hero-fade-up max-w-[44ch] text-base leading-relaxed text-ink-muted sm:text-[1.05rem]">
                {dict.hero.positioning}
              </p>

              <div className="hero-fade-up flex flex-wrap gap-3 pt-1">
                <Link
                  href={`/${locale}/properties`}
                  className="btn-luxury inline-flex h-12 items-center rounded-full bg-navy px-6 text-sm font-semibold text-chalk hover:bg-navy-hover"
                >
                  {dict.hero.ctaPrimary}
                </Link>
                <Link
                  href={`/${locale}/contact`}
                  className="btn-luxury inline-flex h-12 items-center rounded-full border border-navy bg-chalk px-6 text-sm font-semibold text-navy hover:bg-navy hover:text-chalk"
                >
                  {dict.hero.ctaSecondary}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[3/2] w-full overflow-hidden border border-rule bg-stone">
                <Image
                  src="/images/hero-coast.webp"
                  alt="Alcossebre coastal pools, palm trees, and Mediterranean horizon"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  quality={72}
                  className="object-cover hero-media-settle"
                />
              </div>
            </div>
          </div>

          {/* Secondary Row: Monumental Verified Numerals + Search Bar */}
          <div className="mt-10 grid gap-8 border-t border-rule pt-8 lg:grid-cols-12 lg:items-end">
            <div className="grid grid-cols-3 gap-6 lg:col-span-5">
              <div>
                <p className="font-serif text-3xl text-navy tabular-nums sm:text-4xl">
                  {COMPANY.verifiedRentalCounts.totalActiveRentals}
                </p>
                <p className="mt-1 text-xs leading-snug text-ink-muted">
                  {dict.hero.statRentalsLabel}
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-navy tabular-nums sm:text-4xl">
                  {COMPANY.yearsActive}
                </p>
                <p className="mt-1 text-xs leading-snug text-ink-muted">
                  {dict.hero.statYearsLabel}
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-navy tabular-nums sm:text-4xl">
                  6
                </p>
                <p className="mt-1 text-xs leading-snug text-ink-muted">
                  {dict.hero.statDeptsLabel}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeroSearchBar locale={locale} dict={dict} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED EDITORIAL FOLIO — Lead Plate + Diptych + Triptych */}
      <section className="border-t border-rule bg-chalk py-20 lg:py-28">
        <div className="editorial-wrap">
          <div className="mb-12 flex flex-col gap-5 border-b border-rule pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-[54ch]">
              <h2 className="font-serif text-[2rem] leading-[1.1] text-navy sm:text-[2.6rem] lg:text-[3rem]">
                {dict.sections.featuredTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {dict.sections.featuredIntro}
              </p>
            </div>
            <Link
              href={`/${locale}/properties`}
              className="link-draw shrink-0 text-sm font-semibold text-navy"
            >
              <span>{dict.sections.featuredCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Focal lead plate */}
          {leadProperty ? (
            <div className="editorial-plate mb-10">
              <Link
                href={`/${locale}/properties/${leadProperty.slug}`}
                className="group grid gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="img-frame relative aspect-[4/3] w-full lg:col-span-7 lg:aspect-[16/10]">
                  <Image
                    src={leadProperty.coverImage}
                    alt={leadProperty.coverAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    quality={72}
                    className="object-cover"
                  />
                </div>
                <div className="lg:col-span-5 space-y-4 p-2 lg:p-6">
                  <div className="flex items-center justify-between gap-3 text-xs text-ink-muted">
                    <span>{leadProperty.areaLabel}</span>
                    <span className="tabular-nums font-medium">{leadProperty.ref}</span>
                  </div>
                  <h3 className="font-serif text-2xl leading-tight text-ink group-hover:text-navy transition-colors sm:text-3xl lg:text-[2.2rem]">
                    {leadProperty.title}
                  </h3>
                  <p className="max-w-[44ch] text-sm leading-relaxed text-ink-muted sm:text-base">
                    {leadProperty.excerpt}
                  </p>
                  <div className="grid grid-cols-3 gap-4 border-y border-rule py-4 text-sm">
                    <div>
                      <span className="block text-xs text-ink-muted">{dict.detail.bedroomsLabel}</span>
                      <span className="font-serif text-lg text-navy tabular-nums">
                        {leadProperty.bedrooms ?? "—"}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-ink-muted">{dict.detail.builtAreaLabel}</span>
                      <span className="font-serif text-lg text-navy tabular-nums">
                        {leadProperty.builtAreaSqm ? `${leadProperty.builtAreaSqm} m²` : "—"}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-ink-muted">{dict.detail.priceLabel}</span>
                      <span className="font-serif text-lg text-navy tabular-nums">
                        {leadProperty.nightlyFromEur
                          ? `€${leadProperty.nightlyFromEur}`
                          : dict.catalogue.priceOnRequest}
                      </span>
                    </div>
                  </div>
                  <span className="link-draw text-sm font-semibold text-navy">
                    <span>{dict.detail.viewGallery}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>
          ) : null}

          {/* Wide diptych */}
          {diptych.length > 0 ? (
            <div className="mb-10 grid gap-8 md:grid-cols-2">
              {diptych.map((prop) => (
                <PropertyCard key={prop.id} property={prop} locale={locale} dict={dict} aspect="wide" />
              ))}
            </div>
          ) : null}

          {/* Tall portrait triptych */}
          {triptych.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-3">
              {triptych.map((prop) => (
                <PropertyCard key={prop.id} property={prop} locale={locale} dict={dict} aspect="portrait" />
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* 3. COSTA AZAHAR ENCLAVES — PhotoChapters scroll moment */}
      <PhotoChapters
        enclaves={ENCLAVES}
        locale={locale}
        title={dict.sections.enclavesTitle}
        intro={dict.sections.enclavesIntro}
        viewLabel={dict.nav.properties}
      />

      {/* 4. PROPERTY COLLECTIONS — Interactive hover index */}
      <CollectionsIndex
        title={dict.sections.collectionsTitle}
        intro={dict.sections.collectionsIntro}
        items={collections}
      />

      {/* 5. HOLIDAY RENTALS & OWNER MANAGEMENT */}
      <section className="border-t border-rule bg-stone/60 py-20 lg:py-28">
        <div className="editorial-wrap">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-serif text-[2rem] leading-[1.1] text-navy sm:text-[2.6rem] lg:text-[3rem]">
                {dict.sections.rentalsBandTitle}
              </h2>
              <p className="max-w-[54ch] text-base leading-relaxed text-ink-muted">
                {dict.sections.rentalsBandBody}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/${locale}/rentals`}
                  className="btn-luxury inline-flex h-12 items-center rounded-full bg-navy px-6 text-sm font-semibold text-chalk hover:bg-navy-hover"
                >
                  {dict.sections.rentalsBandCta}
                </Link>
                <Link
                  href={`/${locale}/services`}
                  className="btn-luxury inline-flex h-12 items-center rounded-full border border-navy bg-chalk px-6 text-sm font-semibold text-navy hover:bg-navy hover:text-chalk"
                >
                  {dict.sections.rentalsBandSecondary}
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="img-frame relative aspect-[4/5] border border-rule">
                <Image
                  src="/images/494337-1.webp"
                  alt="Roquer Martí seafront terrace"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  quality={72}
                  className="object-cover"
                />
              </div>
              <div className="img-frame relative aspect-[4/5] border border-rule mt-8">
                <Image
                  src="/images/522006-1.webp"
                  alt="Oasis Mediterráneo apartment"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  quality={72}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WORD HIGHLIGHT STATEMENT + DARK HERITAGE BAND */}
      <section className="border-t border-rule bg-chalk py-20 lg:py-28">
        <div className="editorial-wrap">
          <WordHighlight text={dict.sections.statementText} />
        </div>
      </section>

      <section className="bg-navy text-chalk py-20 lg:py-28">
        <div className="editorial-wrap">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start border-b border-rule-dark pb-12">
            <div className="lg:col-span-6">
              <h2 className="font-serif text-[2rem] leading-[1.1] text-chalk sm:text-[2.6rem] lg:text-[3rem]">
                {dict.sections.heritageTitle}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="max-w-[54ch] text-base leading-relaxed text-chalk/85">
                {dict.sections.heritageBody}
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {HERITAGE_MILESTONES.map((m) => (
              <div key={m.year} className="space-y-3 border-t border-rule-dark pt-6">
                <p className="font-serif text-4xl text-azahar tabular-nums">{m.year}</p>
                <h3 className="font-serif text-xl text-chalk">{m.title[locale]}</h3>
                <p className="text-sm leading-relaxed text-chalk/80">{m.text[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SELLING CALLOUT + OFFICE CONTACT CARD */}
      <section className="bg-chalk py-20 lg:py-28">
        <div className="editorial-wrap">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 flex flex-col justify-between border border-rule bg-stone/60 p-8 sm:p-10">
              <div className="space-y-4">
                <h2 className="font-serif text-[1.9rem] leading-tight text-navy sm:text-[2.3rem]">
                  {dict.sections.sellTitle}
                </h2>
                <p className="max-w-[46ch] text-base leading-relaxed text-ink-muted">
                  {dict.sections.sellBody}
                </p>
              </div>
              <div className="pt-8">
                <Link
                  href={`/${locale}/sell`}
                  className="btn-luxury inline-flex h-12 items-center rounded-full bg-navy px-6 text-sm font-semibold text-chalk hover:bg-navy-hover"
                >
                  {dict.sections.sellCta}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 border border-rule bg-chalk p-8 sm:p-10 space-y-6">
              <div>
                <h2 className="font-serif text-[1.9rem] leading-tight text-navy sm:text-[2.3rem]">
                  {dict.sections.contactTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {dict.sections.contactIntro}
                </p>
              </div>

              <div className="divide-y divide-rule border-t border-rule text-sm">
                <div className="flex items-start gap-3 py-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                  <span>{COMPANY.fullAddress}</span>
                </div>
                <div className="flex items-start gap-3 py-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                  <div className="space-y-1 text-ink-muted">
                    <p>{COMPANY.hours.summer[locale]}</p>
                    <p>{COMPANY.hours.winter[locale]}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3.5">
                  <a href={COMPANY.phoneOfficeHref} className="link-draw font-medium text-navy">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{COMPANY.phoneOffice}</span>
                  </a>
                  <a
                    href={COMPANY.phoneWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw font-medium text-navy"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a href={`mailto:${COMPANY.emailRentals}`} className="link-draw font-medium text-navy">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{COMPANY.emailRentals}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
