import { createHash } from "node:crypto";
import { cookies } from "next/headers";

export async function isDashboardAuthed() {
  const hash = process.env.DASHBOARD_PASSWORD_HASH;
  if (!hash) return false;
  const cookieStore = await cookies();
  const token = cookieStore.get("dashboard_auth")?.value;
  if (!token) return false;
  return token === createHash("sha256").update(hash).digest("hex");
}
