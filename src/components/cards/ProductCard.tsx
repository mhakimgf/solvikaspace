"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Boxes, Receipt, ClipboardCheck, Zap } from "lucide-react";
import type { ProductItem } from "@/data/products";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

const PRODUCT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "solvika-stock": Boxes,
  "solvika-pos": Receipt,
  "solvika-ops": ClipboardCheck,
  "solvika-flow": Zap,
};

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const { lang } = useLanguage();
  const ctaLabel = translations[lang].productsSection.exploreCta;
  const Icon = PRODUCT_ICONS[product.id] ?? Boxes;

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-all hover:border-[#93C5FD] hover:bg-white hover:shadow-[0_8px_24px_rgba(37,99,235,0.06)]">
      <div>
        {/* Minimal product visual header */}
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DBEAFE] bg-white text-[#2563EB]">
            <Icon className="h-5 w-5" />
          </div>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              product.status === "In Development"
                ? "border border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]"
                : "border border-[#E2E8F0] bg-white text-[#475569]"
            }`}
          >
            {product.statusLabel[lang]}
          </span>
        </div>

        <p className="mt-4 text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
          {product.category[lang]}
        </p>
        <h3 className="mt-1 font-heading text-xl font-bold text-[#0F172A]">
          {product.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
          {product.shortDesc[lang]}
        </p>

        <ul className="mt-4 space-y-1.5 border-t border-[#E2E8F0] pt-4 text-xs text-[#475569]">
          {product.capabilities[lang].map((cap) => (
            <li key={cap} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              <span>{cap}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-2">
        <Link
          href={`/contact/?subject=${encodeURIComponent(product.name)}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#2563EB]"
        >
          <span>{ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4 text-[#2563EB]" />
        </Link>
      </div>
    </article>
  );
}
