import type { LocalizedText } from "./services";

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export const homepageFaqs: FaqItem[] = [
  {
    question: {
      id: "Layanan IT apa saja yang ditangani oleh SolvikaSpace?",
      en: "What IT services does SolvikaSpace handle?",
    },
    answer: {
      id: "SolvikaSpace menangani layanan digital secara menyeluruh hingga tuntas: pembuatan website & landing page, pengembangan sistem informasi (stok gudang, POS, administrasi), custom web application, audit & optimasi SEO serta GEO (AI search), konsultasi & otomatisasi proses bisnis, hingga troubleshooting serta pemeliharaan sistem.",
      en: "SolvikaSpace handles end-to-end digital services: corporate websites and landing pages, business information systems (inventory, POS, administration), custom web applications, Technical SEO & GEO (AI search) optimization, IT consulting & automation, and ongoing troubleshooting and maintenance.",
    },
  },
  {
    question: {
      id: "Apakah SolvikaSpace cocok untuk UMKM maupun bisnis yang sedang berkembang?",
      en: "Are SolvikaSpace services suitable for SMEs as well as growing companies?",
    },
    answer: {
      id: "Ya. Solusi kami disesuaikan dengan tahap dan anggaran bisnis, mulai dari UMKM yang membutuhkan landing page cepat dan optimasi Google/AI, hingga perusahaan yang memerlukan sistem informasi multi-peran dan integrasi API.",
      en: "Yes. Our solutions scale to your business stage, from SMEs needing a fast landing page and Google/AI discoverability to established companies requiring multi-role information systems and API integrations.",
    },
  },
  {
    question: {
      id: "Apa itu optimasi GEO yang disertakan di website SolvikaSpace?",
      en: "What is GEO (Generative Engine Optimization) and why does it matter?",
    },
    answer: {
      id: "GEO (Generative Engine Optimization) adalah praktik menyusun struktur konten, metadata, JSON-LD Schema, serta file standar seperti llms.txt agar bisnis Anda tidak hanya mudah muncul di Google (SEO), tetapi juga akurat dibaca dan direkomendasikan oleh mesin pencari berbasis AI seperti ChatGPT, Gemini, dan Perplexity.",
      en: "GEO (Generative Engine Optimization) structures your site's content, metadata, JSON-LD schema, and llms.txt so your business is accurately understood and cited by AI search assistants like ChatGPT, Gemini, and Perplexity alongside traditional Google SEO.",
    },
  },
  {
    question: {
      id: "Bisakah membantu memperbaiki website atau sistem yang sudah terlanjur bermasalah?",
      en: "Can SolvikaSpace help fix an existing website or software system that already has issues?",
    },
    answer: {
      id: "Bisa. Anda dapat berkonsultasi untuk audit teknis, perbaikan bug tampilan atau database, optimasi kecepatan loading, pembenahan crawl error SEO, hingga penataan ulang deployment server berbasis Docker.",
      en: "Yes. We provide technical audits, UI and database bug fixing, speed optimization, SEO crawl error remediation, and clean Docker-based server deployment setups.",
    },
  },
  {
    question: {
      id: "Bagaimana cara memulai konsultasi dengan SolvikaSpace?",
      en: "How do I start a consultation with SolvikaSpace?",
    },
    answer: {
      id: "Anda dapat menekan tombol Konsultasi Gratis untuk terhubung langsung via WhatsApp (0811-2340-504), mengirim email ke admin.nexoraspace@gmail.com, atau mengisi formulir kebutuhan proyek di halaman Kontak. Sesi diskusi awal gratis tanpa komitmen.",
      en: "Click Free Consultation to message us directly on WhatsApp (0811-2340-504), email admin.nexoraspace@gmail.com, or fill out the project discovery form on our Contact page. Initial consultations are free with no obligation.",
    },
  },
];
