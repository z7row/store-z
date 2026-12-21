"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { ClientStore } from "@/lib/client/store-config";

interface BrandingValue {
  store: ClientStore | null;
  loading: boolean;
}

const BrandingContext = createContext<BrandingValue>({ store: null, loading: false });

export function useBranding() {
  return useContext(BrandingContext);
}

// Client-side store map for URL-based branding without database lookups.
// Populated from data/stores.json - add new stores via the dashboard.
// This map enables instant ?store= slug branding without API fetch on initial render.
const STORE_MAP: Record<string, ClientStore> = {
  "zeyad-x": {
    slug: "zeyad-x",
    client: "zeyad",
    name: "Zeyad x",
    type: "mobile",
    color1: "#FF0000",
    color2: "#000000",
    createdAt: "2026-12-21T06:57:20.163Z",
  },
  "store-mxwxzsxh": {
    slug: "store-mxwxzsxh",
    client: "Doloremque earum lab",
    name: "مصري",
    type: "fashion",
    color1: "#111111",
    color2: "#ffffff",
    createdAt: "2026-12-21T07:17:22.613Z",
  },
  "zeyad-maher": {
    slug: "zeyad-maher",
    client: "اختبار يا جدعان",
    name: "Zeyad Maher",
    type: "mobile",
    color1: "#111111",
    color2: "#ffffff",
    createdAt: "2026-12-21T08:06:23.739Z",
  },
  // To add new stores: use the dashboard → "إنشاء متجر" → will auto-add to this map
  // or manually add entries following the format above;
};

export function BrandingProvider({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();
  const slug = searchParams.get("store");
  const hasSlug = !!slug;

  // Initial state: if ?store=slug is present, look it up in the client-side map
  // otherwise store is null and we show no branded styling
  const [store, setStore] = useState<ClientStore | null>(
    hasSlug ? (STORE_MAP[slug] ?? null) : null
  );
  const [loading, setLoading] = useState(hasSlug ? !!STORE_MAP[slug] : false);

  // If slug changed (SPA navigation), re-lookup without re-fetching API
  useEffect(() => {
    if (!slug) {
      setStore(null);
      setLoading(false);
      return;
    }
    const found = STORE_MAP[slug] ?? null;
    if (found !== store) {
      setStore(found);
      setLoading(!!found);
    }
  }, [slug, store]);

  // Apply branding colors/attrs to <html> immediately based on the store state
  useEffect(() => {
    const root = document.documentElement;
    if (!store) {
      root.removeAttribute("data-branded");
      root.style.removeProperty("--color-ink");
      root.style.removeProperty("--color-canvas");
      root.style.removeProperty("--color-cloud");
      root.style.removeProperty("--color-hairline");
      root.style.removeProperty("--color-hairline-soft");
      root.style.removeProperty("--color-sale");
      root.style.removeProperty("--color-success");
      document.title = "Store x";
      return;
    }
    root.setAttribute("data-branded", "true");
    root.style.setProperty("--color-ink", store.color1);
    root.style.setProperty("--color-canvas", store.color2);
    root.style.setProperty("--color-cloud", store.color2 + "20");
    root.style.setProperty("--color-hairline-soft", store.color2 + "40");
    root.style.setProperty("--color-hairline", store.color2 + "60");
    root.style.setProperty("--color-sale", store.color1);
    root.style.setProperty("--color-success", store.color1);
    document.title = `${store.name} — ${store.client}`;
  }, [store]);

  // Keep existing link-rewriting + MutationObserver for dynamic SPA updates
  useEffect(() => {
    const preserve = (href: string) => {
      if (!href.startsWith("/")) return href;
      try {
        const url = new URL(href, window.location.origin);
        if (url.pathname.startsWith("/api/")) return href;
        url.searchParams.set("store", store?.slug ?? "");
        return `${url.pathname}${url.search}${url.hash}`;
      } catch {
        return href;
      }
    };
    const applyToLinks = () => {
      document.querySelectorAll<HTMLAnchorElement>("a[href^=\"/\"]").forEach((anchor) => {
        const raw = anchor.getAttribute("href") ?? "";
        if (raw.includes("store=")) return;
        anchor.dataset.originalHref ??= raw;
        anchor.setAttribute("href", preserve(anchor.dataset.originalHref));
      });
    };
    applyToLinks();
    let frame = 0;
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(applyToLinks);
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["href"],
    });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [store]);

  const value = useMemo(() => ({ store, loading }), [store, loading]);
  return <BrandingContext.Provider value={value}>{children}</BrandingContext.Provider>;
}