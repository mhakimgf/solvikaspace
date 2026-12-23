import type { Metadata } from "next";
import { ContactPageClient } from "@/components/pages/ContactPageClient";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Konsultasi Gratis & Kontak",
  description:
    "Mulai konsultasi gratis bersama SolvikaSpace via WhatsApp (0811-2340-504) atau email (admin.nexoraspace@gmail.com) untuk website, SEO/GEO, sistem informasi, dan solusi IT bisnis.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ])}
      />
      <ContactPageClient />
    </>
  );
}
