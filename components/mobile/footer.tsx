import Link from "next/link";
import { Camera, Clock, Mail, MapPin, Music2, Phone, Users } from "lucide-react";
import { Logo } from "@/components/logo";
import { WHATSAPP_NUMBER } from "@/lib/utils";

const socials = [
  { label: "إنستجرام", href: "https://instagram.com", icon: Camera },
  { label: "فيسبوك", href: "https://facebook.com", icon: Users },
  { label: "تيك توك", href: "https://tiktok.com", icon: Music2 },
];

export function MobileFooter() {
  return (
    <footer className="border-t border-hairline-soft bg-canvas">
      <div className="container-store grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">موبايلات وسماعات وساعات بكل الفئات، جديد ومستعمل بحالة مفحوصة، وشحن لكل المحافظات.</p>
          <div className="mt-5 flex items-center gap-2">
            {socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="flex h-9 w-9 items-center justify-center rounded-full bg-cloud text-ink hover:bg-ink hover:text-canvas"><social.icon className="h-4 w-4" strokeWidth={1.75} /></a>
            ))}
          </div>
        </div>
        <nav aria-label="روابط التسوق">
          <h2 className="text-sm font-medium text-ink">تسوق</h2>
          <ul className="mt-4 space-y-3 text-sm text-mute">
            <li><Link href="/mobile_store/products?category=phones" className="hover:text-ink">موبايلات</Link></li>
            <li><Link href="/mobile_store/products?condition=new" className="hover:text-ink">جديد</Link></li>
            <li><Link href="/mobile_store/products?condition=used" className="hover:text-ink">مستعمل</Link></li>
            <li><Link href="/mobile_store/products?category=headphones" className="hover:text-ink">سماعات</Link></li>
            <li><Link href="/mobile_store/products?category=watches" className="hover:text-ink">ساعات</Link></li>
          </ul>
        </nav>
        <nav aria-label="روابط المساعدة">
          <h2 className="text-sm font-medium text-ink">مساعدة</h2>
          <ul className="mt-4 space-y-3 text-sm text-mute">
            <li><Link href="/mobile_store/track" className="hover:text-ink">تتبع طلبك</Link></li>
            <li><Link href="/mobile_store/returns" className="hover:text-ink">سياسة الاستبدال والاسترجاع</Link></li>
            <li><Link href="/mobile_store/returns#shipping" className="hover:text-ink">الشحن والتوصيل</Link></li>
            <li><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-ink">تواصل معنا</a></li>
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-medium text-ink">تواصل</h2>
          <ul className="mt-4 space-y-3 text-sm text-mute">
            <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} /><a href="tel:+201001234567" dir="ltr" className="hover:text-ink">+20 100 123 4567</a></li>
            <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} /><a href="mailto:hello@storex.eg" className="hover:text-ink">hello@storex.eg</a></li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} /><span>٧ شارع البطل أحمد عبد العزيز، المهندسين، الجيزة</span></li>
            <li className="flex items-start gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} /><span>كل يوم من ١٠ صباحاً لـ ١٠ مساءً</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-hairline-soft">
        <div className="container-store flex flex-col items-center justify-between gap-3 py-5 text-xs text-mute sm:flex-row">
          <p>© 2026 متجر الموبايلات. جميع الحقوق محفوظة.</p>
          <span>الأسعار بالجنيه المصري</span>
        </div>
      </div>
    </footer>
  );
}
