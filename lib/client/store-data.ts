import fs from "node:fs/promises";
import path from "node:path";
import type { ClientStore, StoreMap } from "./store-config";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "stores.json");

async function ensureFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(FILE);
  } catch {
    await fs.writeFile(FILE, "{}", "utf8");
  }
}

export async function readStores(): Promise<StoreMap> {
  try {
    await ensureFile();
    const raw = await fs.readFile(FILE, "utf8");
    const parsed = JSON.parse(raw) as StoreMap;
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    // read-only filesystem (e.g. Cloudflare Workers) or corrupt file
    return {};
  }
}

export async function writeStore(store: ClientStore): Promise<void> {
  const stores = await readStores();
  stores[store.slug] = store;
  await fs.writeFile(FILE, JSON.stringify(stores, null, 2), "utf8");
}

export async function deleteStore(slug: string): Promise<void> {
  const stores = await readStores();
  delete stores[slug];
  await fs.writeFile(FILE, JSON.stringify(stores, null, 2), "utf8");
}
