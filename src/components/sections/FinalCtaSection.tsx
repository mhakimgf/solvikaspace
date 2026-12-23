"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { NexusBackdrop } from "@/components/brand/NexusBackdrop";
import { buildWhatsAppUrl } from "@/config/site";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

export function FinalCtaSection() {
  const { lang } = useLanguage();
  const t = translations[lang].finalCta;

  const waHref = buildWhatsAppUrl(
    lang === "id"
      ? "Halo SolvikaSpace, saya siap berkonsultasi untuk solusi digital bisnis saya."
      : "Hello SolvikaSpace, I am ready to discuss a digital solution for my business."
  );

  return (
    <section className="relative overflow-hidden bg-[#0F172A] py-20 text-white lg:py-24">
      <div
        className="nexus-grid-dark pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <NexusBackdrop variant="dark" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-blue-500/25 bg-[#172554]/70 px-6 py-12 shadow-[0_20px_50px_rgba(2,6,23,0.4)] backdrop-blur-sm sm:px-12 sm:py-16">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
            {t.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {t.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_6px_22px_rgba(37,99,235,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] sm:text-base"
            >
              <MessageSquare className="h-4 w-4" />
              {t.primaryCta}
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <Link
              href="/contact/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-600 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-[#60A5FA] hover:text-white sm:text-base"
            >
              {t.secondaryCta}
            </Link>
          </div>

          <p className="mt-6 text-xs font-medium tracking-wide text-[#93C5FD]">
            {t.subtext}
          </p>
        </div>
      </div>
    </section>
  );
}
