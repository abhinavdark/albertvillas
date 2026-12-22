import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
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
    title: dict.sections.contactTitle,
    description: dict.sections.contactIntro,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "es";
  const dict = getDictionary(locale);

  return (
    <section className="bg-chalk py-14 lg:py-20">
      <div className="editorial-wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h1 className="font-serif text-[2.4rem] leading-[1.08] text-navy sm:text-[3.1rem]">
              {dict.sections.contactTitle}
            </h1>
            <p className="max-w-[46ch] text-base leading-relaxed text-ink-muted">
              {dict.sections.contactIntro}
            </p>
          </div>

          <div className="divide-y divide-rule border-y border-rule text-sm">
            <div className="flex items-start gap-3 py-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
              <div>
                <p className="font-semibold text-navy">{dict.sections.contactOfficeLabel}</p>
                <p className="mt-1 text-ink-muted">{COMPANY.fullAddress}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-4">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-navy">{dict.sections.contactHoursLabel}</p>
                <p className="text-ink-muted">{COMPANY.hours.summer[locale]}</p>
                <p className="text-ink-muted">{COMPANY.hours.winter[locale]}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-4">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-navy">{dict.sections.contactPhoneLabel}</p>
                <p>
                  <a href={COMPANY.phoneOfficeHref} className="link-draw text-ink">
                    {COMPANY.phoneOffice}
                  </a>
                </p>
                <p>
                  <a href={COMPANY.phoneWhatsAppHref} target="_blank" rel="noopener noreferrer" className="link-draw text-ink">
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp {COMPANY.phoneWhatsApp}</span>
                  </a>
                </p>
                <p className="text-xs text-ink-muted">
                  {COMPANY.phoneEmergency} — {dict.sections.contactEmergencyNote}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-4">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
              <div className="space-y-1">
                <p>
                  <a href={`mailto:${COMPANY.emailRentals}`} className="link-draw text-ink">
                    {COMPANY.emailRentals}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${COMPANY.emailSales}`} className="link-draw text-ink">
                    {COMPANY.emailSales}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 border border-rule bg-stone/50 p-6 sm:p-10">
          <EnquiryForm dict={dict} />
        </div>
      </div>
    </section>
  );
}
