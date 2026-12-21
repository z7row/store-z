import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { password?: string } | null;
  const expected = process.env.DASHBOARD_PASSWORD_HASH ?? "";
  if (!expected) {
    return NextResponse.json({ error: "DASHBOARD_PASSWORD_HASH غير معرّف في .env.local" }, { status: 500 });
  }
  const actual = sha256(body?.password ?? "");
  const valid = expected.length === actual.length && timingSafeEqual(Buffer.from(actual, "hex"), Buffer.from(expected, "hex"));
  if (!valid) return NextResponse.json({ error: "الباسورد غلط" }, { status: 401 });

  const response = NextResponse.json({ ok: true });
  response.cookies.set("dashboard_auth", sha256(expected), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
    secure: process.env.NODE_ENV === "production",
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete("dashboard_auth");
  return response;
}
