"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export function DashboardLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    const res = await fetch("/api/dashboard/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    if (!res.ok) {
      toast.error("الباسورد غلط");
      return;
    }
    router.refresh();
  }

  return (
    <div className="container-store flex min-h-[70vh] items-center justify-center py-12">
      <form onSubmit={submit} className="w-full max-w-sm border border-hairline-soft p-6 md:p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cloud"><Lock className="h-5 w-5" strokeWidth={1.75} /></div>
        <h1 className="type-h2 mt-5">لوحة التحكم</h1>
        <p className="mt-1 text-sm text-mute">ادخل الباسورد عشان تفتح لوحة إعداد المتاجر.</p>
        <div className="mt-6">
          <Label htmlFor="password">الباسورد</Label>
          <Input id="password" type="password" autoFocus value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </div>
        <Button type="submit" className="mt-5 w-full" disabled={loading || !password}>{loading ? "جاري التحقق..." : "دخول"}</Button>
      </form>
    </div>
  );
}
