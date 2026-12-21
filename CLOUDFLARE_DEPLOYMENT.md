# 🚀 توثيق النشر على Cloudflare (OpenNext) — سكة / Store x

> آخر تحديث: 2026-12-07 — **المشروع منشور بنجاح على Cloudflare.**

## الحالة النهائية

- **الموقع المباشر:** https://store-x.zeyadmaher177.workers.dev
- **المنصة:** Cloudflare Workers
- **المكوّن:** OpenNext adapter (`@opennextjs/cloudflare`) مع Next.js 15
- **Version:** `c10db686-7839c9ffe-c13467635392`
- **Worker:** `store-x`

---

## الأوامر الصحيحة (اللي نفّذناها واللي اتعملت)

### 1. البناء (Build)

> **مهم (إصلاح ديسمبر 2026):** على Cloudflare Workers Builds، أمر البناء هو `npm run build` وأمر النشر `npx wrangler deploy`.
> `wrangler deploy` بيدور على ناتج OpenNext في `.open-next/`، و`next build` لوحده مش بينتجه.
> عشان كدا بعد `next build` فيه hook اسمه `postbuild` (`scripts/cloudflare-postbuild.mjs`) بيشغّل
> `opennextjs-cloudflare build --skipNextBuild` - **بس** لما يكون فيه متغير `WORKERS_CI` أو `CF_PAGES`
> (يعني جوه Cloudflare). محلياً البناء بيفضل `next build` عادي بدون أي تغيير.
> للبناء الكامل يدوياً: `npm run build:cf`.

```bash
SWC_NATIVE_BINDING_CACHE_SKIP_SECURITY_CHECK=1 npx opennextjs-cloudflare build
```

- النتيجة: `OpenNext build complete` ✅ — Worker saved في `.open-next/worker.js`.
- بناء Next.js داخلها: 27 route (SSG للعديد، SSG للـ products).

### 2. المعاينة المحلية (Preview)

```bash
npm run preview
```

- يعمل `opennextjs-cloudflare build && opennextjs-cloudflare preview`.
- المعاينة المحلية: `http://localhost:8787` (ليست 3000 — المنفذ 3000 كان محجوزًا من مشروع تاني `mwa`).

### 3. الرفع (Deploy)

```bash
npx opennextjs-cloudflare deploy
```

- أو عبر script: `npm run deploy` (اللي هو `opennextjs-cloudflare build && opennextjs-cloudflare deploy`).

---

## أخطاء واجهتها وطرق حلها

### أ. فشل Netlify (السبب الأساسي للمشاكل الأخيرة)

```
Failed during stage 'Reading and parsing configuration files':
When resolving config file /opt/build/repo/netlify.toml:
Configuration property plugins must be an array of objects.
```

- **السبب:** syntax خاطئ في `netlify.toml`.
- **الحل:** استخدام `[[plugins]]` (بألف تاني) بدل `[plugins]`.

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### ب. فشل الرفع على Cloudflare (قبل الإصلاح النهائي)

1. **Stale output:** `npx cf deploy` اتخذ مسار الـ vinext (`.cloudflare/output`) وبنى تاني.
   - **الحل:** حذف `.cloudflare/output` ثم إعادة الرفع.
2. **Worker name mismatch:** config كان `store-x` والـ CI متوقع `store-z`.
   - **الحل:** تعديل `cloudflare.config.ts` (name + cache worker) إلى المتوافق مع الرفع.

### ج. البناء داخل Cloudflare يحتاج:

```
SWC_NATIVE_BINDING_CACHE_SKIP_SECURITY_CHECK=1 npx opennextjs-cloudflare build
```

### د. الرفع في Cloudflare يحتاج auth:

```
CLOUDFLARE_API_TOKEN=... npx opennextjs-cloudflare deploy
# أو
cf auth login
```

---

## إعدادات OpenNext (اللي اتعملت في المشروع)

- `package.json`: أضيفت scripts:
  - `preview`: `opennextjs-cloudflare build && opennextjs-cloudflare preview`
  - `deploy`: `opennextjs-cloudflare build && opennextjs-cloudflare deploy`
  - `upload`: `opennextjs-cloudflare build && opennextjs-cloudflare upload`
  - `cf-typegen`: `wrangler types --env-interface CloudflareEnv cloudflare-env.d.ts`
- `next.config.ts`: `output: "standalone"` + dev init.
- `open-next.config.ts`: `defineCloudflareConfig`.
- `.dev.vars`: `NEXTJS_ENV=development`.
- `public/_headers`: cache headers للمصادر الثابتة.
- `.gitignore`: أضيف `.open-next/`, `.wrangler/`, `.dev.vars*`.

## الأوامر النهائية السريعة

```bash
# بناء
SWC_NATIVE_BINDING_CACHE_SKIP_SECURITY_CHECK=1 npx opennextjs-cloudflare build

# معاينة
npm run preview

# رفع
npx opennextjs-cloudflare deploy
```

## ملاحظات مهمة

- الموقع يعمل الآن على: **https://store-x.zeyadmaher177.workers.dev**
- أي تعديل في الكود محتاج: بناء + رفع جديدين.
- الـ deploy ده بيستخدم Wrangler للرفع على الـ Worker `store-x`.
