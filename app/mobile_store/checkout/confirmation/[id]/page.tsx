import { MobileOrderConfirmation } from "@/components/mobile/order-confirmation";

export default async function MobileConfirmationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <MobileOrderConfirmation id={id} />;
}
