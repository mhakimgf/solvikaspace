"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Layers, Sparkles, Compass } from "lucide-react";
import { NexusBackdrop } from "@/components/brand/NexusBackdrop";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { servicesData } from "@/data/services";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

const PILLAR_ICONS = [Compass, Layers, Sparkles];

export function AboutPageClient() {
  const { lang } = useLanguage();
  const t = translations[lang].aboutPage;

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-20">
        <NexusBackdrop variant="light" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
            {t.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
            {t.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {t.lead}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-[#0F172A]">
            {t.conceptTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.concepts.map((concept, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Compass;
              return (
                <div
                  key={concept.title}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DBEAFE] bg-white text-[#2563EB]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-[#0F172A]">
                    {concept.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#2563EB] uppercase tracking-wide">
                    {concept.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                    {concept.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-semibold text-[#0F172A]">
                {t.capabilitiesTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B] sm:text-base">
                {t.capabilitiesDesc}
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {servicesData.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}/`}
                  className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#93C5FD] hover:text-[#2563EB]"
                >
                  <span>{srv.title[lang]}</span>
                  <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WorkflowSection />
      <FinalCtaSection />
    </>
  );
}
