import { NextResponse } from "next/server";
import { readStores } from "@/lib/client/store-data";
import { storeBasePath } from "@/lib/client/store-config";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("store") ?? "";
  const store = (await readStores())[slug];
  if (!store) return NextResponse.redirect(new URL("/", request.url));
  const base = storeBasePath(store.type);
  const url = new URL(base, request.url);
  url.searchParams.set("store", store.slug);
  return NextResponse.redirect(url);
}
