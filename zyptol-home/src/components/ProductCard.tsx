import { store } from "../config";
import { Product, ShopProps, prebook, price, slug } from "../shop";

export default function ProductCard({ p, items, change }: ShopProps & { p: Product }) {
  const href = `/product/${slug(p)}`;
  return (
    <li className="card">
      <a className="niche" href={href}><img src={p.image} alt={`${p.name} illustrative visual`} loading="lazy" /></a>
      <h3><a href={href}>{p.name}</a></h3>
      <p className="say">{p.text}</p>
      <p className="note">500 ml</p>
      <strong className="price">{price(p)}</strong>
      {store.shopEnabled && <button className="btn" onClick={() => change(p.id, 1)}>{items[p.id] ? `Add another (${items[p.id]})` : "Add to cart"}</button>}
      <a className="btn ghost" href={prebook(p.name)} target="_blank" rel="noreferrer">Pre-book on WhatsApp</a>
    </li>
  );
}
