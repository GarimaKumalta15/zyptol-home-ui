import { useState } from "react";
import { needs, products, rooms, store } from "../config";
import { ShopProps, byId } from "../shop";
import ProductCard from "../components/ProductCard";

export default function Shop({ room, need, ...shop }: ShopProps & { room?: string; need?: string }) {
  const [sort, setSort] = useState("ours");
  const r = rooms.find((x) => x.slug === room);
  const n = needs.find((x) => x.slug === need);
  const list = r ? r.ids.map(byId) : n ? [byId(n.id)] : [...products];
  if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
  const chip = (href: string, label: string, on: boolean) => <li key={href}><a href={href} aria-current={on ? "page" : undefined}>{label}</a></li>;
  return <>
    <section className="shophero">
      <img className="goods" src="/products/kitchen.webp" alt="Zyptol Homes cleaners on a kitchen counter" />
      <img className="people" src="/products/family-shop.webp" alt="A family at home with the five Zyptol Homes products" />
      <div><h1>{r?.title ?? n?.label ?? "Shop"}</h1><p>{r?.line ?? "Five products, one size: 500 ml."}</p></div>
    </section>
    <section className="center shoplist">
      <h2 className="small">Room</h2>
      <ul className="filters">{chip("/shop", "All", !r && !n)}{rooms.map((x) => chip(`/shop/${x.slug}`, x.name, x === r))}</ul>
      <h2 className="small">What needs cleaning?</h2>
      <ul className="filters">{needs.map((x) => chip(`/shop/need/${x.slug}`, x.label, x === n))}</ul>
      <div className="bar">
        <span>{list.length} product{list.length > 1 ? "s" : ""}</span>
        <label>Sort <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="ours">Our order</option><option value="az">Name, A to Z</option></select></label>
        {r && store.shopEnabled && <button className="btn" onClick={() => r.ids.forEach((id) => shop.change(id, 1))}>Add all {r.ids.length} to cart</button>}
      </div>
      <ul className="grid">{list.map((p) => <ProductCard key={p.id} p={p} {...shop} />)}</ul>
    </section>
    <section className="center cream">
      <h2>Need a few? Build a combo.</h2>
      <a className="btn" href="/combos">Start a crate</a>
    </section>
  </>;
}
