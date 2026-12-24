"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { NexusBackdrop } from "@/components/brand/NexusBackdrop";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { servicesData } from "@/data/services";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function ServicesIndexClient() {
  const { lang } = useLanguage();

  const copy =
    lang === "id"
      ? {
          eyebrow: "KATALOG LAYANAN IT",
          headline: "Solusi Digital Menyeluruh dari Hulu ke Hilir.",
          lead: "Dari membangun website cepat, merapikan SEO dan visibilitas AI (GEO), hingga sistem informasi dan pemeliharaan infrastruktur, kami menangani kebutuhan IT bisnis hingga tuntas.",
          matrixTitle: "Bagaimana Kami Menyelesaikan Masalah Anda",
          matrixRows: [
            {
              need: "Belum punya website profesional atau konversi landing page rendah",
              solution: "Website Development (Company Profile, Landing Page, E-commerce)",
              slug: "website-development",
            },
            {
              need: "Website sepi pengunjung, banyak 404/error, atau tidak terbaca di AI search",
              solution: "SEO, GEO & Digital Optimization (Technical SEO, Schema, llms.txt)",
              slug: "seo-geo-optimization",
            },
            {
              need: "Pencatatan stok gudang, kasir, atau administrasi masih manual di Excel/kertas",
              solution: "Information System Development (Inventory, QR Opname, POS, RBAC)",
              slug: "information-system",
            },
            {
              need: "Butuh aplikasi khusus, kalkulator, portal, atau integrasi API/AI unik",
              solution: "Custom Software Development & IT Consulting",
              slug: "custom-software",
            },
            {
              need: "Website/aplikasi error, build gagal, atau server Docker/Cloudflare bermasalah",
              solution: "IT Problem Solving & Maintenance",
              slug: "it-support",
            },
          ],
          needHeader: "Masalah yang Dihadapi",
          solutionHeader: "Rekomendasi Layanan",
          openLink: "Buka layanan",
        }
      : {
          eyebrow: "IT SERVICE CATALOG",
          headline: "Complete End-to-End Digital Solutions.",
          lead: "From high-converting websites and modern search visibility (SEO & GEO) to custom information systems and infrastructure troubleshooting, we solve IT challenges completely.",
          matrixTitle: "Problem-to-Solution Guide",
          matrixRows: [
            {
              need: "No credible website yet or landing page fails to convert visitors",
              solution: "Website Development (Corporate Sites, Landing Pages, E-commerce)",
              slug: "website-development",
            },
            {
              need: "Low Google traffic, crawl/404 errors, or invisible to AI search tools",
              solution: "SEO, GEO & Digital Optimization (Technical SEO, Schema, llms.txt)",
              slug: "seo-geo-optimization",
            },
            {
              need: "Warehouse stock, POS, or admin workflows stuck in error-prone spreadsheets",
              solution: "Information System Development (Inventory, QR Opname, POS, RBAC)",
              slug: "information-system",
            },
            {
              need: "Need a bespoke web app, interactive calculator, or API/AI integration",
              solution: "Custom Software Development & IT Consulting",
              slug: "custom-software",
            },
            {
              need: "Existing site has bugs, broken builds, or Docker/Cloudflare setup issues",
              solution: "IT Problem Solving & Maintenance",
              slug: "it-support",
            },
          ],
          needHeader: "Business Challenge",
          solutionHeader: "Recommended Service",
          openLink: "Explore service",
        };

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-20">
        <NexusBackdrop variant="light" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
            {copy.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
            {copy.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {copy.lead}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((srv) => (
              <ServiceCard key={srv.slug} service={srv} />
            ))}
          </div>

          {/* Problem-to-Solution Matrix (Great for UX & GEO) */}
          <div className="mt-16 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-semibold text-[#0F172A]">
              {copy.matrixTitle}
            </h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#CBD5E1] text-xs font-semibold tracking-wider text-[#475569] uppercase">
                    <th className="py-3 pr-4">{copy.needHeader}</th>
                    <th className="py-3 pr-4">{copy.solutionHeader}</th>
                    <th className="py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {copy.matrixRows.map((row) => (
                    <tr key={row.slug} className="hover:bg-white">
                      <td className="py-4 pr-4 font-medium text-[#1E293B]">
                        <span className="inline-flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                          <span>{row.need}</span>
                        </span>
                      </td>
                      <td className="py-4 pr-4 text-[#475569]">{row.solution}</td>
                      <td className="py-4 text-right">
                        <Link
                          href={`/services/${row.slug}/`}
                          className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                        >
                          {copy.openLink}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <WorkflowSection />
      <FinalCtaSection />
    </>
  );
}
