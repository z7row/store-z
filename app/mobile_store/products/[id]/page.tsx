import type { Metadata } from "next";
import { MobileProductDetail } from "@/components/mobile/product-detail";
import { SEED_PRODUCTS } from "@/lib/mobile/seed";

interface PageProps { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = SEED_PRODUCTS.find((item) => item.id === id);
  if (!product) return { title: "تفاصيل المنتج" };
  return { title: product.name, description: product.description, openGraph: { title: product.name, description: product.description, images: [product.images[0]] } };
}

export default async function MobileProductPage({ params }: PageProps) {
  const { id } = await params;
  return <MobileProductDetail id={id} />;
}

export function generateStaticParams() { return SEED_PRODUCTS.map((product) => ({ id: product.id })); }
