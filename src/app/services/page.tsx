import type { Metadata } from "next";
import { ServicesIndexClient } from "@/components/pages/ServicesIndexClient";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Layanan IT & Solusi Digital",
  description:
    "Layanan lengkap SolvikaSpace: Website Development, Information System, Custom Software, Optimasi SEO & GEO, IT Consulting, dan IT Problem Solving hingga tuntas.",
  alternates: {
    canonical: "/services/",
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
        ])}
      />
      <ServicesIndexClient />
    </>
  );
}
