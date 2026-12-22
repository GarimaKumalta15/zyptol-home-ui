# Zyptol Home storefront
React + TypeScript + Vite. Python scripts for assets and pre-submission checks.

## Run and deploy
`npm install`, `npm run dev`, `npm run build`. Push to a public GitHub repo, import it in Vercel (Vite preset), deploy. `vercel.json` makes page links work on refresh.

On Render (static site): build `npm run build`, publish directory `dist`, then add a Redirects/Rewrites rule: source `/*`, destination `/index.html`, action Rewrite.

## Pages
`/` `/shop` `/shop/:room` `/shop/need/:need` `/product/:name` `/combos` `/refills` `/about` `/business` `/advertising` `/contact` `/cart`

## Update content
Everything commercial lives in `src/config.ts`: products, prices, images, coupons, delivery, payment rates, banner, headline, launch time, WhatsApp number. `shopEnabled: false` gives the pre-launch site without prices or cart.

## Calculation rules
Delivery is free when the subtotal is ₹1,000 or more. Coupons apply to goods. UPI discount / credit surcharge apply to goods after coupon, not to delivery.
Sample coupons: ZYPTOL10 (10% from ₹500), WELCOME5.

## 2-minute presentation
1. (20s) Hero, countdown (IST), product range.
2. (50s) Add items, pass ₹1,000 to show free delivery, apply ZYPTOL10, switch payment, send on WhatsApp.
3. (25s) React, TypeScript, Vite, Python (Pillow); say which AI tools you used, including Claude.
4. (25s) Change a price in `config.ts` and show it update.

## Testing checklist (tick after testing)
- [ ] Phone, tablet, desktop
- [ ] WhatsApp buttons open the official number
- [ ] Cart totals at ₹999 and ₹1,000
- [ ] No console errors
