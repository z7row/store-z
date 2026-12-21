export type Category = "phones" | "headphones" | "watches";

export const CATEGORY_LABELS: Record<Category, string> = {
  phones: "موبايلات",
  headphones: "سماعات",
  watches: "ساعات",
};

export const CATEGORY_SLUGS: Category[] = ["phones", "headphones", "watches"];

export type Condition = "new" | "used";
export const CONDITION_LABELS: Record<Condition, string> = {
  new: "جديد",
  used: "مستعمل",
};

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  condition: Condition;
  price: number;
  oldPrice?: number;
  images: string[];
  specs: string[]; // e.g. storage/ram
  colors: ProductColor[];
  stock: number;
  description: string;
  createdAt: string;
  sales: number;
}

export interface CartItem {
  productId: string;
  spec: string;
  color: string;
  quantity: number;
}

export type PaymentMethod = "cash" | "vodafone_cash" | "instapay";

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  cash: "الدفع عند الاستلام",
  vodafone_cash: "فودافون كاش",
  instapay: "إنستاباي",
};

export type OrderStatus = "new" | "confirmed" | "shipped" | "delivered";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: "جديد",
  confirmed: "مؤكد",
  shipped: "تم الشحن",
  delivered: "تم التوصيل",
};

export const ORDER_STATUS_FLOW: OrderStatus[] = [
  "new",
  "confirmed",
  "shipped",
  "delivered",
];

export interface Customer {
  name: string;
  phone: string;
  governorate: string;
  address: string;
  notes?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  spec: string;
  color: string;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  customer: Customer;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  subtotal: number;
  shippingFee: number;
  total: number;
  createdAt: string;
}

export type ProductInput = Omit<Product, "id" | "createdAt" | "sales"> & {
  id?: string;
  createdAt?: string;
  sales?: number;
};
