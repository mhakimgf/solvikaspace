"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Check } from "lucide-react";
import { DigitalNexusVisual } from "@/components/brand/DigitalNexusVisual";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

export function HeroSection() {
  const { lang } = useLanguage();
  const t = translations[lang].hero;

  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 sm:py-20 lg:py-24">
      {/* Subtle architectural grid background */}
      <div
        className="nexus-grid-bg pointer-events-none absolute inset-0 opacity-65"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/70 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-6">
          <FadeIn>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] text-[#1D4ED8] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              {t.eyebrow}
            </p>
          </FadeIn>

          <FadeIn delay={0.05}>
            <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[56px] lg:leading-[1.09]">
              {t.headline}
            </h1>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              {t.description}
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:text-base"
              >
                {t.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#services"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#94A3B8] hover:bg-[#F1F5F9] sm:text-base"
              >
                {t.secondaryCta}
                <ChevronRight className="h-4 w-4 text-[#64748B]" />
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-[#E2E8F0] pt-6 text-xs font-medium text-[#475569] sm:text-sm">
              {t.badges.map((badge) => (
                <li key={badge} className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#2563EB]" />
                  <span>{badge}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        {/* Right Column: Digital Nexus Key Visual */}
        <div className="lg:col-span-6">
          <FadeIn delay={0.12}>
            <DigitalNexusVisual
              previewLabel={t.previewLabel}
              previewTitle={t.previewTitle}
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
