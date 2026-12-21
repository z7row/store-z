import { AnnouncementBar } from "@/components/announcement-bar";
import { MobileStoreHydrator } from "@/components/mobile/store-hydrator";
import { MobileHeader } from "@/components/mobile/header";
import { MobileFooter } from "@/components/mobile/footer";

export const metadata = {
  title: { default: "متجر الموبايلات", template: "%s | Store x" },
  description: "موبايلات جديدة ومستعملة، سماعات وساعات، بكل الفئات والشركات.",
};

export default function MobileStoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <MobileStoreHydrator />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-canvas">انتقل إلى المحتوى</a>
      <AnnouncementBar />
      <MobileHeader />
      <main id="main-content" className="flex-1">{children}</main>
      <MobileFooter />
    </div>
  );
}
