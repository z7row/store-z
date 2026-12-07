import { Suspense } from "react";
import type { Metadata } from "next";
import { TrackOrder } from "@/components/track-order";

export const metadata: Metadata = {
  title: "تتبع الطلب",
  description: "اعرف حالة طلبك من Store x: جديد، مؤكد، تم الشحن، تم التوصيل.",
};

export default function TrackPage() {
  return (
    <Suspense
      fallback={
        <div className="container-store py-10">
          <div className="mx-auto max-w-2xl space-y-4">
            <div className="h-12 w-12 animate-pulse rounded-full bg-cloud" />
            <div className="h-8 w-40 animate-pulse bg-cloud" />
            <div className="h-12 w-full animate-pulse rounded-full bg-cloud" />
          </div>
        </div>
      }
    >
      <TrackOrder />
    </Suspense>
  );
}
