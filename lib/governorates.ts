export interface Governorate {
  name: string;
  fee: number;
  region: string;
}

export const GOVERNORATES: Governorate[] = [
  { name: "القاهرة", fee: 60, region: "القاهرة الكبرى" },
  { name: "الجيزة", fee: 60, region: "القاهرة الكبرى" },
  { name: "القليوبية", fee: 65, region: "القاهرة الكبرى" },
  { name: "الإسكندرية", fee: 70, region: "الدلتا" },
  { name: "البحيرة", fee: 70, region: "الدلتا" },
  { name: "الدقهلية", fee: 70, region: "الدلتا" },
  { name: "الشرقية", fee: 70, region: "الدلتا" },
  { name: "الغربية", fee: 70, region: "الدلتا" },
  { name: "المنوفية", fee: 70, region: "الدلتا" },
  { name: "كفر الشيخ", fee: 70, region: "الدلتا" },
  { name: "دمياط", fee: 70, region: "الدلتا" },
  { name: "بورسعيد", fee: 75, region: "القناة" },
  { name: "السويس", fee: 75, region: "القناة" },
  { name: "الإسماعيلية", fee: 75, region: "القناة" },
  { name: "الفيوم", fee: 75, region: "الصعيد" },
  { name: "بني سويف", fee: 80, region: "الصعيد" },
  { name: "المنيا", fee: 85, region: "الصعيد" },
  { name: "أسيوط", fee: 90, region: "الصعيد" },
  { name: "سوهاج", fee: 95, region: "الصعيد" },
  { name: "قنا", fee: 100, region: "الصعيد" },
  { name: "الأقصر", fee: 100, region: "الصعيد" },
  { name: "أسوان", fee: 110, region: "الصعيد" },
  { name: "البحر الأحمر", fee: 130, region: "المدن الساحلية" },
  { name: "جنوب سيناء", fee: 130, region: "المدن الساحلية" },
  { name: "مطروح", fee: 120, region: "المدن الساحلية" },
  { name: "شمال سيناء", fee: 140, region: "المدن الساحلية" },
  { name: "الوادي الجديد", fee: 140, region: "المدن الساحلية" },
];

export const DEFAULT_GOVERNORATE = "القاهرة";
export const FREE_SHIPPING_THRESHOLD = 3000;

export function shippingFeeFor(subtotal: number, governorate: string): number {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  const gov = GOVERNORATES.find((g) => g.name === governorate);
  return gov ? gov.fee : 60;
}
