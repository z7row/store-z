import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/order-confirmation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: "تأكيد الطلب",
  robots: { index: false },
};

export default async function ConfirmationPage({ params }: PageProps) {
  const { id } = await params;
  return <OrderConfirmation id={id} />;
}
