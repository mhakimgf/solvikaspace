"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
} from "lucide-react";
import { NexusBackdrop } from "@/components/brand/NexusBackdrop";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildWhatsAppUrl } from "@/config/site";
import { servicesData, type ServiceItem } from "@/data/services";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface ServiceDetailClientProps {
  service: ServiceItem;
}

export function ServiceDetailClient({ service }: ServiceDetailClientProps) {
  const { lang } = useLanguage();

  const otherServices = servicesData.filter((s) => s.slug !== service.slug);

  const waHref = buildWhatsAppUrl(
    lang === "id"
      ? `Halo SolvikaSpace, saya ingin berkonsultasi mengenai layanan ${service.title.id}.`
      : `Hello SolvikaSpace, I would like to discuss ${service.title.en} for my business.`
  );

  const copy =
    lang === "id"
      ? {
          back: "Semua Layanan",
          eyebrow: "DETAIL LAYANAN SOLVIKASPACE",
          ctaPrimary: "Konsultasi Layanan Ini",
          ctaForm: "Isi Form Kebutuhan",
          problemsTitle: "Masalah yang Kami Bantu Selesaikan",
          deliverablesTitle: "Apa yang Anda Dapatkan",
          scopeTitle: "Cakupan Utama",
          otherTitle: "Layanan Terkait Lainnya",
        }
      : {
          back: "All Services",
          eyebrow: "SOLVIKASPACE SERVICE DETAIL",
          ctaPrimary: "Discuss This Service",
          ctaForm: "Fill Project Brief",
          problemsTitle: "Problems We Solve",
          deliverablesTitle: "Key Deliverables",
          scopeTitle: "Core Scope",
          otherTitle: "Explore Other Services",
        };

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 lg:py-20">
        <NexusBackdrop variant="light" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Link
            href="/services/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8]"
          >
            <ArrowLeft className="h-4 w-4" />
            {copy.back}
          </Link>

          <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
            {copy.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
            {service.title[lang]}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {service.overview[lang]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1D4ED8]"
            >
              {copy.ctaPrimary}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href={`/contact/?service=${encodeURIComponent(service.title[lang])}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
            >
              {copy.ctaForm}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          {/* Core highlights */}
          <div className="rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-heading text-xl font-semibold text-[#0F172A]">
              <Layers className="h-5 w-5 text-[#2563EB]" />
              {copy.scopeTitle}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {service.highlights[lang].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-[#DBEAFE] bg-white px-4 py-3 text-sm font-semibold text-[#0F172A]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Problems Solved */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-heading text-xl font-semibold text-[#0F172A]">
                <AlertTriangle className="h-5 w-5 text-[#2563EB]" />
                {copy.problemsTitle}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {service.problemsSolved[lang].map((prob) => (
                  <li
                    key={prob}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#475569] sm:text-base"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                    <span>{prob}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
              <h2 className="flex items-center gap-2 font-heading text-xl font-semibold text-[#0F172A]">
                <CheckCircle2 className="h-5 w-5 text-[#2563EB]" />
                {copy.deliverablesTitle}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {service.deliverables[lang].map((del) => (
                  <li
                    key={del}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#1E293B] sm:text-base"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Other Services */}
          <div className="mt-16 border-t border-[#E2E8F0] pt-12">
            <h2 className="font-heading text-2xl font-semibold text-[#0F172A]">
              {copy.otherTitle}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}/`}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-colors hover:border-[#93C5FD] hover:bg-white"
                >
                  <h3 className="font-heading text-base font-semibold text-[#0F172A]">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                    {item.shortDesc[lang]}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {service.faqs.length > 0 && <FaqSection items={service.faqs} compact />}
      <FinalCtaSection />
    </>
  );
}
