import type { Metadata } from "next";
import { PortfolioPageClient } from "@/components/pages/PortfolioPageClient";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Portofolio & Studi Kasus Proyek",
  description:
    "Rekam jejak proyek nyata: SIGAP BULOG (Sistem Gudang & Stock Opname), Batari Energy, HandTech Indonesia (3D WebGL), Convexo (CMS & SEO), dan Audit Technical SEO AMI Scientific.",
  alternates: {
    canonical: "/portfolio/",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio/" },
        ])}
      />
      <PortfolioPageClient />
    </>
  );
}
