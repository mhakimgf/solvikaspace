export type ServiceSlug =
  | "website-development"
  | "information-system"
  | "custom-software"
  | "seo-geo-optimization"
  | "it-consulting"
  | "it-support";

export type ServiceIconName =
  | "Globe"
  | "Database"
  | "Code2"
  | "SearchCheck"
  | "Workflow"
  | "Wrench";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ServiceFaq {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ServiceItem {
  slug: ServiceSlug;
  icon: ServiceIconName;
  title: LocalizedText;
  shortDesc: LocalizedText;
  overview: LocalizedText;
  highlights: {
    id: string[];
    en: string[];
  };
  problemsSolved: {
    id: string[];
    en: string[];
  };
  deliverables: {
    id: string[];
    en: string[];
  };
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  faqs: ServiceFaq[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: "website-development",
    icon: "Globe",
    title: {
      id: "Website Development",
      en: "Website Development",
    },
    shortDesc: {
      id: "Bangun kehadiran digital profesional yang cepat, responsif, dan siap mengonversi pengunjung menjadi pelanggan.",
      en: "Build a fast, responsive, high-credibility digital presence engineered to convert visitors into customers.",
    },
    overview: {
      id: "Kami merancang dan membangun website profesional mulai dari company profile perusahaan, landing page kampanye iklan, katalog produk, hingga toko online. Setiap website dibuat dengan struktur kode bersih, kecepatan akses tinggi, dan fondasi SEO yang rapi.",
      en: "We design and engineer professional websites ranging from corporate profiles and ad campaign landing pages to product catalogs and e-commerce storefronts, built on clean code, fast loading performance, and solid SEO fundamentals.",
    },
    highlights: {
      id: [
        "Company Profile Website",
        "High-Converting Landing Page",
        "Website Katalog & E-commerce",
        "Migrasi & Redesign Website",
      ],
      en: [
        "Company Profile Website",
        "High-Converting Landing Page",
        "Catalog & E-commerce Website",
        "Website Migration & Redesign",
      ],
    },
    problemsSolved: {
      id: [
        "Website lama lambat dibuka di HP atau terlihat kurang meyakinkan bagi calon klien B2B/B2C.",
        "Tampilan belum responsif sehingga pengunjung keluar sebelum membaca penawaran.",
        "Sulit memperbarui konten produk atau artikel karena belum memakai CMS terstruktur.",
        "Migrasi dari builder lama (seperti Wix/WordPress berat) ke Next.js modern tanpa kehilangan peringkat SEO.",
      ],
      en: [
        "Outdated websites that load slowly on mobile or fail to establish trust with B2B/B2C buyers.",
        "Non-responsive layouts causing high bounce rates before visitors see your offer.",
        "Hard-to-update product catalogs or articles lacking a structured headless CMS.",
        "Migrating from heavy builders to modern Next.js while preserving search rankings via proper 301 redirects.",
      ],
    },
    deliverables: {
      id: [
        "Desain UI/UX modern selaras identitas brand",
        "Kode frontend Next.js / React responsif di desktop, tablet & mobile",
        "Integrasi WhatsApp CTA dengan pelacakan parameter iklan & formulir konsultasi",
        "Pengaturan metadata, sitemap.xml, OpenGraph, dan Core Web Vitals",
      ],
      en: [
        "Modern UI/UX aligned with your brand identity",
        "Responsive Next.js / React codebase across desktop, tablet, and mobile",
        "WhatsApp CTA routing with campaign parameter capture & validated lead forms",
        "Complete metadata, sitemap.xml, OpenGraph, and Core Web Vitals optimization",
      ],
    },
    seoTitle: {
      id: "Jasa Pembuatan Website & Landing Page Profesional | SolvikaSpace",
      en: "Professional Website & Landing Page Development | SolvikaSpace",
    },
    seoDescription: {
      id: "Layanan pembuatan website company profile, landing page konversi tinggi, dan website bisnis modern berbasis Next.js oleh SolvikaSpace.",
      en: "Corporate websites, high-converting landing pages, and modern Next.js web platforms tailored for growing businesses by SolvikaSpace.",
    },
    faqs: [
      {
        question: {
          id: "Apakah website sudah termasuk optimasi kecepatan dan tampilan HP?",
          en: "Are mobile responsiveness and speed optimization included?",
        },
        answer: {
          id: "Ya. Seluruh website SolvikaSpace dikembangkan dengan pendekatan mobile-first, aset gambar/SVG teroptimasi, dan struktur semantik agar cepat diakses di jaringan seluler Indonesia.",
          en: "Yes. Every SolvikaSpace website is built mobile-first with optimized assets and clean semantic markup for fast loading even on mobile networks.",
        },
      },
      {
        question: {
          id: "Bisakah website dihubungkan langsung ke WhatsApp bisnis dan CMS?",
          en: "Can the website connect directly to WhatsApp Business and a CMS?",
        },
        answer: {
          id: "Bisa. Kami terbiasa menghubungkan tombol konsultasi ke WhatsApp dengan pesan otomatis, serta mengintegrasikan headless CMS seperti Strapi jika Anda ingin mengelola artikel atau katalog secara mandiri.",
          en: "Yes. We routinely configure pre-filled WhatsApp consultation flows and integrate headless CMS platforms like Strapi for self-managed articles or catalogs.",
        },
      },
    ],
  },
  {
    slug: "information-system",
    icon: "Database",
    title: {
      id: "Information System Development",
      en: "Information System Development",
    },
    shortDesc: {
      id: "Kelola stok, transaksi, alur kerja tim, dan pelaporan data bisnis melalui sistem informasi web yang terintegrasi.",
      en: "Manage inventory, transactions, team workflows, and operational reporting through an integrated web-based information system.",
    },
    overview: {
      id: "Hentikan ketergantungan pada spreadsheet yang rawan selisih dan pencatatan kertas yang lambat. Kami membangun sistem informasi operasional berbasis web, mulai dari manajemen gudang, stock opname, POS, hingga dashboard administrasi multi-role.",
      en: "Eliminate error-prone spreadsheets and slow paper logs. We build web-based operational information systems, from warehouse inventory and stock opname to POS and multi-role administration dashboards.",
    },
    highlights: {
      id: [
        "Inventory & Warehouse Management",
        "Stock Opname & Pelacakan QR/FIFO",
        "Point of Sale (POS) & Kasir",
        "Dashboard Pelaporan & Multi-Role RBAC",
      ],
      en: [
        "Inventory & Warehouse Management",
        "Stock Opname & QR/FIFO Tracking",
        "Point of Sale (POS) Systems",
        "Reporting Dashboards & Multi-Role RBAC",
      ],
    },
    problemsSolved: {
      id: [
        "Selisih stok fisik dengan catatan pembukuan karena update masih dilakukan manual di beberapa file.",
        "Kesulitan melacak barang masuk/keluar, masa simpan (FIFO/FEFO), atau histori transaksi per cabang.",
        "Pembuatan laporan atau berita acara operasional memakan waktu berjam-jam.",
        "Tidak ada pembagian hak akses yang jelas antara operator lapangan, kepala unit, dan admin.",
      ],
      en: [
        "Discrepancies between physical stock and ledger records caused by fragmented manual spreadsheets.",
        "Difficulty tracking inbound/outbound batches, shelf-life (FIFO/FEFO), or multi-branch history.",
        "Hours wasted compiling operational audit reports manually.",
        "Lack of role-based access control separating field operators, supervisors, and administrators.",
      ],
    },
    deliverables: {
      id: [
        "Pemodelan database relasional yang terstruktur (PostgreSQL / Prisma)",
        "Antarmuka operasional cepat untuk desktop maupun pemindaian QR via kamera HP",
        "Sistem otentikasi dan hak akses berjenjang (RBAC) serta audit trail mutasi data",
        "Ekspor laporan PDF/Excel otomatis sesuai format standar bisnis Anda",
      ],
      en: [
        "Structured relational database modeling (PostgreSQL / Prisma)",
        "Fast operational UI for both desktop admins and mobile QR camera scanning",
        "Role-based access control (RBAC) and transparent transaction audit logs",
        "Automated PDF/Excel operational report generation tailored to your format",
      ],
    },
    seoTitle: {
      id: "Jasa Pembuatan Sistem Informasi & Manajemen Gudang | SolvikaSpace",
      en: "Information System & Inventory Management Development | SolvikaSpace",
    },
    seoDescription: {
      id: "Pengembangan sistem informasi bisnis terintegrasi: manajemen stok gudang, stock opname QR, POS, sistem administrasi, dan dashboard laporan.",
      en: "Integrated business information systems: warehouse inventory, QR stock opname, POS, administration portals, and reporting dashboards.",
    },
    faqs: [
      {
        question: {
          id: "Apakah sistem informasi bisa diakses lewat HP operator di lapangan?",
          en: "Can field operators access the information system from their smartphones?",
        },
        answer: {
          id: "Ya. Sistem berbasis web modern dapat dibuka langsung dari browser HP, termasuk memanfaatkan kamera smartphone untuk pemindaian QR/barcode tanpa harus membeli alat scanner mahal di tahap awal.",
          en: "Yes. Our web-based systems run directly in mobile browsers and can use smartphone cameras for QR/barcode scanning without requiring expensive dedicated hardware upfront.",
        },
      },
    ],
  },
  {
    slug: "custom-software",
    icon: "Code2",
    title: {
      id: "Custom Software Development",
      en: "Custom Software Development",
    },
    shortDesc: {
      id: "Aplikasi web dan perangkat lunak khusus yang dibangun presisi mengikuti logika unik dan alur kerja bisnis Anda.",
      en: "Bespoke web applications and software tools engineered specifically around your unique business logic and workflows.",
    },
    overview: {
      id: "Ketika software siap pakai tidak mampu memenuhi kebutuhan spesifik bisnis Anda, kami merancang aplikasi custom dari awal, mulai dari portal klien interaktif, kalkulator/estimator teknis, integrasi AI & API pihak ketiga, hingga manajemen database kompleks.",
      en: "When off-the-shelf software cannot match your unique requirements, we engineer bespoke applications, including interactive client portals, technical estimators, third-party API & AI integrations, and custom backend services.",
    },
    highlights: {
      id: [
        "Custom Web Application",
        "Kalkulator & Visualisasi Interaktif",
        "Integrasi API & AI Workflow",
        "Arsitektur Backend & Database",
      ],
      en: [
        "Custom Web Applications",
        "Interactive Calculators & Visualizers",
        "API & AI Workflow Integrations",
        "Backend & Database Architecture",
      ],
    },
    problemsSolved: {
      id: [
        "Software SaaS umum memiliki terlalu banyak fitur tidak terpakai namun kurang di bagian krusial bisnis Anda.",
        "Kebutuhan fitur interaktif spesifik seperti simulasi biaya, kalkulator teknis, atau preview 3D untuk pelanggan.",
        "Data tersebar di berbagai platform tanpa penghubung API yang sinkron.",
      ],
      en: [
        "Generic SaaS tools bloated with unused features while missing the exact workflow your business needs.",
        "Need for specialized interactive tools such as instant cost estimators, technical simulations, or 3D previews.",
        "Data siloed across disconnected services without reliable API synchronization.",
      ],
    },
    deliverables: {
      id: [
        "Arsitektur aplikasi full-stack TypeScript (Next.js, Node.js, REST/JSON API)",
        "Integrasi API eksternal, generator dokumen PDF otomatis, atau asisten AI berbasis dokumen (RAG)",
        "Validasi keamanan input, rate limiting, dan penanganan error yang rapi",
        "Kesiapan deployment container Docker untuk VPS maupun cloud",
      ],
      en: [
        "Full-stack TypeScript application architecture (Next.js, Node.js, REST/JSON API)",
        "External API integrations, automated PDF proposal generators, or RAG AI assistants",
        "Input validation, rate limiting, and resilient error handling",
        "Containerized Docker deployment ready for VPS, homelab, or cloud hosting",
      ],
    },
    seoTitle: {
      id: "Jasa Custom Software & Web App Development | SolvikaSpace",
      en: "Custom Software & Web Application Development | SolvikaSpace",
    },
    seoDescription: {
      id: "Pengembangan aplikasi web custom, integrasi API, kalkulator interaktif, dan sistem bisnis khusus sesuai alur kerja perusahaan.",
      en: "Bespoke web applications, API integrations, interactive estimators, and custom business software built for real workflows.",
    },
    faqs: [
      {
        question: {
          id: "Bagaimana hak kepemilikan kode untuk aplikasi custom?",
          en: "Who owns the source code for custom software projects?",
        },
        answer: {
          id: "Kepemilikan kode sumber dan aset proyek diserahkan kepada klien sesuai kesepakatan kontrak, lengkap dengan repositori bersih dan panduan deployment.",
          en: "Source code and project assets are handed over according to the project agreement, complete with a clean repository and deployment guide.",
        },
      },
    ],
  },
  {
    slug: "seo-geo-optimization",
    icon: "SearchCheck",
    title: {
      id: "SEO, GEO & Digital Optimization",
      en: "SEO, GEO & Digital Optimization",
    },
    shortDesc: {
      id: "Perbaiki kesehatan teknis website, tingkatkan peringkat Google (SEO), dan optimalkan keterbacaan brand di mesin AI (GEO).",
      en: "Fix technical website issues, improve Google visibility (SEO), and structure your brand for AI answer engines (GEO).",
    },
    overview: {
      id: "Website bagus tidak berdampak jika tidak ditemukan. Kami mengerjakan audit dan perbaikan Technical SEO menyeluruh (broken links, redirect chains, Core Web Vitals, arsitektur URL) sekaligus Generative Engine Optimization (GEO) agar bisnis Anda mudah dipahami dan direkomendasikan oleh ChatGPT, Gemini, dan Perplexity.",
      en: "A great website fails if nobody finds it. We execute deep Technical SEO audits and fixes (broken links, redirect chains, Core Web Vitals, URL architecture) alongside Generative Engine Optimization (GEO) so AI assistants like ChatGPT, Gemini, and Perplexity accurately cite your business.",
    },
    highlights: {
      id: [
        "Technical SEO Audit & Perbaikan Error",
        "Generative Engine Optimization (GEO & llms.txt)",
        "Schema JSON-LD & Semantic Structure",
        "Optimasi Kecepatan & Core Web Vitals",
      ],
      en: [
        "Technical SEO Audit & Issue Remediation",
        "Generative Engine Optimization (GEO & llms.txt)",
        "Structured Schema JSON-LD & Semantics",
        "Speed & Core Web Vitals Optimization",
      ],
    },
    problemsSolved: {
      id: [
        "Banyak error 404, halaman orphan, redirect berantai, atau tag canonical/hreflang yang keliru di Search Console / Ahrefs.",
        "Website terasa lambat (TTFB tinggi, gambar tidak terkompresi) sehingga peringkat organik tertahan.",
        "Brand belum muncul atau salah dipahami ketika calon pelanggan bertanya kepada AI search engine.",
        "Konten dan struktur halaman belum memakai markup terstruktur (JSON-LD & FAQ) yang jelas.",
      ],
      en: [
        "Crawl errors, 404s, orphan pages, redirect chains, or broken canonical/hreflang tags in Search Console or Ahrefs.",
        "Slow server response (high TTFB) and unoptimized assets holding back organic rankings.",
        "Brand missing or misrepresented when prospects ask AI search assistants for recommendations.",
        "Lack of structured schema markup (JSON-LD, Service, FAQ) and machine-readable site summaries.",
      ],
    },
    deliverables: {
      id: [
        "Laporan audit teknis terprioritas beserta eksekusi perbaikan langsung di kode website",
        "Implementasi Schema.org JSON-LD (Organization, Service, FAQPage, BreadcrumbList)",
        "Penyusunan file llms.txt & llms-full.txt serta konfigurasi robots.txt ramah crawler AI",
        "Pembersihan redirect 301/308/410 dan optimasi metadata serta arsitektur internal link",
      ],
      en: [
        "Prioritized technical audit report plus hands-on code-level remediation",
        "Schema.org JSON-LD implementation (Organization, Service, FAQPage, BreadcrumbList)",
        "Structured llms.txt & llms-full.txt files with AI-crawler-aware robots.txt rules",
        "301/308/410 redirect hygiene, metadata refinement, and internal linking architecture",
      ],
    },
    seoTitle: {
      id: "Jasa Audit Technical SEO & GEO (AI Search Optimization) | SolvikaSpace",
      en: "Technical SEO & GEO (Generative Engine Optimization) | SolvikaSpace",
    },
    seoDescription: {
      id: "Layanan optimasi SEO teknis, perbaikan crawl error, kecepatan Core Web Vitals, JSON-LD, dan GEO (llms.txt) agar bisnis mudah ditemukan di Google dan AI.",
      en: "Technical SEO remediation, Core Web Vitals speed tuning, JSON-LD schema, and GEO (llms.txt) to boost visibility across Google and AI search.",
    },
    faqs: [
      {
        question: {
          id: "Apa bedanya SEO dan GEO?",
          en: "What is the difference between SEO and GEO?",
        },
        answer: {
          id: "SEO berfokus agar website Anda muncul di peringkat atas mesin pencari seperti Google. GEO (Generative Engine Optimization) melengkapinya dengan memastikan struktur informasi, skema data, dan file llms.txt membuat bisnis Anda mudah dirujuk secara akurat oleh mesin pencari berbasis AI.",
          en: "SEO focuses on ranking in traditional search engines like Google. GEO (Generative Engine Optimization) complements it by structuring facts, schema markup, and llms.txt so AI search tools accurately understand and cite your services.",
        },
      },
    ],
  },
  {
    slug: "it-consulting",
    icon: "Workflow",
    title: {
      id: "IT Consulting & Digital Transformation",
      en: "IT Consulting & Digital Transformation",
    },
    shortDesc: {
      id: "Otomatisasi proses kerja manual, integrasi antar-sistem, dan pendampingan transformasi digital bisnis secara terukur.",
      en: "Automate repetitive manual tasks, connect disparate tools, and plan pragmatic digital transformation.",
    },
    overview: {
      id: "Tidak semua masalah butuh membuat software mahal dari nol. Kami membantu memetakan arsitektur IT yang paling masuk akal: mengintegrasikan WhatsApp/CRM, membangun alur otomasi data, memilih stack yang efisien, serta menyusun roadmap digitalisasi bertahap.",
      en: "Not every problem requires building heavy software from scratch. We help you choose the smartest IT architecture: connecting WhatsApp/CRM workflows, automating repetitive reporting, selecting lean tech stacks, and planning phased digitalization.",
    },
    highlights: {
      id: [
        "IT Architecture & Tech Stack Advisory",
        "Business Process Automation",
        "System & Webhook Integration",
        "Roadmap Digitalisasi UMKM & Korporasi",
      ],
      en: [
        "IT Architecture & Tech Stack Advisory",
        "Business Process Automation",
        "System & Webhook Integration",
        "SME & Corporate Digitalization Roadmaps",
      ],
    },
    problemsSolved: {
      id: [
        "Kebingungan memilih teknologi, server, atau software yang tepat tanpa over-budget.",
        "Tim menghabiskan waktu menyalin data berulang kali antara formulir, spreadsheet, email, dan WhatsApp.",
        "Ketergantungan pada vendor lama tanpa dokumentasi arsitektur yang jelas.",
      ],
      en: [
        "Uncertainty around choosing the right software stack or hosting infrastructure without overspending.",
        "Staff spending hours manually copying data between forms, spreadsheets, email, and WhatsApp.",
        "Vendor lock-in or legacy setups lacking clear technical documentation.",
      ],
    },
    deliverables: {
      id: [
        "Audit alur kerja digital & rekomendasi arsitektur solusi yang realistis",
        "Otomasi notifikasi, sinkronisasi data antar-layanan, atau integrasi webhook",
        "Setup infrastruktur deployment modern (Docker, reverse proxy, Cloudflare)",
        "Dokumentasi sistem dan pendampingan pengambilan keputusan teknis",
      ],
      en: [
        "Digital workflow audit and pragmatic solution architecture recommendations",
        "Automated notifications, cross-tool data syncing, or webhook integrations",
        "Modern deployment infrastructure setup (Docker, reverse proxy, Cloudflare)",
        "Clear system documentation and ongoing technical advisory",
      ],
    },
    seoTitle: {
      id: "Jasa Konsultasi IT & Otomasi Proses Bisnis | SolvikaSpace",
      en: "IT Consulting & Business Process Automation | SolvikaSpace",
    },
    seoDescription: {
      id: "Layanan konsultasi IT, integrasi sistem, otomatisasi alur kerja bisnis, dan perencanaan transformasi digital untuk UMKM dan perusahaan.",
      en: "Pragmatic IT consulting, system integration, business process automation, and digital transformation planning.",
    },
    faqs: [
      {
        question: {
          id: "Apakah saya bisa konsultasi dulu meski belum tahu solusi apa yang dibutuhkan?",
          en: "Can I book a consultation even if I am not sure which technical solution I need?",
        },
        answer: {
          id: "Tentu. Cukup ceritakan masalah operasional atau target bisnis Anda di sesi konsultasi gratis. Kami akan membantu merumuskan opsi teknis terbaik beserta estimasinya.",
          en: "Absolutely. Just share your operational bottleneck or business goal during a free consultation, and we will help outline the most suitable technical options.",
        },
      },
    ],
  },
  {
    slug: "it-support",
    icon: "Wrench",
    title: {
      id: "IT Problem Solving & Maintenance",
      en: "IT Problem Solving & Maintenance",
    },
    shortDesc: {
      id: "Penyelesaian bug website/aplikasi, setup server Docker & domain, hingga pemeliharaan sistem berjalan sampai tuntas.",
      en: "End-to-end troubleshooting for web bugs, Docker & server setups, domain/SSL issues, and ongoing maintenance.",
    },
    overview: {
      id: "Punya website error setelah update, server lambat, masalah SSL/Cloudflare, bug di sistem lama, atau butuh tangan teknis untuk merapikan infrastruktur? Kami siap turun langsung mendiagnosis akar masalah dan menyelesaikannya hingga tuntas.",
      en: "Dealing with broken builds, slow servers, SSL/Cloudflare misconfigurations, bugs in an existing web app, or messy deployments? We diagnose the root cause directly and resolve issues completely.",
    },
    highlights: {
      id: [
        "Troubleshooting & Bug Fixing Web/App",
        "Setup Server, Docker & Cloudflare",
        "Perbaikan Build, Database & Deployment",
        "Maintenance & Monitoring Berkala",
      ],
      en: [
        "Web & App Bug Fixing",
        "Server, Docker & Cloudflare Setup",
        "Build, Database & Deployment Rescue",
        "Ongoing Maintenance & Monitoring",
      ],
    },
    problemsSolved: {
      id: [
        "Website atau aplikasi mendadak error, layout berantakan di mobile, atau gagal build saat deploy.",
        "Konfigurasi DNS, email routing, SSL, atau reverse proxy server tidak stabil.",
        "Butuh perbaikan cepat dan rapi pada proyek yang sebelumnya dikerjakan pihak lain.",
      ],
      en: [
        "Websites or web apps throwing runtime errors, mobile layout glitches, or failing production builds.",
        "Unstable DNS, email routing, SSL certificates, or reverse proxy server setups.",
        "Inherited codebases from previous vendors needing structured cleanup and stabilization.",
      ],
    },
    deliverables: {
      id: [
        "Diagnosis akar masalah dan perbaikan tuntas pada kode maupun konfigurasi server",
        "Pengerasan keamanan dasar, pembersihan aset rusak, serta optimasi resource server",
        "Setup Docker / Docker Compose dan panduan pemeliharaan yang mudah dipahami",
        "Opsi dukungan pemeliharaan berkala sesuai kebutuhan bisnis",
      ],
      en: [
        "Root-cause diagnosis and complete fixes across application code or server configuration",
        "Security hygiene, broken asset cleanup, and server resource optimization",
        "Clean Docker / Docker Compose packaging and clear maintenance runbooks",
        "Optional ongoing maintenance support tailored to your operations",
      ],
    },
    seoTitle: {
      id: "Jasa Perbaikan Website, Bug Fixing & Maintenance IT | SolvikaSpace",
      en: "IT Problem Solving, Bug Fixing & System Maintenance | SolvikaSpace",
    },
    seoDescription: {
      id: "Layanan penyelesaian masalah IT hingga tuntas: perbaikan bug website, setup server Docker, Cloudflare, dan maintenance aplikasi.",
      en: "End-to-end IT troubleshooting: website bug fixing, Docker & server configuration, Cloudflare routing, and ongoing maintenance.",
    },
    faqs: [
      {
        question: {
          id: "Apakah SolvikaSpace menerima perbaikan website atau sistem yang sudah ada?",
          en: "Does SolvikaSpace take over or fix existing websites and systems?",
        },
        answer: {
          id: "Ya. Kami dapat mengaudit repositori atau server yang sudah ada, memperbaiki bug yang terjadi, mempercepat performa, hingga menambahkan fitur baru secara bertahap.",
          en: "Yes. We can audit existing codebases or servers, resolve bugs, optimize performance, and safely introduce new features.",
        },
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((item) => item.slug === slug);
}
