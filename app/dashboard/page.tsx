import type { Metadata } from "next";
import { isDashboardAuthed } from "@/lib/client/auth";
import { DashboardLogin } from "./login-client";
import { DashboardClient } from "./dashboard-client";

export const metadata: Metadata = { title: "لوحة التحكم" };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const authed = await isDashboardAuthed();
  return authed ? <DashboardClient /> : <DashboardLogin />;
}
