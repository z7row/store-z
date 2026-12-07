"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    onLogin();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div className="border-b border-hairline-soft">
        <div className="container-store flex h-14 items-center justify-between">
          <Logo />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 hover:underline"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            رجوع للمتجر
          </Link>
        </div>
      </div>

      <div className="container-store flex flex-1 items-center justify-center py-12">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-cloud px-3 py-1 text-[11px] font-medium text-ink">
              تجريبي
            </span>
          </div>
          <h1 className="type-h1 mt-4 text-[28px]">دخول لوحة التحكم</h1>
          <p className="mt-2 text-sm leading-relaxed text-mute">
            دي نسخة تجريبية للعرض. أي اسم مستخدم وكلمة مرور هيشتغلوا، ومفيش
            بيانات بتتبعت لأي سيرفر.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <Label htmlFor="admin-username">اسم المستخدم</Label>
              <Input
                id="admin-username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="admin"
                autoComplete="username"
                required
              />
            </div>
            <div>
              <Label htmlFor="admin-password">كلمة المرور</Label>
              <Input
                id="admin-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                required
              />
            </div>
            <Button type="submit" className="w-full">
              <LockKeyhole className="h-4 w-4" strokeWidth={1.75} />
              دخول
            </Button>
          </form>

          <p className="mt-4 border-t border-hairline-soft pt-4 text-[11px] leading-relaxed text-mute">
            ملاحظة: الدخول ده شكلي فقط للتجربة — مفيش حماية حقيقية ولا قاعدة
            بيانات.
          </p>
        </div>
      </div>
    </div>
  );
}
