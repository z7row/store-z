import type { Metadata } from "next";
import { ProductDetail } from "@/components/product-detail";
import { SEED_PRODUCTS } from "@/lib/seed";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = SEED_PRODUCTS.find((item) => item.id === id);
  if (!product) return { title: "تفاصيل المنتج" };
  return {
    title: product.name,
    description: `${product.description} — ${product.name} من ${product.brand}.`,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.images[0]],
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  return <ProductDetail id={id} />;
}

export function generateStaticParams() {
  return SEED_PRODUCTS.map((product) => ({ id: product.id }));
}
