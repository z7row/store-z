"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { SEED_ORDERS, SEED_PRODUCTS } from "./seed";
import type {
  CartItem,
  Customer,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  ProductInput,
} from "./types";
import { slugify } from "@/lib/utils";

interface CreateOrderInput {
  customer: Customer;
  paymentMethod: PaymentMethod;
  shippingFee: number;
}

interface StoreState {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  cartOpen: boolean;
  hydrated: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (productId: string, spec: string, color: string, quantity?: number) => void;
  updateQuantity: (productId: string, spec: string, color: string, quantity: number) => void;
  removeFromCart: (productId: string, spec: string, color: string) => void;
  clearCart: () => void;
  createOrder: (input: CreateOrderInput) => Order | null;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  addProduct: (input: ProductInput) => Product;
  updateProduct: (id: string, input: ProductInput) => void;
  deleteProduct: (id: string) => void;
  setHydrated: (value: boolean) => void;
}

function nextOrderId(orders: Order[]) {
  const max = orders.reduce((acc, order) => {
    const n = Number(order.id.replace(/\D/g, ""));
    return Number.isFinite(n) && n > acc ? n : acc;
  }, 10481);
  return `MOB-${max + 1}`;
}

export const useMobileStore = create<StoreState>()(
  persist(
    (set, get) => ({
      products: SEED_PRODUCTS,
      cart: [],
      orders: SEED_ORDERS,
      cartOpen: false,
      hydrated: false,
      setCartOpen: (open) => set({ cartOpen: open }),
      setHydrated: (value) => set({ hydrated: value }),

      addToCart: (productId, spec, color, quantity = 1) => {
        const product = get().products.find((p) => p.id === productId);
        if (!product || product.stock < 1) return;
        set((state) => {
          const existing = state.cart.find(
            (item) => item.productId === productId && item.spec === spec && item.color === color,
          );
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item === existing
                  ? { ...item, quantity: Math.min(product.stock, item.quantity + quantity) }
                  : item,
              ),
              cartOpen: true,
            };
          }
          return {
            cart: [...state.cart, { productId, spec, color, quantity: Math.min(product.stock, quantity) }],
            cartOpen: true,
          };
        });
      },

      updateQuantity: (productId, spec, color, quantity) => {
        const product = get().products.find((p) => p.id === productId);
        const max = product ? product.stock : 1;
        set((state) => ({
          cart:
            quantity <= 0
              ? state.cart.filter((item) => !(item.productId === productId && item.spec === spec && item.color === color))
              : state.cart.map((item) =>
                  item.productId === productId && item.spec === spec && item.color === color
                    ? { ...item, quantity: Math.min(quantity, max) }
                    : item,
                ),
        }));
      },

      removeFromCart: (productId, spec, color) =>
        set((state) => ({
          cart: state.cart.filter((item) => !(item.productId === productId && item.spec === spec && item.color === color)),
        })),

      clearCart: () => set({ cart: [] }),

      createOrder: ({ customer, paymentMethod, shippingFee }) => {
        const state = get();
        const lines = state.cart
          .map((cartItem) => {
            const product = state.products.find((p) => p.id === cartItem.productId);
            if (!product) return null;
            return { cartItem, product, quantity: Math.min(cartItem.quantity, product.stock) };
          })
          .filter((line): line is { cartItem: CartItem; product: Product; quantity: number } => Boolean(line) && (line?.quantity ?? 0) > 0);

        if (lines.length === 0) return null;

        const subtotal = lines.reduce((acc, line) => acc + line.product.price * line.quantity, 0);
        const order: Order = {
          id: nextOrderId(state.orders),
          items: lines.map(({ cartItem, product, quantity }) => ({
            productId: product.id,
            name: product.name,
            image: product.images[0],
            price: product.price,
            spec: cartItem.spec,
            color: cartItem.color,
            quantity,
          })),
          customer,
          paymentMethod,
          status: "new",
          subtotal,
          shippingFee,
          total: subtotal + shippingFee,
          createdAt: new Date().toISOString(),
        };

        set({
          orders: [order, ...state.orders],
          products: state.products.map((product) => {
            const line = order.items.find((item) => item.productId === product.id);
            if (!line) return product;
            return { ...product, stock: Math.max(0, product.stock - line.quantity), sales: product.sales + line.quantity };
          }),
          cart: [],
          cartOpen: false,
        });
        return order;
      },

      updateOrderStatus: (id, status) =>
        set((state) => ({ orders: state.orders.map((order) => (order.id === id ? { ...order, status } : order)) })),

      addProduct: (input) => {
        const now = new Date().toISOString();
        const base = slugify(input.id ?? "");
        const product: Product = { ...input, id: base || `${input.category}-${Date.now().toString(36)}`, createdAt: input.createdAt ?? now, sales: input.sales ?? 0 };
        set((state) => ({ products: [product, ...state.products] }));
        return product;
      },

      updateProduct: (id, input) =>
        set((state) => ({ products: state.products.map((product) => (product.id === id ? { ...product, ...input, id } : product)) })),

      deleteProduct: (id) =>
        set((state) => ({ products: state.products.filter((product) => product.id !== id), cart: state.cart.filter((item) => item.productId !== id) })),
    }),
    {
      name: "mobile-store-v1",
      version: 2,
      skipHydration: true,
      migrate: (persisted) => {
        const state = persisted as Partial<StoreState> | undefined;
        const fixImage = (src: string) => {
          if (!src?.startsWith("/mobile/")) return src;
          return src
            .replace(/\.jpg$/, ".png")
            .replace("/mobile/headphones/apple-airpods-pro-2.png", "/mobile/headphones/airpods-pro-2.png")
            .replace("/mobile/headphones/samsung-galaxy-buds2-pro.png", "/mobile/headphones/galaxy-buds2-pro.png")
            .replace("/mobile/watches/samsung-galaxy-watch-6.png", "/mobile/watches/galaxy-watch-6.png");
        };
        return {
          products: (state?.products ?? []).map((product) => ({
            ...product,
            images: (product.images ?? []).map(fixImage),
          })),
          cart: state?.cart ?? [],
          orders: (state?.orders ?? []).map((order) => ({
            ...order,
            items: (order.items ?? []).map((item) => ({ ...item, image: fixImage(item.image) })),
          })),
        };
      },
      partialize: (state) => ({ products: state.products, cart: state.cart, orders: state.orders }),
      merge: (persisted, current) => {
        const p = persisted as Partial<StoreState> | undefined;
        return {
          ...current,
          ...p,
          products: p?.products?.length ? p.products : current.products,
          orders: p?.orders?.length ? p.orders : current.orders,
          cart: p?.cart ?? current.cart,
        };
      },
    },
  ),
);

export function cartLines(cart: CartItem[], products: Product[]) {
  return cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { item, product, lineTotal: product.price * item.quantity };
    })
    .filter((line): line is { item: CartItem; product: Product; lineTotal: number } => Boolean(line));
}

export function cartCount(cart: CartItem[]) {
  return cart.reduce((acc, item) => acc + item.quantity, 0);
}

export function cartSubtotal(cart: CartItem[], products: Product[]) {
  return cartLines(cart, products).reduce((acc, line) => acc + line.lineTotal, 0);
}
