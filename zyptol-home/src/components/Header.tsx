import { useEffect, useState } from "react";
import { products, rooms, store } from "../config";
import { short, slug } from "../shop";
import Countdown from "./Countdown";

export default function Header({ path, count, openCart }: { path: string; count: number; openCart: () => void }) {
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [path]);
  const link = (href: string, label: string) => <a href={href} aria-current={path === href ? "page" : undefined}>{label}</a>;
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <div className="banner">
      <span>{store.banner}</span>
      <Countdown compact />
      <a href="/shop">Pre-book the first bottles</a>
    </div>
    <nav>
      <a href="/"><img src="/logo.webp" alt="Zyptol Home" /></a>
      <button className="link toggle" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? "Close" : "Menu"}</button>
      <div className={menu ? "menu open" : "menu"}>
        <div className="drop">
          {link("/shop", "Shop")}
          <div className="sub">
            <div><b>Products</b>{products.map((p) => <a key={p.id} href={`/product/${slug(p)}`}>{short(p)}</a>)}</div>
            <div><b>Rooms</b>{rooms.map((r) => <a key={r.slug} href={`/shop/${r.slug}`}>{r.name}</a>)}<a href="/shop">All products</a></div>
          </div>
        </div>
        {link("/combos", "Combos")}{link("/refills", "Refills")}{link("/about", "About")}
        {link("/business", "Business")}{link("/advertising", "Advertise")}{link("/contact", "Contact")}
      </div>
      {store.shopEnabled && <button className="btn cartbtn" onClick={openCart}>Cart ({count})</button>}
    </nav>
  </>;
}
