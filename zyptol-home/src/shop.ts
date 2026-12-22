import { products, store } from "./config";
import { Items, rupee, waLink } from "./cart";

export type Product = (typeof products)[number];
export type ShopProps = { items: Items; change: (id: string, by: number) => void };
export const slug = (p: Product) => p.name.replace("Natural ", "").toLowerCase().replace(/ /g, "-");
export const short = (p: Product) => p.name.replace("Natural ", "");
export const byId = (id: string) => products.find((p) => p.id === id)!;
export const price = (p: Product) => (store.showPrices ? rupee(p.price) : "Price at launch");
export const prebook = (name: string) => waLink(`Hello Zyptol Home! I am interested in pre-booking your ${name}. Please share more details about the product and availability.`);
