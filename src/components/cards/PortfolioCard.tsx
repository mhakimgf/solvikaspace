"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";
import { ProjectMockup } from "@/components/portfolio/ProjectMockup";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

interface PortfolioCardProps {
  project: PortfolioItem;
  featuredLayout?: boolean;
}

export function PortfolioCard({
  project,
  featuredLayout = false,
}: PortfolioCardProps) {
  const { lang } = useLanguage();
  const viewLabel = translations[lang].portfolioSection.viewProject;

  if (featuredLayout) {
    return (
      <article className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_4px_20px_rgba(15,23,42,0.04)] transition-all hover:border-[#93C5FD] hover:shadow-[0_12px_32px_rgba(37,99,235,0.08)] lg:grid-cols-12">
        <div className="flex items-center justify-center border-b border-[#E2E8F0] bg-[#F1F5F9] p-6 lg:col-span-6 lg:border-b-0 lg:border-r lg:p-8">
          <div className="w-full max-w-[460px] overflow-hidden rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-[1.015]">
            <ProjectMockup type={project.mockupType} />
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
          <div>
            <span className="inline-flex rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
              {project.category}
            </span>
            <h3 className="mt-4 font-heading text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#2563EB]">
              {project.subtitle[lang]}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
              {project.summary[lang]}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#475569]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#F1F5F9]">
            <Link
              href={`/portfolio/#${project.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
            >
              <span>{viewLabel}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-[0_10px_28px_rgba(37,99,235,0.08)]">
      <div className="border-b border-[#E2E8F0] bg-[#F1F5F9] p-5">
        <div className="overflow-hidden rounded-xl shadow-xs transition-transform duration-300 group-hover:scale-[1.02]">
          <ProjectMockup type={project.mockupType} />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <span className="inline-flex rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-semibold text-[#1D4ED8]">
            {project.category}
          </span>
          <h3 className="mt-3 font-heading text-xl font-bold text-[#0F172A]">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#2563EB]">
            {project.subtitle[lang]}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
            {project.summary[lang]}
          </p>
        </div>

        <div className="mt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#475569]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 border-t border-[#F1F5F9] pt-4">
            <Link
              href={`/portfolio/#${project.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
            >
              <span>{viewLabel}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
