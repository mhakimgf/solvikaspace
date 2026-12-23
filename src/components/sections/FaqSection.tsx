"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homepageFaqs, type FaqItem } from "@/data/faq";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

interface FaqSectionProps {
  items?: FaqItem[];
  compact?: boolean;
}

export function FaqSection({
  items = homepageFaqs,
  compact = false,
}: FaqSectionProps) {
  const { lang } = useLanguage();
  const t = translations[lang].faqSection;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className={`border-t border-[#E2E8F0] bg-white ${
        compact ? "py-14 lg:py-16" : "py-20 lg:py-24"
      }`}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.headline}
          description={t.description}
          align="center"
        />

        <div className="mt-10 divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question.id} className="px-5 py-4 sm:px-7 sm:py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-heading text-base font-semibold text-[#0F172A] sm:text-lg">
                    {item.question[lang]}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#2563EB] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 pr-6 text-sm leading-relaxed text-[#475569] sm:text-base">
                    {item.answer[lang]}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
