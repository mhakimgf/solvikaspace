"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { NexusBackdrop } from "@/components/brand/NexusBackdrop";
import { ProjectMockup } from "@/components/portfolio/ProjectMockup";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { portfolioData, type PortfolioCategory } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

const CATEGORIES: Array<"All" | PortfolioCategory> = [
  "All",
  "Information System",
  "Website Development",
  "Custom Software",
  "SEO & GEO",
];

export function PortfolioPageClient() {
  const { lang } = useLanguage();
  const t = translations[lang].portfolioSection;
  const [activeCategory, setActiveCategory] = useState<"All" | PortfolioCategory>(
    "All"
  );

  const filtered =
    activeCategory === "All"
      ? portfolioData
      : portfolioData.filter((p) => p.category === activeCategory);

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
            {t.description}
          </p>

          {/* Filter pills */}
          <div
            role="group"
            aria-label="Filter portfolio by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const selected = activeCategory === cat;
              const label = cat === "All" ? t.allCategory : cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={selected}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                    selected
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : "border border-[#CBD5E1] bg-white text-[#1E293B] hover:bg-[#F1F5F9]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] space-y-10 px-4 sm:px-6 lg:px-8">
          {filtered.map((project) => (
            <article
              key={project.id}
              id={project.id}
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] shadow-xs"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="flex items-center justify-center border-b border-[#E2E8F0] bg-[#F1F5F9] p-6 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-8">
                  <div className="w-full max-w-[440px] overflow-hidden rounded-xl shadow-sm">
                    <ProjectMockup type={project.mockupType} />
                  </div>
                </div>

                <div className="bg-white p-6 sm:p-8 lg:col-span-7">
                  <span className="inline-flex rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                    {project.category}
                  </span>

                  <h2 className="mt-3 font-heading text-2xl font-bold text-[#0F172A] sm:text-3xl">
                    {project.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#2563EB]">
                    {project.subtitle[lang]}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                    {project.summary[lang]}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                      <p className="text-xs font-semibold tracking-wider text-[#0F172A] uppercase">
                        {t.problemLabel}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                        {project.challenge[lang]}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#DBEAFE] bg-[#EFF6FF]/50 p-4">
                      <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase">
                        {t.solutionLabel}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#1E293B] sm:text-sm">
                        {project.solution[lang]}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {project.highlights[lang].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-medium text-[#1E293B] sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F1F5F9] pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#475569]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/contact/?subject=${encodeURIComponent(project.title)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      <span>
                        {lang === "id"
                          ? "Diskusikan Solusi Serupa"
                          : "Discuss Similar Solution"}
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
