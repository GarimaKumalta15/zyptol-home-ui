import { useEffect, useState } from "react";
import { combos, products, store } from "../config";
import { rupee, waLink } from "../cart";
import { ShopProps, price, short, slug } from "../shop";
import PageHero from "../components/PageHero";

const MIN = 2, MAX = 12;
const crateFor = (set: string | null): Record<string, number> => Object.fromEntries((combos.find((c) => c.slug === set)?.ids ?? []).map((id) => [id, 1]));

export default function Combos({ set, change, openCart }: ShopProps & { set: string | null; openCart: () => void }) {
  const [crate, setCrate] = useState(() => crateFor(set));
  useEffect(() => setCrate(crateFor(set)), [set]);
  const count = Object.values(crate).reduce((a, b) => a + b, 0);
  const total = products.reduce((n, p) => n + p.price * (crate[p.id] ?? 0), 0);
  const step = (id: string, by: number) => setCrate((c) => {
    const sum = Object.values(c).reduce((a, b) => a + b, 0);
    return by > 0 && sum >= MAX ? c : { ...c, [id]: Math.max(0, (c[id] ?? 0) + by) };
  });
  const order = `Hello Zyptol Home! I would like to pre-book this combo:\n${products.filter((p) => crate[p.id]).map((p) => `${p.name} x ${crate[p.id]}`).join("\n")}`;
  return <>
    <PageHero title="Build a combo" text={`Start with ${MIN} bottles and go up to ${MAX}, mixed as you like.`} image="/products/range.webp"
      art={{ src: "/products/kitchen.webp", alt: "Zyptol Homes cleaners on a kitchen counter", wide: true }} />
    <section className="center">
      <ul className="filters">
        {combos.map((c) => <li key={c.slug}><a href={`/combos?set=${c.slug}`} aria-current={set === c.slug ? "page" : undefined}>{c.name}</a></li>)}
        <li><button onClick={() => setCrate({})}>Empty crate</button></li>
      </ul>
      <ul className="grid">
        {products.map((p) => <li className="card" key={p.id}>
          <a className="niche" href={`/product/${slug(p)}`}><img src={p.image} alt={p.name} /></a>
          <h3><a href={`/product/${slug(p)}`}>{short(p)}</a></h3>
          <p className="note">500 ml · {price(p)}</p>
          <div className="qty">
            <button onClick={() => step(p.id, -1)} aria-label={`Remove one ${p.name}`}>−</button><span>{crate[p.id] ?? 0}</span>
            <button onClick={() => step(p.id, 1)} aria-label={`Add one ${p.name}`} disabled={count >= MAX}>+</button>
          </div>
        </li>)}
      </ul>
    </section>
    <section className="center cream" aria-live="polite">
      <h2>Your combo</h2>
      <p>{count ? `${count} of ${MAX} bottles` : "Your crate is empty"}{store.showPrices && count > 0 && ` · ${rupee(total)}`}</p>
      <progress max={MAX} value={count} aria-label="Bottles in crate" />
      <div className="actions mid">
        {store.shopEnabled && <button className="btn" disabled={count < MIN} onClick={() => { Object.entries(crate).forEach(([id, n]) => n && change(id, n)); openCart(); }}>Add combo to cart</button>}
        {count >= MIN && <a className="btn ghost" href={waLink(order)} target="_blank" rel="noreferrer">Pre-book combo on WhatsApp</a>}
      </div>
      {count < MIN && <p className="note">Add at least {MIN} bottles.</p>}
    </section>
  </>;
}
