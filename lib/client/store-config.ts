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
