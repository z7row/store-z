"use client";

import { Ruler } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import type { Category } from "@/lib/types";

const SHOE_ROWS = [
  ["40", "25.5"],
  ["41", "26"],
  ["42", "26.5"],
  ["43", "27.5"],
  ["44", "28"],
  ["45", "29"],
  ["46", "29.5"],
];

const CLOTHING_ROWS = [
  ["S", "92–96"],
  ["M", "96–100"],
  ["L", "100–104"],
  ["XL", "104–108"],
  ["XXL", "108–114"],
];

export function SizeGuide({ category }: { category: Category }) {
  const isShoes = category === "sneakers";
  const rows = isShoes ? SHOE_ROWS : CLOTHING_ROWS;

  return (
    <Dialog>
      <DialogTrigger className="inline-flex items-center gap-1.5 text-xs font-medium text-ink underline underline-offset-4 hover:text-mute">
        <Ruler className="h-3.5 w-3.5" strokeWidth={1.75} />
        دليل المقاسات
      </DialogTrigger>
      <DialogContent className="p-6 md:p-8">
        <DialogTitle className="type-h2">
          {isShoes ? "دليل مقاسات السنيكرز" : "دليل مقاسات الملابس"}
        </DialogTitle>
        <DialogDescription className="mt-2">
          {isShoes
            ? "قيس طول رجلك من الكعب لأطول صباع، واختار المقاس الأقرب."
            : "المقاسات مبنية على محيط الصدر. القصّة عندنا مريحة مش ضيقة."}
        </DialogDescription>

        <div className="mt-5 overflow-hidden border border-hairline-soft">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-cloud text-ink">
                <th className="px-4 py-3 text-start font-medium">المقاس</th>
                <th className="px-4 py-3 text-start font-medium">
                  {isShoes ? "طول القدم (سم)" : "محيط الصدر (سم)"}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([size, value]) => (
                <tr key={size} className="border-t border-hairline-soft">
                  <td className="tnum px-4 py-2.5 font-medium">{size}</td>
                  <td className="tnum px-4 py-2.5 text-mute">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-mute">
          لو بينك وبين مقاسين، اختار الأكبر. ولو محتار، ابعتلنا على واتساب
          وهنساعدك تختار.
        </p>
      </DialogContent>
    </Dialog>
  );
}
