"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/cards/ProductCard";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { productsData } from "@/data/products";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

export function ProductsSection() {
  const { lang } = useLanguage();
  const t = translations[lang].productsSection;

  return (
    <section
      id="products"
      className="border-t border-[#E2E8F0] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.headline}
            description={t.description}
          />
          <Link
            href="/products/"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9] lg:self-auto"
          >
            {t.viewAll}
            <ArrowRight className="h-4 w-4 text-[#2563EB]" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {productsData.map((product, index) => (
            <FadeIn key={product.id} delay={0.05 * index}>
              <ProductCard product={product} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
