"use client";

import React from "react";
import Link from "next/link";
import {
  Globe,
  Database,
  Code2,
  SearchCheck,
  Workflow,
  Wrench,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import type { ServiceItem, ServiceIconName } from "@/data/services";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

const ICON_MAP: Record<ServiceIconName, React.ComponentType<{ className?: string }>> = {
  Globe,
  Database,
  Code2,
  SearchCheck,
  Workflow,
  Wrench,
};

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { lang } = useLanguage();
  const learnMore = translations[lang].servicesSection.learnMore;
  const Icon = ICON_MAP[service.icon] ?? Globe;

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-[0_10px_28px_rgba(37,99,235,0.08)] sm:p-7">
      <div>
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
          <Icon className="h-6 w-6" />
        </div>

        <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-[#0F172A]">
          {service.title[lang]}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
          {service.shortDesc[lang]}
        </p>

        <ul className="mt-5 space-y-2 border-t border-[#F1F5F9] pt-4">
          {service.highlights[lang].map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-xs font-medium text-[#1E293B] sm:text-sm"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-2">
        <Link
          href={`/services/${service.slug}/`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
        >
          <span>{learnMore}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
