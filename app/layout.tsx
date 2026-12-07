import type { Metadata, Viewport } from "next";
import { Readex_Pro } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const readex = Readex_Pro({
  subsets: ["arabic", "latin"],
  variable: "--font-readex",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "سكة — سنيكرز واستريت وير",
    template: "%s | سكة",
  },
  description:
    "سكة: سنيكرز وتيشيرتات وهوديز بستايل الشارع. شحن لكل المحافظات والدفع عند الاستلام.",
  metadataBase: new URL("https://sekka.example"),
  openGraph: {
    title: "سكة — سنيكرز واستريت وير",
    description:
      "سنيكرز وتيشيرتات وهوديز بستايل الشارع. شحن لكل محافظات مصر.",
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
  return (
    <html lang="ar" dir="rtl" className={readex.variable}>
      <body>
        {children}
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
