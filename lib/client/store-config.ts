export type StoreType = "fashion" | "mobile";

export interface ClientStore {
  slug: string;
  client: string;
  name: string;
  type: StoreType;
  color1: string;
  color2: string;
  createdAt: string;
}

export type StoreMap = Record<string, ClientStore>;

export const STORE_TYPE_LABELS: Record<StoreType, string> = {
  fashion: "أزياء وأحذية",
  mobile: "موبايلات",
};

export function isValidHex(value: string) {
  return /^#[0-9a-fA-F]{6}$/.test(value.trim());
}

export function normalizeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

export function slugFromName(value: string) {
  return normalizeSlug(value);
}

export function storeBasePath(type: StoreType) {
  return type === "mobile" ? "/mobile_store" : "/";
}

type LinkStore = Pick<ClientStore, "slug" | "client" | "name" | "type">;

// Branding travels inside the URL so a store page opens fully branded
// without any database lookup.
export function storeBrandingParams(store: LinkStore) {
  const params = new URLSearchParams();
  params.set("store", store.slug);
  if (store.client) params.set("client", store.client);
  if (store.name) params.set("name", store.name);
  params.set("type", store.type);
  return params.toString();
}

export function storeHref(store: LinkStore) {
  return `${storeBasePath(store.type)}?${storeBrandingParams(store)}`;
}

export function storeAbsoluteUrl(origin: string, store: LinkStore) {
  return `${origin.replace(/\/$/, "")}${storeHref(store)}`;
}
