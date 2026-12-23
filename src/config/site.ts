export const siteConfig = {
  name: "SolvikaSpace",
  legalName: "SolvikaSpace Digital Solutions Studio",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://solvikaspace.biz.id",
  taglineEn: "Your Technology Partner for Business Growth.",
  taglineId: "Solusi Digital untuk Bisnis yang Terus Berkembang.",
  brandConcept: "Beyond Digital Space",
  finalMessage: "SolvikaSpace | Connecting Business with Better Technology.",
  contact: {
    whatsappNumber: "628112340504",
    whatsappDisplay: "0811-2340-504",
    email: "admin.nexoraspace@gmail.com",
    location: {
      city: "Bandung",
      region: "Jawa Barat",
      country: "Indonesia",
    },
    socials: {
      instagram: {
        label: "Instagram",
        handle: "@solvikaspace (Segera Hadir)",
        url: null as string | null,
      },
      tiktok: {
        label: "TikTok",
        handle: "@solvikaspace (Segera Hadir)",
        url: null as string | null,
      },
    },
  },
  copyright: "© 2026 SolvikaSpace. All rights reserved.",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
