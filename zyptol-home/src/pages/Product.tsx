import { useEffect, useState } from "react";
import { products, store } from "../config";
import { ShopProps, byId, prebook, price, short, slug, Product as P } from "../shop";
import { waLink } from "../cart";
import ProductCard from "../components/ProductCard";

export default function Product({ p, ...shop }: ShopProps & { p: P }) {
  const [image, setImage] = useState(p.image);
  const [qty, setQty] = useState(1);
  useEffect(() => { setImage(p.image); setQty(1); }, [p]);
  const gallery = [p.image, "/products/kitchen.webp"];
  const ask = (about: string) => <a href={waLink(`Hello Zyptol Home! Please tell me about ${about} for ${p.name}.`)} target="_blank" rel="noreferrer">Ask us on WhatsApp</a>;
  const shelf = products.filter((x) => x.id !== p.id && ["glass", "dish", "hand", "floor"].includes(x.id)).slice(0, 3).map((x) => byId(x.id));
  return <>
    <section>
      <p className="crumbs"><a href="/shop">Shop</a> / {p.name}</p>
      <div className="showcase">
        <article>
          <div>
            <div className="niche"><img src={image} alt={`${p.name} illustrative visual`} /></div>
            <div className="thumbs">{gallery.map((g, i) => <button key={g} aria-label={`Show picture ${i + 1}`} aria-pressed={g === image} onClick={() => setImage(g)}><img src={g} alt="" /></button>)}</div>
          </div>
          <div className="info">
            <h1>{p.name}</h1>
            <p className="say">{p.text}</p>
            <p>{p.story}</p>
            <p className="note">Size: 500 ml. Status: pre-booking open.</p>
            <div className="buy">
              <strong>{price(p)}</strong>
              {store.shopEnabled && <>
                <div className="qty">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Less">−</button><span>{qty}</span>
                  <button onClick={() => setQty(qty + 1)} aria-label="More">+</button>
                </div>
                <button className="btn" onClick={() => shop.change(p.id, qty)}>Add to cart{shop.items[p.id] ? ` (${shop.items[p.id]} in cart)` : ""}</button>
              </>}
            </div>
            <a className="btn ghost" href={prebook(p.name)} target="_blank" rel="noreferrer">Pre-book on WhatsApp</a>
            <p className="note">You are not charged here. Price, stock and delivery are confirmed on WhatsApp.</p>
          </div>
        </article>
      </div>
    </section>
    <section className="cream">
      <div className="approach cols3">
        <div><h3>Where you would use it</h3><ul>{p.places.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h3>How to use</h3><p>{p.tip}</p><p>Full directions: to be confirmed. {ask("directions")}</p></div>
        <div><h3>Ingredients</h3><p>To be confirmed.</p><p>{ask("ingredients")}</p></div>
      </div>
      <p className="center gap">Refill packs are not yet on sale. <a href="/refills">Tell us if you would use one</a>.</p>
    </section>
    <section className="center">
      <h2>Goes on the same shelf</h2>
      <a className="btn" href="/combos">Build a combo</a>
      <ul className="grid">{shelf.map((x) => <ProductCard key={slug(x) + short(x)} p={x} {...shop} />)}</ul>
    </section>
  </>;
}
