import { NextResponse } from "next/server";
import { isDashboardAuthed } from "@/lib/client/auth";
import { deleteStore, readStores } from "@/lib/client/store-data";
import { writeStore } from "@/lib/client/store-data";
import type { ClientStore } from "@/lib/client/store-config";

export const runtime = "nodejs";

interface Ctx { params: Promise<{ slug: string }> }

export async function GET(_request: Request, { params }: Ctx) {
  const { slug } = await params;
  const store = (await readStores())[slug];
  if (!store) return NextResponse.json({ error: "غير موجود" }, { status: 404 });
  return NextResponse.json(store);
}

export async function PUT(request: Request, { params }: Ctx) {
  if (!(await isDashboardAuthed())) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  const { slug } = await params;
  const stores = await readStores();
  const existing = stores[slug];
  if (!existing) return NextResponse.json({ error: "غير موجود" }, { status: 404 });
  const body = (await request.json().catch(() => null)) as Partial<ClientStore> | null;
  const updated: ClientStore = { ...existing, ...body, slug };
  await writeStore(updated);
  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: Ctx) {
  if (!(await isDashboardAuthed())) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  const { slug } = await params;
  await deleteStore(slug);
  return NextResponse.json({ ok: true });
}
