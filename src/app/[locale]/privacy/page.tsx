import type { Metadata } from "next";
import { getDictionary } from "@/data/i18n";
import { COMPANY } from "@/data/site";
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
    title: dict.footer.privacyLink,
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "es";
  const dict = getDictionary(locale);

  return (
    <section className="bg-chalk py-14 lg:py-20">
      <div className="editorial-wrap max-w-[74ch] space-y-8">
        <h1 className="font-serif text-[2.2rem] leading-[1.1] text-navy sm:text-[2.9rem]">
          {dict.footer.privacyLink}
        </h1>

        <div className="space-y-4 text-base leading-relaxed text-ink-muted">
          <p>
            <strong className="text-ink">{COMPANY.legalName}</strong> — {COMPANY.fullAddress}.
          </p>
          <p>
            {locale === "es"
              ? "En cumplimiento del Reglamento General de Protección de Datos (RGPD UE 2016/679), los datos facilitados mediante correo electrónico, teléfono o WhatsApp se tratan exclusivamente para atender su consulta inmobiliaria o reserva de alquiler vacacional."
              : locale === "de"
                ? "Gemäß der Datenschutz-Grundverordnung (DSGVO EU 2016/679) werden personenbezogene Daten ausschließlich zur Bearbeitung Ihrer Immobilien- oder Ferienmiet-Anfrage verarbeitet."
                : locale === "fr"
                  ? "Conformément au Règlement Général sur la Protection des Données (RGPD UE 2016/679), les données transmises servent uniquement à répondre à votre demande immobilière ou de location."
                  : "In accordance with the General Data Protection Regulation (GDPR EU 2016/679), any information shared by email, phone, or WhatsApp is used strictly to respond to your property or holiday-rental enquiry."}
          </p>
          <p>
            {locale === "es"
              ? "Este prototipo no almacena datos personales en servidores propios ni utiliza cookies publicitarias de terceros."
              : locale === "de"
                ? "Diese Website speichert keine personenbezogenen Daten auf eigenen Servern und verwendet keine Werbe-Cookies von Drittanbietern."
                : locale === "fr"
                  ? "Ce site ne stocke aucune donnée personnelle sur un serveur tiers et n'utilise pas de cookies publicitaires."
                  : "This site does not store personal data on a CRM server or deploy third-party advertising cookies."}
          </p>
          <p>
            {COMPANY.emailSales} · {COMPANY.emailRentals} · {COMPANY.phoneOffice}
          </p>
        </div>
      </div>
    </section>
  );
}
