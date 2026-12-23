import type { Metadata } from "next";
import { ProductsPageClient } from "@/components/pages/ProductsPageClient";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Produk Digital & Roadmap SaaS",
  description:
    "Inisiatif produk SaaS NexoraSpace untuk UMKM dan bisnis berkembang: NexoraStock, NexoraPOS, NexoraOps, dan NexoraFlow.",
  alternates: {
    canonical: "/products/",
  },
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products/" },
        ])}
      />
      <ProductsPageClient />
    </>
  );
}
