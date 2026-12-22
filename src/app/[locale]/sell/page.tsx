import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { getDictionary } from "@/data/i18n";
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
    title: dict.sections.sellTitle,
    description: dict.sections.sellBody,
  };
}

export default async function SellPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "es";
  const dict = getDictionary(locale);

  const steps =
    locale === "es"
      ? [
          { n: "01", title: "Visita y valoración", text: "Revisamos la vivienda en Alcossebre y contrastamos datos reales del entorno." },
          { n: "02", title: "Presentación y difusión", text: "Preparamos ficha clara en cuatro idiomas para compradores nacionales y europeos." },
          { n: "03", title: "Cierre acompañado", text: "Coordinamos reservas, documentación y firma en notaría." },
        ]
      : locale === "de"
        ? [
            { n: "01", title: "Besichtigung & Bewertung", text: "Lokale Einschätzung anhand echter Vergleichswerte in Alcossebre." },
            { n: "02", title: "Präsentation & Vermarktung", text: "Aufbereitung in vier Sprachen für spanische und europäische Käufer." },
            { n: "03", title: "Begleiteter Abschluss", text: "Koordination aller Unterlagen bis zur notariellen Beurkundung." },
          ]
        : locale === "fr"
          ? [
              { n: "01", title: "Visite & estimation", text: "Analyse sur place fondée sur le marché réel d'Alcossebre." },
              { n: "02", title: "Présentation & diffusion", text: "Dossier clair en quatre langues pour acheteurs locaux et européens." },
              { n: "03", title: "Accompagnement final", text: "Suivi administratif et coordination jusqu'au notaire." },
            ]
          : [
              { n: "01", title: "Site visit & valuation", text: "On-site review in Alcossebre anchored in real local comparables." },
              { n: "02", title: "Presentation & reach", text: "Clear four-language dossier for domestic and European buyers." },
              { n: "03", title: "Guided closing", text: "Hands-on coordination of paperwork through notary completion." },
            ];

  return (
    <section className="bg-chalk py-14 lg:py-20">
      <div className="editorial-wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-4">
            <h1 className="font-serif text-[2.4rem] leading-[1.08] text-navy sm:text-[3.1rem]">
              {dict.sections.sellTitle}
            </h1>
            <p className="max-w-[54ch] text-base leading-relaxed text-ink-muted">
              {dict.sections.sellBody}
            </p>
          </div>

          <div className="divide-y divide-rule border-y border-rule">
            {steps.map((s) => (
              <div key={s.n} className="py-6 space-y-1.5">
                <p className="text-xs font-semibold tabular-nums text-navy">{s.n}</p>
                <h2 className="font-serif text-xl text-ink">{s.title}</h2>
                <p className="text-sm leading-relaxed text-ink-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 border border-rule bg-stone/50 p-6 sm:p-10">
          <h2 className="font-serif text-2xl text-navy mb-2">{dict.sections.sellCta}</h2>
          <p className="text-sm text-ink-muted mb-6">{dict.detail.enquiryIntro}</p>
          <EnquiryForm dict={dict} defaultPathway="sell" />
        </div>
      </div>
    </section>
  );
}
