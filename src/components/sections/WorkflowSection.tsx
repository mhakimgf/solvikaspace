"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

export function WorkflowSection() {
  const { lang } = useLanguage();
  const t = translations[lang].workflow;

  return (
    <section
      id="workflow"
      className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.headline}
          description={t.description}
          align="center"
        />

        <div className="relative mt-14">
          {/* Horizontal connector line on desktop */}
          <div
            className="pointer-events-none absolute top-9 left-8 right-8 hidden h-0.5 bg-[#DBEAFE] lg:block"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps.map((step, index) => (
              <FadeIn key={step.number} delay={0.06 * index}>
                <div className="relative flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                  <div className="flex items-center gap-3">
                    <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F172A] font-heading text-sm font-bold text-white ring-4 ring-[#F8FAFC]">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                        {step.title}
                      </h3>
                      <p className="text-xs font-medium text-[#2563EB]">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
