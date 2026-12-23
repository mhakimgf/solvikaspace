import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  JsonLd,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/components/seo/JsonLd";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "SolvikaSpace | Solusi Digital & Partner Teknologi Bisnis",
    template: "%s | SolvikaSpace",
  },
  description:
    "SolvikaSpace adalah studio solusi digital di Indonesia untuk pembuatan website, sistem informasi, custom software, optimasi SEO & GEO (AI Search), konsultasi IT, dan penyelesaian masalah teknis bisnis hingga tuntas.",
  keywords: [
    "SolvikaSpace",
    "Jasa Pembuatan Website",
    "Sistem Informasi Bisnis",
    "Custom Software Development",
    "Optimasi SEO Indonesia",
    "Generative Engine Optimization",
    "GEO",
    "Konsultasi IT UMKM",
    "Digital Solutions Studio",
  ],
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "SolvikaSpace | Solusi Digital untuk Bisnis yang Terus Berkembang",
    description:
      "Partner teknologi untuk website, sistem informasi, custom software, optimasi SEO & GEO, dan otomatisasi operasional bisnis di Indonesia.",
    images: [
      {
        url: "/og-solvikaspace.svg",
        width: 1200,
        height: 630,
        alt: "SolvikaSpace Digital Solutions Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SolvikaSpace | Solusi Digital untuk Bisnis yang Terus Berkembang",
    description:
      "Website Development, Information Systems, Custom Software, SEO & GEO Optimization, dan IT Problem Solving hingga tuntas.",
    images: ["/og-solvikaspace.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#1E293B] antialiased">
        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildWebSiteJsonLd()} />
        <LanguageProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Lewati ke konten utama
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
