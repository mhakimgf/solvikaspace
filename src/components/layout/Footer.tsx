"use client";

import React from "react";
import Link from "next/link";
import { Mail, MessageSquare, MapPin } from "lucide-react";
import { SolvikaLogo } from "@/components/brand/SolvikaLogo";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { servicesData } from "@/data/services";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

export function Footer() {
  const { lang } = useLanguage();
  const t = translations[lang];

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/services/", label: t.nav.services },
    { href: "/portfolio/", label: t.nav.portfolio },
    { href: "/products/", label: t.nav.products },
    { href: "/about/", label: t.nav.about },
    { href: "/contact/", label: t.nav.contact },
  ];

  const waHref = buildWhatsAppUrl(
    lang === "id"
      ? "Halo SolvikaSpace, saya ingin berkonsultasi mengenai solusi digital untuk bisnis saya."
      : "Hello SolvikaSpace, I would like to discuss a digital solution for my business."
  );

  return (
    <footer className="border-t border-slate-800 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <SolvikaLogo variant="dark" size="md" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {siteConfig.taglineEn}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              {siteConfig.taglineId}
            </p>
            <div className="mt-5 flex items-start gap-2 text-xs text-slate-400">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
              <span>{t.footer.locationValue}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
              {t.footer.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-[#60A5FA]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
              {t.footer.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {servicesData.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}/`}
                    className="text-slate-300 transition-colors hover:text-[#60A5FA]"
                  >
                    {srv.title[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-200 transition-colors hover:text-[#60A5FA]"
                >
                  <MessageSquare className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                  <span>
                    {t.footer.whatsappLabel}: {siteConfig.contact.whatsappDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2.5 text-slate-200 transition-colors hover:text-[#60A5FA]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                  <span className="break-all">{siteConfig.contact.email}</span>
                </a>
              </li>
            </ul>

            <div className="mt-5 rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-xs text-slate-400">
              <p className="font-medium text-slate-300">
                Instagram &amp; TikTok
              </p>
              <p className="mt-1">{t.footer.socialPlaceholderNote}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>{siteConfig.copyright}</p>
          <p className="text-slate-400">{siteConfig.finalMessage}</p>
        </div>
      </div>
    </footer>
  );
}
