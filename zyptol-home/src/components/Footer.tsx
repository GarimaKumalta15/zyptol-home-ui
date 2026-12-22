import { products, rooms, store } from "../config";
import { waLink } from "../cart";
import { short, slug } from "../shop";

export default function Footer() {
  const enquiry = waLink("Hello Zyptol Home! I would like to know more about your products.");
  return (
    <footer>
      <p className="tagline">Five bottles. Five jobs.</p>
      <div className="cols">
        <div><h4>Products</h4>{products.map((p) => <a key={p.id} href={`/product/${slug(p)}`}>{short(p)}</a>)}</div>
        <div><h4>Shop by</h4>{rooms.map((r) => <a key={r.slug} href={`/shop/${r.slug}`}>{r.name}</a>)}<a href="/combos">Combos</a><a href="/refills">Refills</a></div>
        <div><h4>Zyptol Home</h4><a href="/about">About</a><a href="/business">Business supply</a><a href="/advertising">Advertise on our labels</a><a href="/contact">Contact</a></div>
        <div><h4>Talk to us</h4><a href={enquiry} target="_blank" rel="noreferrer">+91 {store.whatsapp.slice(2, 7)} {store.whatsapp.slice(7)} on WhatsApp</a></div>
      </div>
      <img src="/logo.webp" alt="Zyptol Home" />
      <p className="note">Launching 4 January 2027. Product images are illustrations; final packaging may differ.</p>
      <small>© {new Date().getFullYear()} Zyptol Home</small>
    </footer>
  );
}
