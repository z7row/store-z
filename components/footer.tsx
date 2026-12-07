import Link from "next/link";
import {
  Camera,
  Clock,
  Mail,
  MapPin,
  Music2,
  Phone,
  Users,
} from "lucide-react";
import { Logo } from "./logo";
import { WHATSAPP_NUMBER } from "@/lib/utils";

const socials = [
  { label: "إنستجرام", href: "https://instagram.com", icon: Camera },
  { label: "فيسبوك", href: "https://facebook.com", icon: Users },
  { label: "تيك توك", href: "https://tiktok.com", icon: Music2 },
];

export function Footer() {
  return (
    <footer className="border-t border-hairline-soft bg-canvas">
      <div className="container-store grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">
            سنيكرز وتيشيرتات وهوديز بستايل الشارع المصري. قطع مختارة بعناية،
            وشحن لكل المحافظات.
          </p>
          <div className="mt-5 flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cloud text-ink transition-colors hover:bg-ink hover:text-canvas"
              >
                <social.icon className="h-4 w-4" strokeWidth={1.75} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="روابط التسوق">
          <h2 className="text-sm font-medium text-ink">تسوق</h2>
          <ul className="mt-4 space-y-3 text-sm text-mute">
            <li>
              <Link href="/products?category=sneakers" className="hover:text-ink">
                سنيكرز
              </Link>
            </li>
            <li>
              <Link href="/products?category=tshirts" className="hover:text-ink">
                تيشيرتات
              </Link>
            </li>
            <li>
              <Link href="/products?category=tops" className="hover:text-ink">
                ملابس علوية
              </Link>
            </li>
            <li>
              <Link href="/products?sort=newest" className="hover:text-ink">
                وصل حديثاً
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="روابط المساعدة">
          <h2 className="text-sm font-medium text-ink">مساعدة</h2>
          <ul className="mt-4 space-y-3 text-sm text-mute">
            <li>
              <Link href="/track" className="hover:text-ink">
                تتبع طلبك
              </Link>
            </li>
            <li>
              <Link href="/returns" className="hover:text-ink">
                سياسة الاستبدال والاسترجاع
              </Link>
            </li>
            <li>
              <Link href="/returns#shipping" className="hover:text-ink">
                الشحن والتوصيل
              </Link>
            </li>
            <li>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink"
              >
                تواصل معنا
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-medium text-ink">تواصل</h2>
          <ul className="mt-4 space-y-3 text-sm text-mute">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
              <a href="tel:+201001234567" dir="ltr" className="hover:text-ink">
                +20 100 123 4567
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
              <a href="mailto:hello@storex.eg" className="hover:text-ink">
                hello@storex.eg
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>٧ شارع البطل أحمد عبد العزيز، المهندسين، الجيزة</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>كل يوم من ١٠ صباحاً لـ ١٠ مساءً</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-hairline-soft">
        <div className="container-store flex flex-col items-center justify-between gap-3 py-5 text-xs text-mute sm:flex-row">
          <p>© 2026 Store x. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-cloud px-3 py-1 text-[11px] font-medium text-ink">
              نسخة تجريبية
            </span>
            <span>الأسعار بالجنيه المصري</span>
          </div>
        </div>
      </div>
      <p className="border-t border-hairline-soft py-5 text-center text-[11px] text-mute">
        صنع هذا المتجر بواسطة{" "}
        <a
          href="https://z7row.zeyadmaher177.workers.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-ink underline underline-offset-2"
        >
          z7row
        </a>
        .
      </p>
    </footer>
  );
}
