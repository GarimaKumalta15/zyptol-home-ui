// The ONE file to edit for products, prices, offers, banners and contact details.
export const store = {
  whatsapp: "918979060374", // country code + number, digits only
  shopEnabled: true, // false = hides the cart
  showPrices: true, // false = shows "Price at launch" instead of the sample prices
  launch: "2027-01-04T00:00:00+05:30",
  banner: "Launching 4 January 2027. Free delivery on orders of ₹1,000 and above.",
  headline: "Everyday cleaning, a more thoughtful choice.",
  intro: "Nature-inspired care for floors, bathrooms, dishes, glass and hands, from Zyptol Home.",
  delivery: { fee: 50, freeAbove: 1000 },
  coupons: { ZYPTOL10: { percent: 10, minOrder: 500 }, WELCOME5: { percent: 5, minOrder: 0 } } as Record<string, { percent: number; minOrder: number }>,
  payments: [
    { id: "upi", label: "Prepaid UPI (3% off)", rate: -0.03 },
    { id: "cod", label: "Cash on Delivery", rate: 0 },
    { id: "credit", label: "Credit (6% surcharge)", rate: 0.06 },
  ],
};

// Prices are SAMPLE values for the prototype. Replace with approved prices before launch.
export const products = [
  { id: "floor", story: "The floor is where the day lands: footprints, crumbs, spills. This is the cleaner for your regular mopping round, from the living room to the kitchen.", places: ["Living rooms and bedrooms", "Kitchen floors", "Entrances and passages"], tip: "Sweep first, so the mop isn't pushing grit around.", name: "Natural Floor Cleaner", price: 199, image: "/products/floor.webp", tint: "#e3ecdc", text: "For the daily mop, in the rooms where life happens.", use: "Everyday floor cleaning and home hygiene" },
  { id: "toilet", story: "Made for the job nobody postpones happily. Keep it in the bathroom and make it part of a fixed weekly routine.", places: ["Toilet bowls", "Regular bathroom cleaning days"], tip: "Never mix toilet cleaners with other cleaning products.", name: "Natural Toilet Cleaner", price: 149, image: "/products/toilet.webp", tint: "#dde9f0", text: "A simple part of your regular bathroom routine.", use: "Everyday toilet cleaning" },
  { id: "dish", story: "From breakfast cups to the dinner pan, this is for the washing-up that comes round every day.", places: ["Plates, cups and cutlery", "Pots and pans", "Lunch boxes"], tip: "Scrape off leftovers before you start washing.", name: "Natural Dishwash Liquid", price: 179, image: "/products/dish.webp", tint: "#f4e9d2", text: "For plates, pans and the after-dinner pile.", use: "Dishwashing and kitchen cleaning" },
  { id: "glass", story: "Fingerprints on the mirror, dust on the window: small marks that change how a whole room looks.", places: ["Mirrors", "Window panes", "Glass table tops"], tip: "A dry, lint-free cloth helps avoid streaks.", name: "Natural Glass Cleaner", price: 129, image: "/products/glass.webp", tint: "#dcefee", text: "Made for the surfaces that show every smudge.", use: "Glass, mirrors and windows" },
  { id: "hand", story: "A basin-side everyday for before meals, after cooking and on coming home.", places: ["Washbasins at home", "Kitchen sink corner", "Guest bathroom"], tip: "Wash for at least 20 seconds, including between fingers.", name: "Natural Hand Wash", price: 119, image: "/products/hand.webp", tint: "#f3e1e1", text: "Keep it by the basin for the whole family.", use: "Everyday handwashing" },
];

export const about = {
  lead: "Home is where the day starts and where it ends. We think looking after it deserves a little more thought.",
  story: [
    "Zyptol Home is an eco-conscious home-cleaning brand. We are working towards making everyday cleaning more accessible, convenient and responsible.",
    "Our launch range covers the jobs that come round again and again: floors, toilets, dishes, glass and hands. Five essentials, each with a clear purpose.",
  ],
  image: "/products/family-shop.webp",
  imageAlt: "A family at home with the five Zyptol Homes products",
  mission: "To make everyday home cleaning more thoughtful and convenient, with products that are easy to understand, easy to choose and easy to fit into a normal week.",
  vision: "Homes where keeping things clean and making considered choices go hand in hand, and where nature-inspired living feels practical for every family.",
  approach: [
    ["Start with everyday needs", "We begin with the cleaning most homes already do, so every product has a real place on the shelf."],
    ["Say things plainly", "Each product tells you what it is for. We would rather be clear than make big promises."],
    ["Keep listening", "Pre-booking is a conversation. Tell us on WhatsApp what your home needs and what you want to know."],
  ],
  values: [
    ["Cleanliness", "The reason we are here: a home that feels fresh and cared for."],
    ["Responsibility", "Thinking carefully about what we offer and how we describe it."],
    ["Convenience", "Simple choices that suit busy mornings and full households."],
    ["Nature-inspired living", "Taking our cues from the calm and freshness of the natural world."],
    ["Customer satisfaction", "Your questions and feedback help shape what we do next."],
    ["Modern home care", "Everyday essentials presented for the way people live now."],
  ],
};

export const range = "/products/range.webp";

// Home page slideshow. The first slide is also the hero background.
export const slides = [
  { image: "/products/family.webp", alt: "Three generations of a family with the five Zyptol Home products" },
  { image: "/products/floor.webp", alt: "Zyptol Home floor cleaner" },
  { image: "/products/hand.webp", alt: "Zyptol Home hand wash" },
];

export const faqs = [
  ["When can I get the products?", "We launch on 4 January 2027. You can pre-book on WhatsApp today."],
  ["How does pre-booking work?", "Tap a pre-book button and WhatsApp opens with your message ready. Send it, and ask about availability."],
  ["Do I pay on this website?", "No. The site never takes payment. It only prepares your order message."],
  ["Are the pictures the final packaging?", "They are illustrative visuals. Final packs may look different."],
];

// Rooms, cleaning jobs and combo sets. Values are product ids.
export const rooms = [
  { slug: "kitchen", name: "Kitchen", title: "The kitchen", line: "Dishes, hands and the floor under it all.", image: "/products/range.webp", ids: ["dish", "hand", "floor"] },
  { slug: "bathroom", name: "Bathroom", title: "The bathroom", line: "Toilet, mirror and basin, sorted.", image: "/products/glass.webp", ids: ["toilet", "glass", "hand"] },
  { slug: "living-space", name: "Living space", title: "The living space", line: "Floors and windows where the family sits.", image: "/products/floor.webp", ids: ["floor", "glass"] },
];

export const needs = [
  { slug: "dishes", label: "Dishes in the sink", id: "dish" },
  { slug: "floors", label: "Footprints on the floor", id: "floor" },
  { slug: "glass", label: "Smudges on glass", id: "glass" },
  { slug: "toilet", label: "Toilet cleaning day", id: "toilet" },
  { slug: "hands", label: "Hands before dinner", id: "hand" },
];

export const combos = [
  { slug: "kitchen", name: "Kitchen trio", ids: ["dish", "hand", "floor"] },
  { slug: "bathroom", name: "Bathroom trio", ids: ["toilet", "glass", "hand"] },
  { slug: "home", name: "All five", ids: ["floor", "toilet", "dish", "glass", "hand"] },
];
