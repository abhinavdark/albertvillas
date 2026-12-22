import type { ReactNode } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getDictionary } from "@/data/i18n";
import { COMPANY, LOCALES, LOCALE_LABELS, SITE_URL } from "@/data/site";
import { getStaticLocaleParams, isValidLocale } from "@/lib/repository";
import type { Locale } from "@/data/types";

const prata = localFont({
  src: "../fonts/prata-latin.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-prata",
});

const jakarta = localFont({
  src: [
    { path: "../fonts/plus-jakarta-sans-latin.woff2", weight: "400 700", style: "normal" },
    { path: "../fonts/plus-jakarta-sans-latin-ext.woff2", weight: "400 700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-jakarta",
});

export function generateStaticParams() {
  return getStaticLocaleParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "es";
  const dict = getDictionary(locale);

  const titles: Record<Locale, string> = {
    es: "Albert Villas — Inmobiliaria y Alquiler Vacacional en Alcossebre desde 1980",
    en: "Albert Villas — Real Estate & Holiday Rentals in Alcossebre since 1980",
    de: "Albert Villas — Immobilien & Ferienvermietung in Alcossebre seit 1980",
    fr: "Albert Villas — Immobilier & Locations à Alcossebre depuis 1980",
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: titles[locale],
      template: "%s | Albert Villas Alcossebre",
    },
    description: dict.hero.positioning,
    openGraph: {
      type: "website",
      locale: LOCALE_LABELS[locale].ogLocale,
      siteName: COMPANY.name,
      title: titles[locale],
      description: dict.hero.positioning,
      images: [{ url: "/images/hero-coast.webp", width: 1536, height: 1024, alt: "Alcossebre — Costa Azahar" }],
    },
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(LOCALES.map((loc) => [loc, `/${loc}`])),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isValidLocale(raw)) {
    notFound();
  }
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  const agentJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    url: `${SITE_URL}/${locale}`,
    foundingDate: "1980",
    telephone: COMPANY.phoneOffice,
    email: COMPANY.emailRentals,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.addressStreet,
      postalCode: COMPANY.postalCode,
      addressLocality: COMPANY.city,
      addressRegion: COMPANY.province,
      addressCountry: "ES",
    },
    sameAs: [COMPANY.social.instagram, COMPANY.social.facebook, COMPANY.social.youtube],
  };

  return (
    <html lang={LOCALE_LABELS[locale].htmlLang} className={`${prata.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-chalk text-ink font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-navy focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-chalk"
        >
          {locale === "es"
            ? "Saltar al contenido principal"
            : locale === "de"
              ? "Zum Hauptinhalt springen"
              : locale === "fr"
                ? "Aller au contenu principal"
                : "Skip to main content"}
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(agentJsonLd) }}
        />

        <Header locale={locale} dict={dict} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
