import { Suspense } from "react";
import type { Metadata } from "next";
import { MobileTrackOrder } from "@/components/mobile/track-order";

export const metadata: Metadata = { title: "تتبع الطلب", description: "تابع حالة طلبك في متجر الموبايلات." };

export default function MobileTrackPage() {
  return <Suspense fallback={<div className="container-store py-10"><div className="h-8 w-48 animate-pulse bg-cloud" /></div>}><MobileTrackOrder /></Suspense>;
}
