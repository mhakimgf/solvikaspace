"use client";

import React from "react";
import { Compass, Target, Handshake } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

const ICONS = [Compass, Target, Handshake];

export function ValuePropSection() {
  const { lang } = useLanguage();
  const t = translations[lang].valueProp;

  return (
    <section className="border-b border-[#E2E8F0] bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">
              {t.headline}
            </h2>
          </div>
        </FadeIn>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.items.map((item, index) => {
            const Icon = ICONS[index] ?? Compass;
            return (
              <FadeIn key={item.title} delay={0.05 * index}>
                <div className="h-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-colors hover:border-[#BFDBFE] hover:bg-white">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DBEAFE] bg-[#EFF6FF] text-[#2563EB]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
