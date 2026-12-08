# Launch checklist — placeholders and confirmations

Everything on the page that is **simulated, borrowed or unconfirmed**. Each line needs an owner's tick before the site goes live. The product principle applies: *nothing may imply a live financial service until the figures are approved.*

## Must confirm (Product, Legal, Compliance)

- [ ] Pricing: Starter free; Growth AED 49 / month or AED 490 / year; Pro AED 99 / month or AED 990 / year
- [ ] Plan features: limits 5× / 10× standard; cashback +1.0% / +0.5%; support tiers; fee waivers; metal card on Growth
- [ ] "Live in 5 markets": UAE, Saudi Arabia, UK, Germany, France
- [ ] "04 account currencies": AED, USD, EUR, **USDT** — USDT holding/payouts are regulated activities; confirm availability per market and the wording
- [ ] "0% FX fee on EUR spend", "1% cashback" on Orange Metal, "Virtual cards in seconds", "launch in weeks"
- [ ] Card networks shown (Visa, Mastercard) and wallet support (Apple Pay, Google Pay) — network brand rules apply to their marks
- [ ] Partner-bank disclosure text in the footer and on card backs
- [ ] Consent text in the Connect form and a linked privacy notice

## Must replace

| Item | Where | Current state |
|---|---|---|
| Testimonials (names, roles, companies, quotes) | Testimonials | Invented. Portraits are stock photos supplied by design — real people must not appear next to invented quotes. Use real, consented customers or remove. |
| Media logos — U.Today, International Business Times, BeInCrypto, Entrepreneur | Hero bottom strip | Taken from the Mesh reference site. Only show outlets that have actually covered TheOrangeCard, with permission to use their logos. |
| Merchant logos — Figma, AWS, Careem | Phone mock-up | Third-party trademarks used illustratively. Get permission or use neutral icons. |
| Use-case photos | Spend journey | Unsplash placeholders |
| Team-story videos | Built for every team | Framer-hosted placeholders from the reference site |
| Card data — names, balances, card numbers, CVVs, expiry dates, USDT address | Hero cards and backs, phone, dashboard, closing wallet | Fictional. Card numbers are test-style; the wallet address is not a real address. Keep a visible "sample" treatment or keep them obviously fictional. |
| Dashboard figures (AED 562,000, budgets, donut, activity) | Hero morph | Fictional |
| Support email `support@orangecard.com` | Pricing help, card backs | Placeholder domain — confirm the real address |
| Store links, social links | Hero, nav, footer | Anchors only |
| Legal links — Privacy, Terms, Press, Careers, Help center | Footer | Anchors only |

## Must build

- [ ] Connect form back-end, spam protection and failure state ([hand-off I-1](developer-handoff.md#5-integration-work-required-before-launch))
- [ ] Cookie consent and analytics
- [ ] Open Graph / social preview image
- [ ] 404 page

## Sign-off

| Area | Owner | Date |
|---|---|---|
| Design | Hassan | |
| Product | | |
| Legal / Compliance | | |
| Engineering | | |
