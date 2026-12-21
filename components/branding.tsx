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

function hexToRgb(hex: string) {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function BrandingProvider({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();
  const slug = searchParams.get("store");
  const [store, setStore] = useState<ClientStore | null>(null);
  const [loading, setLoading] = useState(Boolean(slug));

  useEffect(() => {
    if (!slug) {
      setStore(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch(`/api/stores/${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ClientStore | null) => {
        if (!cancelled) setStore(data);
      })
      .catch(() => {
        if (!cancelled) setStore(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [slug]);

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
      return;
    }
    const a = hexToRgb(store.color1);
    const b = hexToRgb(store.color2);
    const mix = (from: { r: number; g: number; b: number }, to: { r: number; g: number; b: number }, t: number) => {
      const c = (x: number, y: number) => Math.round(x + (y - x) * t);
      return `rgb(${c(from.r, to.r)}, ${c(from.g, to.g)}, ${c(from.b, to.b)})`;
    };
    root.setAttribute("data-branded", "true");
    root.style.setProperty("--color-ink", store.color1);
    root.style.setProperty("--color-canvas", store.color2);
    root.style.setProperty("--color-cloud", mix(b, a, 0.06));
    root.style.setProperty("--color-hairline-soft", mix(b, a, 0.14));
    root.style.setProperty("--color-hairline", mix(b, a, 0.28));
    root.style.setProperty("--color-sale", store.color1);
    root.style.setProperty("--color-success", store.color1);
    document.title = `${store.name} — ${store.client}`;

    const preserve = (href: string) => {
      if (!href.startsWith("/")) return href;
      try {
        const url = new URL(href, window.location.origin);
        if (url.pathname.startsWith("/api/")) return href;
        url.searchParams.set("store", store.slug);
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
