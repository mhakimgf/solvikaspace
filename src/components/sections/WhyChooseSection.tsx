"use client";

import React from "react";
import { Check, Layers3 } from "lucide-react";
import { NexusBackdrop } from "@/components/brand/NexusBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

export function WhyChooseSection() {
  const { lang } = useLanguage();
  const t = translations[lang].whyChoose;

  return (
    <section
      id="why-solvikaspace"
      className="relative overflow-hidden border-y border-[#E2E8F0] bg-white py-20 lg:py-24"
    >
      <NexusBackdrop variant="light" />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Editorial Copy & 5 Key Points */}
        <div className="lg:col-span-7">
          <FadeIn>
            <SectionHeading
              eyebrow={t.eyebrow}
              title={t.headline}
              description={t.description}
            />
          </FadeIn>

          <div className="mt-8 space-y-4">
            {t.points.map((point, index) => (
              <FadeIn key={point.title} delay={0.04 * index}>
                <div className="flex items-start gap-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors hover:border-[#BFDBFE] hover:bg-white">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[#0F172A]">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#64748B]">
                      {point.detail}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Right: Structured Engineering Pillars Card */}
        <div className="lg:col-span-5">
          <FadeIn delay={0.1}>
            <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-7 text-white shadow-[0_18px_42px_rgba(15,23,42,0.16)] sm:p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/30 bg-[#172554] text-[#60A5FA]">
                <Layers3 className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-heading text-2xl font-semibold text-white">
                {t.panelTitle}
              </h3>
              <p className="mt-2 text-sm text-slate-300">{t.panelSubtitle}</p>

              <div className="mt-7 space-y-4">
                {t.pillars.map((pillar, i) => (
                  <div
                    key={pillar.label}
                    className="rounded-xl border border-slate-800 bg-[#172554]/55 p-4"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#2563EB] text-xs font-bold text-white">
                        0{i + 1}
                      </span>
                      <span className="font-heading text-base font-semibold text-[#60A5FA]">
                        {pillar.label}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
