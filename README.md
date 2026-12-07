# Store x — سنيكرز واستريت وير

متجر تجريبي لسنيكرز واستريت وير، مبني بـ Next.js 15 (App Router)، TypeScript،
Tailwind، shadcn/ui، و Zustand. كل البيانات محلية في المتصفح (localStorage) —
مفيش backend ولا قاعدة بيانات ولا APIs خارجية.

## التشغيل

```bash
npm install
npm run dev
```

افتح http://localhost:3000

```bash
npm run build
npm run start
npm run lint
```

## الصفحات

- `/` — الرئيسية
- `/products` — كل المنتجات مع فلاتر ومقاسات وأسعار وماركات
- `/products/[id]` — صفحة المنتج
- `/checkout` — إتمام الطلب
- `/track` — تتبع الطلب (جرّب `EG-10481`)
- `/admin` — لوحة تحكم تجريبية (أي اسم مستخدم وكلمة مرور)
- `/returns` — الشحن والاسترجاع

## ملاحظات

- البيانات الأولية في `lib/seed.ts` (17 منتج و6 طلبات).
- Zustand store في `lib/store.ts` مع persist على `localStorage`.
- رقم واتساب تجريبي في `lib/utils.ts` (`WHATSAPP_NUMBER`).
- الصور من `public/products` فقط.
