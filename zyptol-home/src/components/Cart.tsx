import { useState } from "react";
import { products, store } from "../config";
import { Items, rupee, totals, waLink } from "../cart";

type Props = { items: Items; change: (id: string, by: number) => void };

function Line({ p, items, change }: Props & { p: (typeof products)[number] }) {
  return (
    <div className="line">
      <img src={p.image} alt="" />
      <div><strong>{p.name}</strong><span>{store.showPrices ? `${rupee(p.price)} each` : "Price at launch"}</span></div>
      <div className="qty">
        <button onClick={() => change(p.id, -1)} aria-label={`Remove one ${p.name}`}>−</button>
        <span>{items[p.id]}</span>
        <button onClick={() => change(p.id, 1)} aria-label={`Add one ${p.name}`}>+</button>
      </div>
    </div>
  );
}

/** Full cart with coupon, payment option and WhatsApp order. Used by the /cart page. */
export function CartBody({ items, change }: Props) {
  const [input, setInput] = useState("");
  const [code, setCode] = useState("");
  const [pay, setPay] = useState(store.payments[0].id);
  const t = totals(items, code, pay);
  const lines = products.filter((p) => items[p.id]);
  const coupon = store.coupons[code];
  const order = `Hello Zyptol Home! I would like to pre-book:\n${lines.map((p) => `${p.name} x ${items[p.id]}`).join("\n")}\nCoupon: ${t.applied ? code : "none"}\nPayment: ${store.payments.find((p) => p.id === pay)!.label}${store.showPrices ? `\nEstimated total: ${rupee(t.total)}` : ""}`;

  return (
    <>
      {!lines.length ? <p>Your cart is empty. <a href="/shop">Visit the shop</a> to add a product.</p> : <>
        {lines.map((p) => (
          <Line key={p.id} p={p} items={items} change={change} />
        ))}
        {store.showPrices && <>
        <div className="freebar">
          <progress max={store.delivery.freeAbove} value={Math.min(t.subtotal, store.delivery.freeAbove)} aria-label="Progress to free delivery" />
          <p>{t.delivery ? `Add ${rupee(store.delivery.freeAbove - t.subtotal)} more for free delivery` : "You have free delivery"}</p>
        </div>
        <form className="coupon" onSubmit={(e) => { e.preventDefault(); setCode(input.trim().toUpperCase()); }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Coupon code" aria-label="Coupon code" />
          <button className="btn ghost">Apply</button>
        </form>
        {code && <p role="status" className="note">{t.applied ? `${code} applied` : coupon ? `Add ${rupee(coupon.minOrder - t.subtotal)} more to use ${code}` : `${code} is not a valid code`}</p>}
        <fieldset>
          <legend>Payment option</legend>
          {store.payments.map((p) => (
            <label key={p.id}><input type="radio" name="pay" checked={pay === p.id} onChange={() => setPay(p.id)} /> {p.label}</label>
          ))}
        </fieldset>
        <dl>
          <dt>Subtotal</dt><dd>{rupee(t.subtotal)}</dd>
          <dt>Coupon</dt><dd>−{rupee(t.discount)}</dd>
          <dt>Delivery</dt><dd>{t.delivery ? rupee(t.delivery) : "Free"}</dd>
          <dt>Payment adjustment</dt><dd>{t.adjustment < 0 ? "−" : "+"}{rupee(Math.abs(t.adjustment))}</dd>
          <dt className="total">Total</dt><dd className="total">{rupee(t.total)}</dd>
        </dl>
        </>}
        <a className="btn" href={waLink(order)} target="_blank" rel="noreferrer">Send order on WhatsApp</a>
        <p className="note">No payment is taken on this site. Prices are samples.</p>
      </>}
    </>
  );
}

/** Slide-in summary drawer. */
export default function Cart({ items, change, close }: Props & { close: () => void }) {
  const lines = products.filter((p) => items[p.id]);
  const t = totals(items, "", "cod");
  return (
    <dialog className="cart" ref={(d) => { if (d && !d.open) d.showModal(); }} onClose={close} aria-label="Your cart">
      <header><h2>Your cart</h2><button className="link" onClick={close}>Close</button></header>
      {!lines.length && <p>Your cart is empty.</p>}
      {lines.map((p) => <Line key={p.id} p={p} items={items} change={change} />)}
      {store.showPrices && <p className="total sum"><span>Total</span><span>{rupee(t.subtotal)}</span></p>}
      <a className="btn" href="/cart" onClick={close}>Review and pre-book</a>
      <button className="btn ghost" onClick={close}>Keep shopping</button>
    </dialog>
  );
}
