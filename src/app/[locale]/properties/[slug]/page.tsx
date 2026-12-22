import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, ExternalLink } from "lucide-react";
import { PropertyGallerySection } from "@/components/GalleryLightbox";
import { PropertyCard } from "@/components/PropertyCard";
import { EnquiryForm } from "@/components/EnquiryForm";
import { getDictionary } from "@/data/i18n";
import { COMPANY, LOCALES, SITE_URL } from "@/data/site";
import {
  getAllProperties,
  getPropertyBySlug,
  getRelatedSummaries,
  isValidLocale,
} from "@/lib/repository";
import type { Locale } from "@/data/types";

export function generateStaticParams() {
  const props = getAllProperties();
  return LOCALES.flatMap((locale) => props.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "es";
  const property = getPropertyBySlug(slug);
  if (!property) return {};
  return {
    title: property.title[locale],
    description: property.excerpt[locale],
    openGraph: {
      title: property.title[locale],
      description: property.excerpt[locale],
      images: property.images[0] ? [{ url: property.images[0] }] : undefined,
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isValidLocale(raw)) notFound();
  const locale: Locale = raw;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const dict = getDictionary(locale);
  const related = getRelatedSummaries(slug, locale, 3);

  const priceDisplay = property.nightlyFromEur
    ? `${dict.catalogue.perNightFrom} €${property.nightlyFromEur}`
    : property.salePriceEur
      ? `€${property.salePriceEur.toLocaleString("es-ES")}`
      : dict.catalogue.priceOnRequest;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Albert Villas", item: `${SITE_URL}/${locale}` },
      { "@type": "ListItem", position: 2, name: dict.nav.properties, item: `${SITE_URL}/${locale}/properties` },
      { "@type": "ListItem", position: 3, name: property.title[locale], item: `${SITE_URL}/${locale}/properties/${property.slug}` },
    ],
  };

  const whatsappUrl = `https://wa.me/${COMPANY.phoneWhatsAppRaw}?text=${encodeURIComponent(
    `${property.title[locale]} (${property.ref})`,
  )}`;

  const specs = [
    { label: dict.detail.priceLabel, value: priceDisplay },
    { label: dict.detail.builtAreaLabel, value: property.builtAreaSqm ? `${property.builtAreaSqm} m²` : "—" },
    { label: dict.detail.plotAreaLabel, value: property.plotAreaSqm ? `${property.plotAreaSqm} m²` : "—" },
    { label: dict.detail.bedroomsLabel, value: property.bedrooms !== null ? String(property.bedrooms) : "—" },
    { label: dict.detail.bathroomsLabel, value: property.bathrooms !== null ? String(property.bathrooms) : "—" },
    { label: dict.detail.refLabel, value: property.ref },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="border-b border-rule bg-chalk py-3">
        <div className="editorial-wrap">
          <Link href={`/${locale}/properties`} className="link-draw text-sm font-medium text-navy">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{dict.detail.backToCatalogue}</span>
          </Link>
        </div>
      </div>

      <PropertyGallerySection
        images={property.images}
        alts={property.imageAlts.map((a) => a[locale])}
        title={property.title[locale]}
        excerpt={property.excerpt[locale]}
        areaLabel={property.areaLabel}
        refCode={property.ref}
        viewGalleryLabel={dict.detail.viewGallery}
      />

      {/* 2×3 Architectural Specification Sheet */}
      <section className="bg-chalk py-14 lg:py-20">
        <div className="editorial-wrap">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-12">
              <div className="grid grid-cols-2 border border-rule sm:grid-cols-3">
                {specs.map((s) => (
                  <div key={s.label} className="border-b border-r border-rule p-5 -mb-px -mr-px">
                    <p className="text-xs text-ink-muted">{s.label}</p>
                    <p className="mt-1.5 font-serif text-xl text-navy tabular-nums sm:text-2xl">
                      {s.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-navy/30 bg-stone/70 px-3.5 py-1 text-xs font-medium text-navy">
                  {property.category === "rental" ? dict.badges.rental : dict.badges.sale}
                </span>
                <span className="rounded-full border border-rule px-3.5 py-1 text-xs font-medium text-ink">
                  {dict.propertyTypes[property.type]}
                </span>
                {property.privatePool ? (
                  <span className="rounded-full border border-rule px-3.5 py-1 text-xs font-medium text-ink">
                    {dict.badges.privatePool}
                  </span>
                ) : null}
                {property.beachfront ? (
                  <span className="rounded-full border border-rule px-3.5 py-1 text-xs font-medium text-ink">
                    {dict.badges.beachfront}
                  </span>
                ) : null}
                {property.seaView ? (
                  <span className="rounded-full border border-rule px-3.5 py-1 text-xs font-medium text-ink">
                    {dict.badges.seaView}
                  </span>
                ) : null}
                {property.petFriendly ? (
                  <span className="rounded-full border border-rule px-3.5 py-1 text-xs font-medium text-ink">
                    {dict.badges.petFriendly}
                  </span>
                ) : null}
              </div>

              <div className="space-y-4">
                <h2 className="font-serif text-2xl text-navy sm:text-3xl">
                  {dict.detail.overviewTitle}
                </h2>
                <p className="max-w-[68ch] text-base leading-relaxed text-ink-muted">
                  {property.description[locale]}
                </p>
              </div>

              <div className="space-y-4 border-t border-rule pt-8">
                <h2 className="font-serif text-2xl text-navy sm:text-3xl">
                  {dict.detail.amenitiesTitle}
                </h2>
                <ul className="grid gap-3 sm:grid-cols-2 text-sm text-ink">
                  {property.amenities.map((a, i) => (
                    <li key={i} className="flex items-start gap-2.5 border-b border-rule/70 pb-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" aria-hidden="true" />
                      <span>{a[locale]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-rule pt-8">
                <h2 className="font-serif text-2xl text-navy sm:text-3xl">
                  {dict.detail.locationTitle}
                </h2>
                <p className="max-w-[68ch] text-sm leading-relaxed text-ink-muted">
                  {property.areaLabel}. {dict.detail.locationPrivacyNote}
                </p>
                {property.sourceUrl ? (
                  <div className="pt-2">
                    <a
                      href={property.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-draw text-sm font-semibold text-navy"
                    >
                      <span>apartamentos-alcoceber.es</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </div>
            </div>

            {/* Sticky Enquiry Desk */}
            <aside className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 border border-rule bg-stone/50 p-6 sm:p-8 space-y-5">
                <div>
                  <h2 className="font-serif text-2xl text-navy">{dict.detail.enquiryTitle}</h2>
                  <p className="mt-2 text-sm text-ink-muted">{dict.detail.enquiryIntro}</p>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-navy bg-chalk text-sm font-semibold text-navy hover:bg-navy hover:text-chalk"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{dict.detail.whatsappBtn}</span>
                </a>

                <EnquiryForm
                  dict={dict}
                  defaultPathway={property.category === "rental" ? "rent" : "buy"}
                  prefillSubject={`${property.title[locale]} (${property.ref}) — `}
                  compact
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Homes */}
      {related.length > 0 ? (
        <section className="border-t border-rule bg-stone/50 py-16 lg:py-24">
          <div className="editorial-wrap space-y-8">
            <h2 className="font-serif text-2xl text-navy sm:text-3xl">
              {dict.detail.relatedTitle}
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              {related.map((item) => (
                <PropertyCard key={item.id} property={item} locale={locale} dict={dict} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
