import type { Metadata, Viewport } from "next";
import { Readex_Pro } from "next/font/google";
import { Suspense } from "react";
import { Toaster } from "sonner";
import { BrandingProvider } from "@/components/branding";
import { buildBootScript } from "@/lib/client/boot-script";
import "./globals.css";

const readex = Readex_Pro({
  subsets: ["arabic", "latin"],
  variable: "--font-readex",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Store x",
    template: "%s | Store x",
  },
  description:
    "Store x: تيشيرتات وهوديز بستايل الشارع. شحن لكل المحافظات والدفع عند الاستلام.",
  metadataBase: new URL("https://storex.example"),
  openGraph: {
    title: "Store x",
    description:
      "تيشيرتات وهوديز بستايل الشارع. شحن لكل محافظات مصر.",
    locale: "ar_EG",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const bootScript = buildBootScript();
  return (
    <html
      lang="ar"
      dir="rtl"
      className={readex.variable}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <Suspense fallback={null}>
          <BrandingProvider>{children}</BrandingProvider>
        </Suspense>
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              borderRadius: "0px",
              background: "#111111",
              color: "#ffffff",
              fontFamily: "var(--font-readex), sans-serif",
              border: "none",
              boxShadow: "none",
            },
          }}
        />
      </body>
    </html>
  );
}
