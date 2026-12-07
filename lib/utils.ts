import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

export function formatNumber(value: number) {
  return numberFormatter.format(value);
}

export function formatEGP(value: number) {
  return `${formatNumber(value)} ج.م`;
}

export function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function formatShortDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
      day: "numeric",
      month: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/** Placeholder number — replace with the real store number before launch. */
export const WHATSAPP_NUMBER = "201001234567";

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const PHONE_REGEX = /^01[0125][0-9]{8}$/;

export function isValidEgyptianPhone(phone: string) {
  return PHONE_REGEX.test(phone.replace(/\s|-/g, ""));
}

export function cartWhatsAppMessage(
  items: {
    name: string;
    size: string;
    color: string;
    quantity: number;
    price: number;
  }[],
  total: number,
) {
  const lines = items.map(
    (item) =>
      `• ${item.name} — مقاس ${item.size} — ${item.color} — عدد ${item.quantity} — ${formatEGP(
        item.price * item.quantity,
      )}`,
  );
  return [
    "أهلاً، عايز أطلب من Store x:",
    ...lines,
    "",
    `الإجمالي: ${formatEGP(total)}`,
  ].join("\n");
}

export function productWhatsAppMessage(
  name: string,
  price: number,
  size: string,
  color: string,
  quantity: number,
) {
  return [
    "أهلاً، عايز أطلب من Store x:",
    `• ${name} — مقاس ${size} — ${color} — عدد ${quantity}`,
    "",
    `الإجمالي: ${formatEGP(price * quantity)}`,
  ].join("\n");
}
