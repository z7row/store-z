"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Copy, ExternalLink, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { STORE_TYPE_LABELS, storeBasePath, type ClientStore, type StoreMap, type StoreType } from "@/lib/client/store-config";

const DEFAULT_COLOR_1 = "#111111";
const DEFAULT_COLOR_2 = "#ffffff";

export function DashboardClient() {
  const [stores, setStores] = useState<StoreMap>({});
  const [loading, setLoading] = useState(true);
  const [client, setClient] = useState("");
  const [name, setName] = useState("");
  const [type, setType] = useState<StoreType>("fashion");
  const [color1, setColor1] = useState(DEFAULT_COLOR_1);
  const [color2, setColor2] = useState(DEFAULT_COLOR_2);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState("");

  async function load() {
    const res = await fetch("/api/stores", { cache: "no-store" });
    if (res.ok) setStores(await res.json());
    setLoading(false);
  }

  useEffect(() => { void load(); }, []);

  async function create(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    const res = await fetch("/api/stores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client, name, type, color1, color2 }),
    });
    setSaving(false);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { toast.error(data.error ?? "حصل خطأ"); return; }
    toast.success("اتعمل الرابط");
    setClient(""); setName(""); setColor1(DEFAULT_COLOR_1); setColor2(DEFAULT_COLOR_2);
    await load();
  }

  async function remove(slug: string) {
    const res = await fetch(`/api/stores/${slug}`, { method: "DELETE" });
    if (!res.ok) { toast.error("مش قادر أمسح المتجر"); return; }
    toast.success("اتمسح المتجر");
    await load();
  }

  function fullLink(store: ClientStore) {
    const base = storeBasePath(store.type);
    return `${window.location.origin}${base}${base.endsWith("/") ? "?" : "?"}store=${store.slug}`;
  }

  async function copy(slug: string) {
    const store = stores[slug];
    if (!store) return;
    await navigator.clipboard.writeText(fullLink(store));
    setCopied(slug);
    toast.success("اتنسخ الرابط");
    setTimeout(() => setCopied(""), 1800);
  }

  async function logout() {
    await fetch("/api/dashboard/login", { method: "DELETE" });
    window.location.reload();
  }

  const list = Object.values(stores).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="container-store py-8 md:py-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><h1 className="type-h1">لوحة التحكم</h1><p className="mt-1 text-sm text-mute">اعمل رابط متجر جاهز بالاسم واللونين ونوع المتجر.</p></div>
        <Button variant="outline" onClick={logout}>تسجيل الخروج</Button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start">
        <form onSubmit={create} className="border border-hairline-soft p-5 md:p-6">
          <h2 className="text-lg font-medium text-ink">متجر جديد</h2>
          <div className="mt-5 grid gap-4">
            <div><Label htmlFor="client">اسم العميل</Label><Input id="client" value={client} onChange={(e) => setClient(e.target.value)} placeholder="مثال: المصري ستور" required /></div>
            <div><Label htmlFor="name">اسم المتجر</Label><Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: المصري ستور للموبايلات" required /></div>
            <div>
              <Label htmlFor="type">نوع المتجر</Label>
              <select id="type" value={type} onChange={(e) => setType(e.target.value as StoreType)} className="h-12 w-full rounded-md border border-transparent bg-cloud px-4 text-base outline-none focus:border-ink focus:bg-canvas">
                {(Object.keys(STORE_TYPE_LABELS) as StoreType[]).map((key) => <option key={key} value={key}>{STORE_TYPE_LABELS[key]}</option>)}
              </select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="color1">اللون الأساسي</Label>
                <div className="flex items-center gap-2">
                  <input id="color1" type="color" value={color1} onChange={(e) => setColor1(e.target.value)} className="h-12 w-16 cursor-pointer rounded-md border border-hairline bg-canvas p-1" aria-label="اختر اللون الأساسي" />
                  <Input value={color1} onChange={(e) => setColor1(e.target.value)} dir="ltr" className="tnum text-start" aria-label="كود اللون الأساسي" />
                </div>
              </div>
              <div>
                <Label htmlFor="color2">اللون الثاني</Label>
                <div className="flex items-center gap-2">
                  <input id="color2" type="color" value={color2} onChange={(e) => setColor2(e.target.value)} className="h-12 w-16 cursor-pointer rounded-md border border-hairline bg-canvas p-1" aria-label="اختر اللون الثاني" />
                  <Input value={color2} onChange={(e) => setColor2(e.target.value)} dir="ltr" className="tnum text-start" aria-label="كود اللون الثاني" />
                </div>
              </div>
            </div>
            <div className="border border-hairline-soft p-4">
              <p className="text-xs text-mute">معاينة</p>
              <div className="mt-3 flex items-center justify-between p-4" style={{ backgroundColor: color2, color: color1 }}>
                <span className="text-xl font-bold">{name || "اسم المتجر"}</span>
                <span className="text-xs tracking-widest opacity-70">{STORE_TYPE_LABELS[type]}</span>
              </div>
            </div>
          </div>
          <Button type="submit" className="mt-6 w-full" disabled={saving || !client.trim() || !name.trim()}><Plus className="h-4 w-4" strokeWidth={1.75} /> {saving ? "جاري الحفظ..." : "اعمل الرابط"}</Button>
        </form>

        <div>
          <h2 className="text-lg font-medium text-ink">المتاجر والروابط</h2>
          {loading ? <div className="mt-5 space-y-2">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-24 animate-pulse bg-cloud" />)}</div>
          : list.length === 0 ? <p className="mt-5 border border-dashed border-hairline-soft p-8 text-center text-sm text-mute">لسه مفيش متاجر. اعمل أول رابط من النموذج.</p>
          : (
            <ul className="mt-5 space-y-3">
              {list.map((store) => (
                <li key={store.slug} className="border border-hairline-soft p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><p className="font-medium text-ink">{store.name}</p><p className="mt-0.5 text-xs text-mute">{store.client} · {STORE_TYPE_LABELS[store.type]}</p></div>
                    <button type="button" onClick={() => remove(store.slug)} className="flex h-8 w-8 items-center justify-center rounded-full text-stone hover:bg-cloud hover:text-sale" aria-label={`مسح ${store.name}`}><Trash2 className="h-4 w-4" strokeWidth={1.75} /></button>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="h-6 w-6 rounded-full border border-hairline" style={{ backgroundColor: store.color1 }} aria-label={`اللون الأساسي ${store.color1}`} />
                    <span className="h-6 w-6 rounded-full border border-hairline" style={{ backgroundColor: store.color2 }} aria-label={`اللون الثاني ${store.color2}`} />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => copy(store.slug)}>{copied === store.slug ? "اتنسخ" : "نسخ الرابط"}<Copy className="h-3.5 w-3.5" strokeWidth={1.75} /></Button>
                    <Button size="sm" asChild><Link href={`/api/preview?store=${store.slug}`} target="_blank">افتح الرابط<ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} /></Link></Button>
                  </div>
                  <p className="mt-2 truncate text-[11px] text-mute" dir="ltr">{typeof window !== "undefined" ? fullLink(store) : `/api/preview?store=${store.slug}`}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
