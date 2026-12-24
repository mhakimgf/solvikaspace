"use client";

import React from "react";
import { MessageSquare, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { NexusBackdrop } from "@/components/brand/NexusBackdrop";
import { ConsultationForm } from "@/components/contact/ConsultationForm";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

export function ContactPageClient() {
  const { lang } = useLanguage();
  const t = translations[lang].contactPage;

  const directWaUrl = buildWhatsAppUrl(
    lang === "id"
      ? "Halo SolvikaSpace, saya ingin berkonsultasi mengenai kebutuhan digital bisnis saya."
      : "Hello SolvikaSpace, I would like to consult regarding digital solutions for my business."
  );

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 lg:py-20">
        <NexusBackdrop variant="light" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
            {t.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
            {t.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {t.description}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 text-white sm:p-8">
              <h2 className="font-heading text-2xl font-semibold text-white">
                {t.directChannelsTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {t.responseExpectation}
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-blue-500/30 bg-[#172554]/70 p-4 transition-colors hover:border-[#60A5FA]"
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-5 w-5 text-[#60A5FA]" />
                    <div>
                      <p className="text-xs text-slate-300">WhatsApp</p>
                      <p className="font-heading text-base font-semibold text-white">
                        {siteConfig.contact.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#60A5FA]" />
                </a>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-4 transition-colors hover:border-[#60A5FA]"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#60A5FA]" />
                    <div>
                      <p className="text-xs text-slate-300">Email</p>
                      <p className="font-heading text-sm font-semibold text-white break-all sm:text-base">
                        {siteConfig.contact.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#60A5FA]" />
                </a>

                <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/40 p-4 text-sm text-slate-300">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" />
                  <div>
                    <p className="font-medium text-white">
                      {translations[lang].footer.locationLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {translations[lang].footer.locationValue}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
