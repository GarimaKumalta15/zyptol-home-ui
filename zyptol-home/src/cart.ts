import { products, store } from "./config";

export type Items = Record<string, number>;
export const rupee = (n: number) => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
export const waLink = (message: string) => `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(message)}`;
const round = (n: number) => Math.round(n * 100) / 100;

/** Coupon applies to goods; delivery is decided by cart subtotal; payment rate applies to goods after coupon. */
export function totals(items: Items, code: string, payId: string) {
  const subtotal = products.reduce((sum, p) => sum + p.price * (items[p.id] ?? 0), 0);
  const coupon = store.coupons[code];
  const applied = !!coupon && subtotal >= coupon.minOrder;
  const discount = applied ? round((subtotal * coupon.percent) / 100) : 0;
  const delivery = subtotal === 0 || subtotal >= store.delivery.freeAbove ? 0 : store.delivery.fee;
  const rate = store.payments.find((p) => p.id === payId)?.rate ?? 0;
  const adjustment = round((subtotal - discount) * rate);
  return { subtotal, applied, discount, delivery, adjustment, total: round(subtotal - discount + delivery + adjustment) };
}
