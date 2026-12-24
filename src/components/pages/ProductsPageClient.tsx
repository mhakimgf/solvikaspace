"use client";

import React from "react";
import { NexusBackdrop } from "@/components/brand/NexusBackdrop";
import { ProductCard } from "@/components/cards/ProductCard";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { productsData } from "@/data/products";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

export function ProductsPageClient() {
  const { lang } = useLanguage();
  const t = translations[lang].productsSection;

  const note =
    lang === "id"
      ? "Seluruh produk di bawah ini merupakan inisiatif SaaS sekunder SolvikaSpace yang saat ini berada dalam tahap pengembangan dan validasi kebutuhan pengguna. Jika bisnis Anda membutuhkan sistem serupa yang disesuaikan sekarang juga, kami dapat membangunnya sebagai solusi custom."
      : "All modules below represent SolvikaSpace's secondary SaaS initiatives currently in development and early validation. If your business requires these capabilities tailored right now, we can deliver them via custom implementation.";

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
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 rounded-xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-4 text-sm leading-relaxed text-[#1E293B]">
            {note}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {productsData.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
