import type { Metadata } from "next";
import { AboutPageClient } from "@/components/pages/AboutPageClient";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Tentang SolvikaSpace",
  description:
    "Mengenal SolvikaSpace Digital Solutions Studio, filosofi Beyond Digital Space (Nexus, Space, Forward), dan komitmen menyelesaikan masalah IT bisnis hingga tuntas.",
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/" },
        ])}
      />
      <AboutPageClient />
    </>
  );
}
