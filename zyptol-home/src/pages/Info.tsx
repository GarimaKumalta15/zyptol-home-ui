import { about, faqs, products, range } from "../config";
import { waLink } from "../cart";
import { short } from "../shop";
import About from "../components/About";
import PageHero from "../components/PageHero";
import WaForm from "../components/WaForm";

const names = products.map(short);
const Cards = ({ items }: { items: string[][] }) => <ul className="approach">{items.map(([t, d]) => <li key={t}><h4>{t}</h4><p>{d}</p></li>)}</ul>;

export function AboutPage() {
  return <>
    <PageHero title="For the home you actually live in" text={about.lead} art={{ src: "/products/kitchen.webp", alt: "Zyptol Homes cleaners on a kitchen counter", wide: true }} image="/products/family.webp" />
    <About />
    <section className="center">
      <h2>Inspired by nature</h2>
      <p className="narrow">Being eco-conscious is work in progress for us. Ingredients will be listed once they are confirmed.</p>
      <a className="btn" href="/shop">Meet the five</a>
    </section>
  </>;
}

export function Refills() {
  return <>
    <PageHero title="Keep the bottle." text="The range is meant to be bought once and topped up. Refill packs are not on sale yet; launch is bottles only." art={{ src: "/products/hand.webp", alt: "Zyptol Homes hand wash beside a basin" }} image="/products/hand.webp">
      <a className="btn" href="#form">Tell us what you would refill</a>
    </PageHero>
    <section className="cream">
      <h2 className="center">What is settled, and what is not</h2>
      <Cards items={[["Launch size", "Settled: 500 ml bottles for all five products."], ["Refill format", "To be confirmed."], ["Refill size and price", "To be confirmed."], ["First product to get a refill", "To be confirmed."]]} />
    </section>
    <section id="form">
      <h2 className="center">Which one would you use?</h2>
      <WaForm subject="About refills:" fields={[{ name: "Which bottles would you refill?", type: "checks", options: names }, { name: "Your name (optional)" }]} />
    </section>
  </>;
}

export function Business() {
  return <>
    <PageHero title="Cleaning for a lot of people?" text="Ask us about bulk supply of all five products." art={{ src: "/products/floor.webp", alt: "Zyptol Homes floor cleaner" }} image={range}>
      <a className="btn" href="#form">Start an enquiry</a>
    </PageHero>
    <section className="cream">
      <h2 className="center">Who we can talk to</h2>
      <Cards items={[["Offices", "Pantries, washrooms and floors."], ["Hotels", "Rooms, bathrooms and dining areas."], ["Restaurants", "Kitchen washing-up and dining floors."], ["Institutions", "Schools, hostels and shared spaces."], ["Shops and studios", "Glass fronts, floors and basins."]]} />
    </section>
    <section>
      <h2 className="center">What happens next</h2>
      <Cards items={[["1. Enquire", "Send your details on WhatsApp."], ["2. Discuss", "We talk about products and quantity."], ["3. Agree", "Price and terms are agreed before any order."]]} />
      <p className="center note gap">Bulk sizes, minimum orders and prices are not published yet.</p>
    </section>
    <section id="form" className="cream">
      <h2 className="center">Tell us what you need</h2>
      <WaForm subject="Business supply enquiry:" fields={[{ name: "Your name", required: true }, { name: "Business name", required: true }, { name: "Type of place", type: "select", required: true, options: ["Office", "Hotel", "Restaurant", "Institution", "Shop", "Studio", "Something else"] }, { name: "City", required: true }, { name: "Products you need (optional)", type: "checks", options: names }, { name: "Quantity and anything else", type: "area" }]} />
    </section>
  </>;
}

export function Advertising() {
  return <>
    <PageHero title="Your brand, beside the kitchen sink." text="Ask about label space on Zyptol Home bottles." art={{ src: "/products/kitchen.webp", alt: "Zyptol Homes cleaners on a kitchen counter", wide: true }} image={range}>
      <a className="btn" href="#form">Ask about a space</a>
    </PageHero>
    <section className="cream">
      <h2 className="center">How it could work</h2>
      <Cards items={[["The space", "A marked area on the bottle label."], ["The bottle", "Choose which of the five suits your brand."], ["The fit", "We check that it suits a home-care product."], ["The terms", "Formats and prices are not final yet."]]} />
    </section>
    <section id="form">
      <h2 className="center">Tell us about your brand</h2>
      <WaForm subject="Label advertising enquiry:" fields={[{ name: "Your name", required: true }, { name: "Brand name", required: true }, { name: "Website or Instagram (optional)" }, { name: "Bottles that would suit your brand", type: "checks", options: names }, { name: "What would you like people to see?", type: "area", required: true }]} />
    </section>
  </>;
}

export function Contact() {
  return <>
    <PageHero title="Ask us anything." text="Questions and pre-bookings are taken on WhatsApp." art={{ src: "/products/family-shop.webp", alt: "A family at home with the five Zyptol Homes products" }} image="/products/family.webp">
      <a className="btn" href={waLink("Hello Zyptol Home! I have a question.")} target="_blank" rel="noreferrer">WhatsApp +91 89790 60374</a>
      <p className="links"><a href="/business">Bulk supply</a><a href="/advertising">Advertising</a><a href="/cart">Finish a pre-booking</a></p>
    </PageHero>
    <section>
      <h2 className="center">Write a message</h2>
      <WaForm subject="A message from the website:" fields={[{ name: "Your name", required: true }, { name: "What is it about?", type: "select", required: true, options: ["A product", "My pre-booking", "Combos or refills", "Business supply", "Advertising", "Something else"] }, { name: "Your message", type: "area", required: true }]} />
    </section>
    <section className="faq cream">
      <h2 className="center">Questions, answered</h2>
      {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </section>
  </>;
}
