"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { ClientStore } from "@/lib/client/store-config";
import {
  BRANDING_DEFAULT_COLOR_1,
  BRANDING_DEFAULT_COLOR_2,
  BRANDING_STORAGE_KEY,
  STORE_MAP,
} from "@/lib/client/store-map";

interface BrandingValue {
  store: ClientStore | null;
  loading: boolean;
}

const BrandingContext = createContext<BrandingValue>({ store: null, loading: false });

export function useBranding() {
  return useContext(BrandingContext);
}

function validHex(value: string | null | undefined, fallback: string) {
  return value && /^#[0-9a-fA-F]{6}$/.test(value) ? value : fallback;
}

function hexToRgb(hex: string) {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

// Builds the branding straight from the URL parameters - no API call.
export function brandingFromParams(params: URLSearchParams): ClientStore | null {
  const slug = params.get("store");
  if (!slug) return null;
  const known = STORE_MAP[slug];
  const type = params.get("type");
  return {
    slug,
    client: params.get("client") ?? known?.client ?? "",
    name: params.get("name") ?? known?.name ?? slug,
    type: type === "mobile" || type === "fashion" ? type : (known?.type ?? "fashion"),
    color1: validHex(params.get("c1") ?? known?.color1, BRANDING_DEFAULT_COLOR_1),
    color2: validHex(params.get("c2") ?? known?.color2, BRANDING_DEFAULT_COLOR_2),
    createdAt: known?.createdAt ?? "",
  };
}

function readStoredBranding(): ClientStore | null {
  try {
    const raw = window.sessionStorage.getItem(BRANDING_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ClientStore | null;
    return parsed && typeof parsed === "object" && parsed.slug ? parsed : null;
  } catch {
    return null;
  }
}

export function BrandingProvider({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const [store, setStore] = useState<ClientStore | null>(null);

  // Resolve after hydration so server and first client render always match.
  // The boot script already applied the colors before paint, so nothing flashes.
  useEffect(() => {
    const fromUrl = brandingFromParams(new URLSearchParams(query));
    if (fromUrl) {
      try {
        window.sessionStorage.setItem(BRANDING_STORAGE_KEY, JSON.stringify(fromUrl));
      } catch {
        // storage can be unavailable (private mode) - branding still applies
      }
      setStore(fromUrl);
    } else {
      setStore(readStoredBranding());
    }
  }, [query]);

  useEffect(() => {
    if (!store) return;
    const root = document.documentElement;
    const a = hexToRgb(store.color1);
    const b = hexToRgb(store.color2);
    const mix = (
      from: { r: number; g: number; b: number },
      to: { r: number; g: number; b: number },
      t: number,
    ) => {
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
    document.title = store.client ? `${store.name} — ${store.client}` : store.name;
  }, [store]);

  const value = useMemo(() => ({ store, loading: false }), [store]);
  return <BrandingContext.Provider value={value}>{children}</BrandingContext.Provider>;
}
