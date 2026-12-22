import { combos, faqs, needs, products, range, rooms, slides, store } from "../config";
import { ShopProps, byId, prebook, short, slug } from "../shop";
import Countdown from "../components/Countdown";
import ProductCard from "../components/ProductCard";
import Slideshow from "../components/Slideshow";

export default function Home(shop: ShopProps) {
  return <>
    <section className="hero" style={{ "--bg": `url(${slides[0].image})` } as React.CSSProperties}>
      <div>
        <h1>{store.headline}</h1>
        <p>{store.intro}</p>
        <div className="actions">
          <a className="btn" href="/shop">Shop the five</a>
          <a className="btn ghost" href="/combos">Build a combo</a>
        </div>
        <Countdown />
      </div>
      <Slideshow />
    </section>

    <section className="center">
      <ul className="rail">
        {products.map((p) => <li key={p.id}><a href={`/product/${slug(p)}`}><img src={p.image} alt="" />{short(p)}</a></li>)}
      </ul>
      <h2>The launch five</h2>
      <ul className="grid">{products.map((p) => <ProductCard key={p.id} p={p} {...shop} />)}</ul>
    </section>

    <section className="center cream">
      <h2>Go room by room</h2>
      <ul className="grid">{rooms.map((r) => <li key={r.slug}><a className="tile" href={`/shop/${r.slug}`}><img src={r.image} alt="" loading="lazy" /><b>{r.name}</b><span>{r.ids.length} bottles</span></a></li>)}</ul>
    </section>

    <section className="center">
      <h2>What needs cleaning?</h2>
      <ul className="tasks">{needs.map((n) => <li key={n.slug}><a href={`/shop/need/${n.slug}`}><b>{n.label}</b><span>{short(byId(n.id))}</span></a></li>)}</ul>
    </section>

    <section className="split cream">
      <img src={range} alt="The Zyptol Home range on a kitchen counter" loading="lazy" />
      <div>
        <h2>Fill a crate</h2>
        <p>Pick a ready set or mix your own, from two bottles up to twelve.</p>
        <div className="actions">{combos.map((c) => <a key={c.slug} className="btn ghost" href={`/combos?set=${c.slug}`}>{c.name}</a>)}</div>
        <a className="btn" href="/combos">Build your own</a>
      </div>
    </section>

    <section id="tips" className="center">
      <h2>Small habits, cleaner home</h2>
      <dl className="tips">{products.map((p) => <div key={p.id}><dt>{short(p)}</dt><dd>{p.tip}</dd></div>)}</dl>
    </section>

    <section className="split">
      <div>
        <h2>Home care, said plainly</h2>
        <ul className="facts">
          <li><b>Clear names</b> Each bottle says what it cleans.</li>
          <li><b>One job each</b> Five products, five everyday jobs.</li>
          <li><b>Nature-inspired</b> Freshness and calm guide the range.</li>
          <li><b>Ask anytime</b> Questions and pre-bookings on WhatsApp.</li>
        </ul>
        <a className="btn" href="/about">Read about us</a>
      </div>
      <img src="/products/family.webp" alt="A family with the Zyptol Home products" loading="lazy" />
    </section>

    <section className="split cream">
      <img src="/products/hand.webp" alt="Zyptol Home hand wash" loading="lazy" />
      <div>
        <h2>Keep the bottle. Refill the rest.</h2>
        <p>Refill packs are not on sale yet. Tell us if you would use one.</p>
        <a className="btn" href="/refills">See the refill plan</a>
      </div>
    </section>

    <section className="center">
      <h2>Counting down to launch</h2>
      <Countdown />
      <p className="note">Launch is at midnight, India time.</p>
      <a className="btn" href={prebook("launch range")} target="_blank" rel="noreferrer">Pre-book now</a>
    </section>

    <section className="cream">
      <ul className="grid two">
        <li><a className="tile" href="/business"><img src={range} alt="" loading="lazy" /><b>Business supply</b><span>Bulk supply for offices, hotels and more</span></a></li>
        <li><a className="tile" href="/advertising"><img src="/products/kitchen.webp" alt="" loading="lazy" /><b>Advertise with us</b><span>Label space on our bottles</span></a></li>
      </ul>
    </section>

    <section className="faq">
      <h2>Questions, answered</h2>
      {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </section>
  </>;
}
