import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="border-b border-hairline-soft">
        <div className="container-store flex h-14 items-center">
          <Logo />
        </div>
      </div>

      <main className="container-store flex flex-1 items-center justify-center py-16">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cloud">
            <SearchX className="h-7 w-7 text-ink" strokeWidth={1.75} />
          </div>
          <p className="tnum mt-6 text-sm font-medium text-mute">404</p>
          <h1 className="type-h1 mt-2">الصفحة مش موجودة</h1>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            يمكن اللينك قديم أو اتكتب غلط. متقلقش، التشكيلة كلها مستنياك.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-8 text-sm font-medium text-canvas transition-colors hover:bg-charcoal"
            >
              الصفحة الرئيسية
            </Link>
            <Link
              href="/products"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-hairline px-8 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-cloud"
            >
              كل المنتجات
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </main>

      <div className="border-t border-hairline-soft">
        <div className="container-store flex flex-col items-center justify-between gap-2 py-5 text-xs text-mute sm:flex-row">
          <p>© 2026 Store x. جميع الحقوق محفوظة.</p>
          <span className="rounded-full bg-cloud px-3 py-1 text-[11px] font-medium text-ink">
            نسخة تجريبية
          </span>
        </div>
      </div>
    </div>
  );
}
