import { NextResponse } from "next/server";
import { isDashboardAuthed } from "@/lib/client/auth";
import { readStores, writeStore } from "@/lib/client/store-data";
import { isValidHex, normalizeSlug, type ClientStore, type StoreType } from "@/lib/client/store-config";

export const runtime = "nodejs";

export async function GET() {
  if (!(await isDashboardAuthed())) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  return NextResponse.json(await readStores());
}

export async function POST(request: Request) {
  if (!(await isDashboardAuthed())) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  const body = (await request.json().catch(() => null)) as Partial<ClientStore> | null;
  const client = body?.client?.trim() ?? "";
  const name = body?.name?.trim() ?? "";
  const type = body?.type as StoreType;
  const color1 = body?.color1?.trim() || "#111111";
  const color2 = body?.color2?.trim() || "#ffffff";
  if (!client || !name || (type !== "fashion" && type !== "mobile") || !isValidHex(color1) || !isValidHex(color2)) {
    return NextResponse.json({ error: "بيانات غير كاملة أو غير صحيحة" }, { status: 400 });
  }
  const store: ClientStore = {
    slug: normalizeSlug(body?.slug || name) || `store-${Date.now().toString(36)}`,
    client, name, type, color1, color2,
    createdAt: new Date().toISOString(),
  };
  await writeStore(store);
  return NextResponse.json(store, { status: 201 });
}
