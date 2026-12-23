"use client";

import React, { useState } from "react";
import { Send, Mail, Copy, Check, AlertCircle } from "lucide-react";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/config/site";
import { servicesData } from "@/data/services";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/data/translations";

interface ConsultationFormProps {
  initialService?: string;
}

export function ConsultationForm({ initialService }: ConsultationFormProps) {
  const { lang } = useLanguage();
  const t = translations[lang].contactPage.form;

  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState(
    initialService || servicesData[0].title[lang]
  );
  const [scope, setScope] = useState<string>(t.budgetOptions[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState("");
  const [copied, setCopied] = useState(false);

  const buildSummaryText = () => {
    const lines = [
      lang === "id"
        ? "Halo SolvikaSpace, saya ingin berkonsultasi mengenai proyek berikut:"
        : "Hello SolvikaSpace, I would like to discuss the following project:",
      "",
      `- ${lang === "id" ? "Nama" : "Name"}: ${name.trim()}`,
      business.trim()
        ? `- ${lang === "id" ? "Bisnis/Organisasi" : "Company/Organization"}: ${business.trim()}`
        : null,
      `- ${lang === "id" ? "Kontak" : "Contact"}: ${contact.trim()}`,
      `- ${lang === "id" ? "Layanan" : "Service"}: ${service}`,
      `- ${lang === "id" ? "Skala/Tahap" : "Stage/Scope"}: ${scope}`,
      `- ${lang === "id" ? "Detail Kebutuhan" : "Project Details"}: ${message.trim()}`,
    ].filter(Boolean);

    return lines.join("\n");
  };

  const validate = () => {
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError(t.validationError);
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const summary = buildSummaryText();
    setSubmittedSummary(summary);
    window.open(buildWhatsAppUrl(summary), "_blank", "noopener,noreferrer");
  };

  const handleSendEmail = () => {
    if (!validate()) return;
    const summary = buildSummaryText();
    setSubmittedSummary(summary);
    const subject = `[SolvikaSpace Consultation] ${service} — ${name.trim()}`;
    window.location.href = buildMailtoUrl(subject, summary);
  };

  const handleCopy = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failures on non-HTTPS previews
    }
  };

  return (
    <form
      onSubmit={handleSubmitWhatsApp}
      noValidate
      className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)] sm:p-8"
    >
      <h2 className="font-heading text-2xl font-semibold text-[#0F172A]">
        {t.title}
      </h2>

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="ns-name"
            className="block text-sm font-medium text-[#0F172A]"
          >
            {t.nameLabel} <span className="text-red-500">*</span>
          </label>
          <input
            id="ns-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="ns-business"
            className="block text-sm font-medium text-[#0F172A]"
          >
            {t.businessLabel}
          </label>
          <input
            id="ns-business"
            type="text"
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            placeholder={t.businessPlaceholder}
            className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="ns-contact"
            className="block text-sm font-medium text-[#0F172A]"
          >
            {t.contactLabel} <span className="text-red-500">*</span>
          </label>
          <input
            id="ns-contact"
            type="text"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder={t.contactPlaceholder}
            className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="ns-service"
            className="block text-sm font-medium text-[#0F172A]"
          >
            {t.serviceLabel}
          </label>
          <select
            id="ns-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
          >
            {servicesData.map((item) => (
              <option key={item.slug} value={item.title[lang]}>
                {item.title[lang]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="ns-scope"
            className="block text-sm font-medium text-[#0F172A]"
          >
            {t.budgetLabel}
          </label>
          <select
            id="ns-scope"
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
          >
            {t.budgetOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="ns-message"
            className="block text-sm font-medium text-[#0F172A]"
          >
            {t.messageLabel} <span className="text-red-500">*</span>
          </label>
          <textarea
            id="ns-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.messagePlaceholder}
            className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1D4ED8] cursor-pointer"
        >
          <Send className="h-4 w-4" />
          {t.submitWhatsApp}
        </button>

        <button
          type="button"
          onClick={handleSendEmail}
          className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9] cursor-pointer"
        >
          <Mail className="h-4 w-4 text-[#2563EB]" />
          {t.submitEmail}
        </button>
      </div>

      {submittedSummary && (
        <div className="mt-6 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-4">
          <p className="text-xs font-medium text-[#1D4ED8]">{t.successHint}</p>
          <pre className="mt-2 whitespace-pre-wrap rounded-lg border border-[#DBEAFE] bg-white p-3 font-sans text-xs text-[#1E293B]">
            {submittedSummary}
          </pre>
          <button
            type="button"
            onClick={handleCopy}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#BFDBFE] bg-white px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] hover:bg-[#DBEAFE]/40 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                {t.copied}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {t.copyMessage}
              </>
            )}
          </button>
        </div>
      )}
    </form>
  );
}
