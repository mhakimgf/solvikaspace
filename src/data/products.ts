import type { LocalizedText } from "./services";

export interface ProductItem {
  id: string;
  name: string;
  category: LocalizedText;
  status: "In Development" | "Coming Soon";
  statusLabel: LocalizedText;
  shortDesc: LocalizedText;
  capabilities: {
    id: string[];
    en: string[];
  };
  accentTone: "blue" | "slate" | "sky" | "deep";
}

export const productsData: ProductItem[] = [
  {
    id: "solvika-stock",
    name: "SolvikaStock",
    category: {
      id: "Inventory Management",
      en: "Inventory Management",
    },
    status: "In Development",
    statusLabel: {
      id: "Dalam Pengembangan",
      en: "In Development",
    },
    shortDesc: {
      id: "Modul manajemen stok gudang ringan dengan pelacakan batch masuk-keluar, scan QR dari HP, dan peringatan stok minimum untuk UMKM & distributor.",
      en: "Lightweight warehouse inventory module featuring batch tracking, smartphone QR scanning, and low-stock alerts for SMEs and distributors.",
    },
    capabilities: {
      id: ["Pemetaan Rak & Gudang", "Scan QR via Kamera HP", "Laporan Opname Instan"],
      en: ["Rack & Warehouse Mapping", "Mobile Camera QR Scan", "Instant Opname Reports"],
    },
    accentTone: "blue",
  },
  {
    id: "solvika-pos",
    name: "SolvikaPOS",
    category: {
      id: "Point of Sale",
      en: "Point of Sale",
    },
    status: "Coming Soon",
    statusLabel: {
      id: "Segera Hadir",
      en: "Coming Soon",
    },
    shortDesc: {
      id: "Sistem kasir berbasis web yang terhubung langsung dengan stok barang dan rekap omzet harian tanpa perangkat keras khusus yang mahal.",
      en: "Web-based point-of-sale platform directly synced with inventory and daily revenue summaries without costly proprietary hardware.",
    },
    capabilities: {
      id: ["Transaksi Cepat Multi-Pembayaran", "Sinkronisasi Stok Otomatis", "Rekap Shift & Laba Harian"],
      en: ["Fast Multi-Payment Checkout", "Automatic Stock Deduction", "Daily Shift & Margin Summary"],
    },
    accentTone: "deep",
  },
  {
    id: "solvika-ops",
    name: "SolvikaOps",
    category: {
      id: "Business Management",
      en: "Business Management",
    },
    status: "In Development",
    statusLabel: {
      id: "Dalam Pengembangan",
      en: "In Development",
    },
    shortDesc: {
      id: "Ruang kerja terpusat untuk mengelola penawaran klien, status pengerjaan proyek, pencatatan administrasi, dan penagihan tim layanan.",
      en: "Centralized workspace for tracking client proposals, project delivery milestones, operational records, and billing.",
    },
    capabilities: {
      id: ["Pelacakan Prospek & Klien", "Manajemen Status Pekerjaan", "Generator Dokumen PDF"],
      en: ["Client & Lead Tracking", "Milestone Status Boards", "Automated PDF Documents"],
    },
    accentTone: "sky",
  },
  {
    id: "solvika-flow",
    name: "SolvikaFlow",
    category: {
      id: "Productivity & Automation",
      en: "Productivity & Automation",
    },
    status: "Coming Soon",
    statusLabel: {
      id: "Segera Hadir",
      en: "Coming Soon",
    },
    shortDesc: {
      id: "Konektor alur kerja otomatis untuk menghubungkan formulir website, notifikasi WhatsApp tim, dan pencatatan laporan bisnis secara real-time.",
      en: "Automated workflow connector linking web forms, team WhatsApp alerts, and structured business reporting in real time.",
    },
    capabilities: {
      id: ["Routing Lead Otomatis", "Notifikasi WhatsApp & Email", "Log Aktivitas Terpusat"],
      en: ["Automated Lead Routing", "WhatsApp & Email Alerts", "Unified Activity Logs"],
    },
    accentTone: "slate",
  },
];
