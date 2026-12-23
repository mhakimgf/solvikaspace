import React from "react";
import { siteConfig } from "@/config/site";
import type { ServiceItem } from "@/data/services";
import type { FaqItem } from "@/data/faq";

interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.svg`,
    description:
      "SolvikaSpace is an Indonesian digital solutions studio providing Website Development, Information Systems, Custom Software, Technical SEO & GEO Optimization, IT Consulting, and End-to-End IT Problem Solving.",
    slogan: siteConfig.taglineEn,
    email: siteConfig.contact.email,
    telephone: `+${siteConfig.contact.whatsappNumber}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.contact.location.city,
      addressRegion: siteConfig.contact.location.region,
      addressCountry: "ID",
    },
    areaServed: {
      "@type": "Country",
      name: "Indonesia",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: `+${siteConfig.contact.whatsappNumber}`,
        email: siteConfig.contact.email,
        contactType: "customer service",
        availableLanguage: ["Indonesian", "English"],
      },
    ],
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: ["id-ID", "en-US"],
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function buildServiceJsonLd(service: ServiceItem) {
  const url = `${siteConfig.url}/services/${service.slug}/`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title.en,
    alternateName: service.title.id,
    description: service.overview.id,
    url,
    serviceType: service.highlights.en.join(", "),
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: "Indonesia",
    },
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question.id,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.id,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}
