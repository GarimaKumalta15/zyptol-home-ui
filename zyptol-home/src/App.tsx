import { useEffect, useState } from "react";
import { products, store } from "./config";
import { Items, waLink } from "./cart";
import { useRoute } from "./router";
import { slug } from "./shop";
import Cart, { CartBody } from "./components/Cart";
import PageHero from "./components/PageHero";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Combos from "./pages/Combos";
import { AboutPage, Advertising, Business, Contact, Refills } from "./pages/Info";

const load = (): Items => {
  try { return JSON.parse(localStorage.getItem("cart") ?? "{}"); } catch { return {}; }
};

export default function App() {
  const url = useRoute();
  const path = url.pathname.replace(/(.)\/$/, "$1");
  const [items, setItems] = useState<Items>(load);
  const [open, setOpen] = useState(false);
  useEffect(() => { try { localStorage.setItem("cart", JSON.stringify(items)); } catch { /* storage blocked */ } }, [items]);
  const change = (id: string, by: number) => setItems((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + by) }));
  const count = products.reduce((n, p) => n + (items[p.id] ?? 0), 0);
  const shop = { items, change };

  const [, first = "", second, third] = path.split("/");
  const product = first === "product" ? products.find((p) => slug(p) === second) : undefined;
  const pages: Record<string, React.ReactNode> = {
    "/": <Home {...shop} />,
    "/combos": <Combos {...shop} set={url.searchParams.get("set")} openCart={() => setOpen(true)} />,
    "/refills": <Refills />,
    "/about": <AboutPage />,
    "/business": <Business />,
    "/advertising": <Advertising />,
    "/contact": <Contact />,
    "/cart": <>
      <PageHero title="Your cart" text="Check your bottles, then send the order on WhatsApp." image="/products/range.webp" art={{ src: "/products/kitchen.webp", alt: "Zyptol Homes cleaners on a kitchen counter", wide: true }} />
      <section className="cartpage"><CartBody {...shop} /></section>
    </>,
  };
  const page = product ? <Product p={product} {...shop} />
    : first === "shop" ? <Shop room={second} need={second === "need" ? third : undefined} {...shop} />
      : pages[path] ?? <section className="center"><h1>Page not found</h1><a className="btn" href="/">Go home</a></section>;

  useEffect(() => {
    const name = product?.name ?? path.split("/").pop()?.replace(/-/g, " ") ?? "";
    document.title = name ? `${name[0].toUpperCase()}${name.slice(1)} | Zyptol Home` : "Zyptol Home | Natural, nature-inspired home cleaning";
  }, [path, product]);

  return <>
    <svg width="0" height="0" aria-hidden="true">
      <clipPath id="arch" clipPathUnits="objectBoundingBox">
        <path d="M0 1V.15C0 .1 .05 .095 .1 .09C.11 .05 .2 .045 .28 .045C.34 .02 .45 .03 .5 0C.55 .03 .66 .02 .72 .045C.8 .045 .89 .05 .9 .09C.95 .095 1 .1 1 .15V1Z" />
      </clipPath>
    </svg>
    <Header path={path} count={count} openCart={() => setOpen(true)} />
    <main id="main" key={path}>{page}</main>
    <Footer />
    <div className="dock">
      <a href="/">Home</a><a href="/shop">Shop</a><a href="/combos">Combos</a>
      <a href={waLink("Hello Zyptol Home! I would like to know more.")} target="_blank" rel="noreferrer">WhatsApp</a>
      <a href="/cart">Cart ({count})</a>
    </div>
    {open && <Cart items={items} change={change} close={() => setOpen(false)} />}
  </>;
}
