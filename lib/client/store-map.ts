import type { ClientStore } from "./store-config";

export const BRANDING_STORAGE_KEY = "store-branding";

export const BRANDING_DEFAULT_COLOR_1 = "#111111";
export const BRANDING_DEFAULT_COLOR_2 = "#ffffff";

// Stores known to the client bundle. URL parameters always win over this map,
// so a shared link works even for stores that are not listed here.
// Populated from data/stores.json - add new stores via the dashboard.
export const STORE_MAP: Record<string, ClientStore> = {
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
};
