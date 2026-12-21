import { NextResponse } from "next/server";
import { readStores } from "@/lib/client/store-data";
import { storeBasePath, storeBrandingParams } from "@/lib/client/store-config";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("store") ?? "";
  const store = (await readStores())[slug];
  if (!store) return NextResponse.redirect(new URL("/", request.url));
  const url = new URL(storeBasePath(store.type), request.url);
  url.search = storeBrandingParams(store);
  return NextResponse.redirect(url);
}
