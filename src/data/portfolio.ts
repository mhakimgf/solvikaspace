import type { LocalizedText } from "./services";

export type PortfolioCategory =
  | "Information System"
  | "Website Development"
  | "Custom Software"
  | "SEO & GEO";

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: LocalizedText;
  category: PortfolioCategory;
  mockupType: "bulog" | "batari" | "handtech" | "convexo" | "ami";
  featured?: boolean;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  highlights: {
    id: string[];
    en: string[];
  };
  techStack: string[];
}

export const portfolioData: PortfolioItem[] = [
  {
    id: "sigap-bulog",
    title: "SIGAP BULOG",
    subtitle: {
      id: "Sistem Inventaris Pergudangan & Stock Opname Terpadu",
      en: "Integrated Warehouse Inventory & Stock Opname System",
    },
    category: "Information System",
    mockupType: "bulog",
    featured: true,
    summary: {
      id: "Sistem informasi web mobile-first untuk digitalisasi pemetaan stapel gudang 2D, pemantauan prinsip FIFO dan masa simpan komoditas pangan, hingga pembuatan Berita Acara Stock Opname (BASO).",
      en: "Mobile-first web information system digitizing 2D warehouse stack mapping, FIFO and commodity shelf-life monitoring, QR inbound/outbound scanning, and automated Stock Opname reporting (BASO).",
    },
    challenge: {
      id: "Pencatatan stok gudang berbasis kertas rentan selisih antara data fisik dan pembukuan, menyulitkan pelacakan tumpukan tertua (FIFO), serta memperlambat penyusunan laporan stock opname.",
      en: "Paper-based warehouse logging was prone to physical-vs-ledger discrepancies, made tracking oldest batches (FIFO) difficult, and slowed down stock opname audit reporting.",
    },
    solution: {
      id: "Membangun denah visual matriks stapel 2D (Blok A, B, C), fitur scan QR surat jalan langsung dari kamera ponsel, peringatan dini batas simpan (>180 hari), kontrol akses RBAC 3 peran, audit trail mutasi, dan generator dokumen BASO otomatis.",
      en: "Engineered an interactive 2D stack matrix map (Blocks A, B, C), mobile camera QR scanning for inbound/outbound dispatch, early shelf-life warnings (>180 days), 3-tier RBAC access control, full mutation audit trails, and automated BASO report generation.",
    },
    highlights: {
      id: [
        "Visualisasi Denah Stapel 2D Interaktif (Matriks 4×3)",
        "Mobile QR Scan & Generator Label Stapel",
        "Pemantauan FIFO & Peringatan Masa Simpan Komoditas",
        "Stock Opname Digital, Audit Trail & Generator BASO",
      ],
      en: [
        "Interactive 2D Stack Matrix Map (4×3 Grid)",
        "Mobile Camera QR Scanning & Label Generator",
        "FIFO Dispatch Guidance & Shelf-Life Monitoring",
        "Digital Stock Opname, Audit Trail & BASO Generator",
      ],
    },
    techStack: ["Next.js", "React 19", "Tailwind CSS v4", "Prisma ORM", "PostgreSQL", "html5-qrcode"],
  },
  {
    id: "batari-energy",
    title: "Batari Energy Platform",
    subtitle: {
      id: "Platform Bisnis Energi Surya, Kalkulator Interaktif & AI Consultant",
      en: "Solar Energy Web Platform, Interactive Simulators & AI Consultant",
    },
    category: "Website Development",
    mockupType: "batari",
    summary: {
      id: "Pengembangan ekosistem website korporasi multi-funnel (Umum, Residensial, Industri) lengkap dengan simulasi penghematan energi native, integrasi data iradiasi satelit, generator proposal PDF otomatis, chatbot AI RAG, dan direktori daya SEO.",
      en: "Multi-funnel corporate web platform (General, Residential, Industrial) featuring native 24-hour energy savings simulations, satellite irradiance API integration, automated PDF proposal generation, a RAG AI consultant, and an SEO appliance directory.",
    },
    challenge: {
      id: "Satu landing page umum kurang efektif melayani segmen rumah tangga (B2C) dan industri (B2B), kalkulator sebelumnya bergantung pada iframe eksternal, serta banyak kendala teknis SEO dan Broken Links.",
      en: "A single generic landing page underperformed across B2C residential and B2B industrial segments, previous calculators relied on an external iframe, and technical SEO issues needed systematic cleanup.",
    },
    solution: {
      id: "Merancang arsitektur Tri-Funnel dengan personalisasi WhatsApp per segmen, membangun kalkulator simulasi native terhubung NASA POWER API & generator proposal PDF otomatis, mengintegrasikan chatbot BataBot berbasis RAG, serta membenahi Technical SEO & bilingual ID/EN.",
      en: "Built a Tri-Funnel architecture with segment-aware WhatsApp routing, replaced external iframes with native calculators powered by NASA POWER satellite API and automated PDF proposals, integrated a RAG AI assistant, and implemented bilingual Technical SEO.",
    },
    highlights: {
      id: [
        "Arsitektur Tri-Funnel (Umum, Residensial, Industri)",
        "Simulasi Energi 24 Jam & Generator Proposal PDF Otomatis",
        "AI Consultant Chatbot berbasis RAG Knowledge Base",
        "Technical SEO, Bilingual ID/EN & GTM/Meta CAPI Tracking",
      ],
      en: [
        "Tri-Funnel Architecture (General, Residential, Industrial)",
        "24-Hour Energy Simulation & Automated PDF Proposal Engine",
        "RAG-Powered AI Consultant Chatbot",
        "Technical SEO, Bilingual ID/EN & GTM/Meta CAPI Tracking",
      ],
    },
    techStack: ["Next.js 15", "React 19", "Tailwind CSS v4", "Strapi CMS", "Prisma", "jsPDF"],
  },
  {
    id: "handtech-indonesia",
    title: "HandTech Indonesia",
    subtitle: {
      id: "Platform Estimasi Cetak 3D & Interactive WebGL STL Viewer",
      en: "3D Printing Estimator & Interactive WebGL STL Viewer Platform",
    },
    category: "Custom Software",
    mockupType: "handtech",
    summary: {
      id: "Website layanan manufaktur 3D printing FDM dengan visualizer file 3D (.STL) interaktif langsung di browser, kalkulasi dimensi otomatis, manajemen artikel edukasi, dan arsitektur container 3-tier.",
      en: "Precision 3D printing platform featuring an interactive client-side WebGL STL model viewer, automatic physical dimension calculation, educational knowledge base, and a 3-tier containerized backend.",
    },
    challenge: {
      id: "Pelanggan kesulitan memperkirakan ukuran fisik serta tampilan model 3D sebelum memesan cetak, sementara unggahan file STL membutuhkan proteksi keamanan dan kontrol kapasitas penyimpanan.",
      en: "Customers needed a way to inspect 3D models and verify physical dimensions before ordering, while STL file uploads required strict security validation and storage safeguards.",
    },
    solution: {
      id: "Mengimplementasikan viewer 3D WebGL berbasis Three.js (orbit 360°, wireframe, pilihan warna filamen, kalkulasi P×L×T), validasi magic-bytes & rate limiter upload, galeri portofolio lightbox, serta deployment Docker 3-tier (Next.js, Strapi v5, PostgreSQL 16).",
      en: "Built a Three.js WebGL 3D viewer (360° orbit, wireframe toggle, filament preview, real W×L×H sizing), magic-byte upload validation with rate limiting, and a 3-tier Docker stack (Next.js, Strapi v5, PostgreSQL 16).",
    },
    highlights: {
      id: [
        "Visualizer 3D STL Real-Time Berbasis Three.js WebGL",
        "Validasi Keamanan Upload (Magic Bytes & Rate Limiter)",
        "Katalog Artikel & Galeri Portofolio dengan Fallback Lokal",
        "Arsitektur Produksi 3-Tier Docker (Frontend, CMS, DB)",
      ],
      en: [
        "Real-Time Three.js WebGL 3D STL Viewer",
        "Upload Security (Magic-Byte Verification & Rate Limiter)",
        "Educational Articles & Portfolio Gallery with Local Fallback",
        "3-Tier Docker Production Architecture (Frontend, CMS, DB)",
      ],
    },
    techStack: ["Next.js 15", "Three.js", "Strapi v5", "PostgreSQL 16", "Docker", "Tailwind CSS"],
  },
  {
    id: "convexo",
    title: "Convexo Apparel",
    subtitle: {
      id: "Migrasi Platform Konveksi ke Next.js + Headless CMS & SEO Ads",
      en: "Wix-to-Next.js Migration, Headless CMS & SEO Service Pages",
    },
    category: "Website Development",
    mockupType: "convexo",
    summary: {
      id: "Migrasi penuh website bisnis konveksi dan sablon dari builder lama ke monorepo modern Next.js + Strapi v5, dilengkapi halaman layanan khusus SEO, katalog 27 produk terstruktur, dan pelacakan konversi iklan.",
      en: "Full migration of a custom apparel manufacturing website from a legacy builder to a modern Next.js + Strapi v5 monorepo with dedicated SEO service pages, a 27-product catalog, and ad conversion tracking.",
    },
    challenge: {
      id: "Platform lama membatasi kecepatan muat, fleksibilitas desain katalog produk, serta kontrol struktur SEO untuk menyasar kata kunci layanan konveksi spesifik.",
      en: "The legacy website builder constrained loading speed, product catalog flexibility, and granular SEO targeting for high-intent apparel manufacturing keywords.",
    },
    solution: {
      id: "Menyusun pemetaan redirect 301 agar trafik lama tetap terjaga, membangun 7 landing page layanan berbasis SEO, katalog produk dinamis dari Strapi v5, serta routing WhatsApp CRM terstruktur di atas Nginx & Docker.",
      en: "Implemented comprehensive 301 redirect mapping to preserve search equity, crafted 7 SEO-targeted service landing pages, structured a dynamic Strapi v5 product catalog, and wired CRM-ready WhatsApp conversion routing.",
    },
    highlights: {
      id: [
        "Migrasi Aman dengan Pemetaan Redirect 301",
        "7 Landing Page Layanan Terstruktur untuk SEO",
        "Katalog 27 Produk Terkelola di Strapi v5 CMS",
        "Integrasi Pelacakan Google Ads & WhatsApp CRM",
      ],
      en: [
        "Clean Platform Migration with 301 Redirect Mapping",
        "7 SEO-Targeted Service Landing Pages",
        "27-Product Catalog Managed via Strapi v5 CMS",
        "Google Ads Attribution & WhatsApp CRM Routing",
      ],
    },
    techStack: ["Next.js 15", "TypeScript", "Strapi v5", "PostgreSQL 16", "Nginx", "Docker"],
  },
  {
    id: "ami-scientific",
    title: "AMI Scientific SEO Audit",
    subtitle: {
      id: "Audit Technical SEO Skala Besar untuk Katalog 10.000+ SKU",
      en: "Large-Scale Technical SEO Audit for a 10,000+ SKU Catalog",
    },
    category: "SEO & GEO",
    mockupType: "ami",
    summary: {
      id: "Audit menyeluruh kesehatan teknis SEO dan performa website e-commerce katalog instrumen sains berskala besar, menghasilkan peta temuan terukur dan roadmap perbaikan tiga prioritas.",
      en: "Comprehensive technical SEO and performance audit for a large-scale scientific equipment storefront, synthesizing crawl datasets into a prioritized 3-tier remediation roadmap.",
    },
    challenge: {
      id: "Website e-commerce dengan ribuan halaman produk mengalami penumpukan halaman yatim (orphan pages), rantai redirect internal, duplikasi/kelebihan panjang judul, serta waktu respons awal (TTFB) yang lambat.",
      en: "A massive product catalog suffered from widespread orphan pages, internal redirect chains, oversized title tags, and sluggish initial server response times (TTFB).",
    },
    solution: {
      id: "Menganalisis 26 dataset crawl Ahrefs untuk memetakan akar masalah, termasuk 8.690 halaman orphan, 12.590 tautan redirect, 3.929 judul berlebih, dan bottleneck TTFB, lalu menyusun rencana aksi perbaikan teknis bertahap pada platform Shopify.",
      en: "Analyzed 26 Ahrefs crawl datasets to pinpoint root causes, mapping 8,690 orphan pages, 12,590 redirect links, 3,929 long titles, and TTFB bottlenecks, delivering an actionable 3-priority Shopify remediation roadmap.",
    },
    highlights: {
      id: [
        "Analisis 26 Dataset Audit Teknis untuk 10.000+ SKU",
        "Pemetaan Halaman Orphan, 404 & Rantai Redirect",
        "Audit Struktur Metadata & Arsitektur Internal Link",
        "Roadmap Perbaikan TTFB & Kesehatan Crawl Prioritas 1–3",
      ],
      en: [
        "Analysis of 26 Technical Audit Datasets across 10,000+ SKUs",
        "Orphan Page, 404 & Redirect Chain Diagnostics",
        "Metadata Hygiene & Internal Linking Blueprint",
        "Prioritized 3-Phase TTFB & Crawl Health Roadmap",
      ],
    },
    techStack: ["Technical SEO", "Ahrefs Audit Analysis", "Shopify Liquid", "Information Architecture", "Core Web Vitals"],
  },
];
