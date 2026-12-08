# Page specification

Section-by-section reference for [`site/index.html`](../../site/index.html). Screenshots for every row are in [`docs/screens/`](../screens/) at desktop, tablet and phone sizes. Scroll timelines are in the [motion spec](../handoff/motion-spec.md); components in [components.md](../../design-system/components.md).

| # | Section | Anchor | Background | Pinned | Screens |
|---|---|---|---|---|---|
| 0 | Preloader | `.pl` | Orange | — | — |
| 1 | Hero story | `#story` | Black, orange glow, starfield | Yes, ~11.5 screens | 01–07 |
| 2 | The platform | `#platform` | Black sheet | No | 08 |
| 3 | How it works | `#how` → `#dial` | White | Yes | 09 |
| 4 | Security | `#security` | Light grey | No | 10 |
| 5 | Spend journey | `#spend` → `#journey` | Black → orange | Yes | — |
| 6 | Key facts | `#facts` | Light grey sheet | No | 11 |
| 7 | Testimonials | `#testimonials` | White sheet | No | 12 |
| 8 | Built for every team | `#stories` → `#ribbon` | Light grey | Yes | — |
| 9 | Pricing | `#pricing` | Black sheet | No | 13 |
| 10 | FAQ | `#faq` | Light grey sheet | No | 14 |
| 11 | Get started | `#start` → `#assemble` | Black, orange glow, starfield | Yes | 15 |
| 12 | Footer | `#contact` | Black | No | 16 |

---

## 1. Hero story `#story`

**Intro (on load).** Badge "Live in 5 markets · Virtual cards in seconds". H1 "The simplest card / platform for business". Subtitle "Company cards for every team. Hold, spend and pay out in AED, USD, EUR and USDT." Buttons: **Get started** (opens Connect, topic "Get started") and **View plans →** (glides to `#pricing`). Bottom strip: small **iOS** / **Android** app pills (→ `#get-app`) and a continuously scrolling row of media logos (U.Today, International Business Times, BeInCrypto, Entrepreneur). The strip fades out on scroll.

**Scroll story.** Pitch "One account for every team's spend" (with subtitle) → "Spend controls for every employee" → dark dashboard morphs into the phone → phone with "Issue as many cards / as your business needs" → orange USD card lifts off the phone into a four-card stack → swap → flip → row of four cards (AED account, USD account, EUR account, USDT wallet) with hand-drawn notes and "Four currencies - one business account".

**Phone:** the CTA block stacks; the two captions become one heading above the phone; the final row becomes a 2 × 2 grid without the bracket.

## 2. The platform `#platform`

Tag "The platform" / "TheOrangeCard for business". Uppercase headline "Every company card, issued and controlled from one place." Description paragraph. "See how it works" explore button. Four stats: **04** Card types · **04** Account currencies · **10×** Higher limits on Pro · **0%** FX fee on EUR spend. Stat hover draws an orange frame.

## 3. How it works `#how`

Tag "How it works", heading "From setup to scaling, we make it simple.", subtitle on the right. Pinned dial: an orange card (Allison Vetrovs) with a soft breathing glow rotates through three steps — **Onboard** (fast KYC, KYB and AML checks), **Configure** (card type, design and rules), **Issue** (instantly, then scale globally).

## 4. Security `#security`

Giant "Security" heading, tag "Enterprise-grade protection", list 01 KYB, KYC and AML onboarding · 02 Limits per card and category · 03 Instant freeze and terminate · 04 Live alerts for every payment, and a paragraph.

## 5. Spend journey `#journey`

Pinned scene: the card travels past six use-case photos while lines of copy (team travel, software and ads, suppliers in AED/USD/EUR/USDT, client meetings, office supplies) highlight; ends in a full orange screen that hands over to Key facts.

## 6. Key facts `#facts`

"Key facts — A snapshot of what one platform does for your business." Four cards with odometers: wallets and networks (Apple Pay, Google Pay, Visa, Mastercard), Markets live **5**, Higher limits **10×** (Pro), Account currencies **4**. Then "What teams pay for with TheOrangeCard" — 12 tags with icons: Team travel, Software, Advertising, Suppliers, Client meals, Fuel, Hardware, Events, Office supplies, Cloud hosting, Freelancers, Training.

## 7. Testimonials `#testimonials`

"What teams say about TheOrangeCard." Four rotating quotes with portrait, name and role (placeholders): Daniel Brooks, Emma Lindqvist, Jonas Weber, Lukas Meyer.

## 8. Built for every team `#ribbon`

"BUILT FOR / EVERY TEAM" (TEAM in orange) slides in opposite directions over a ribbon of short team-story video panels (Finance · Dubai, Sales · Riyadh, Marketing · London, Operations · Berlin, …).

## 9. Pricing `#pricing`

Tag "Pricing", "Clear pricing plans that scale with your team", "Book a demo →".

| | Starter | Growth | Pro (For teams) |
|---|---|---|---|
| Price | Free | AED 49 / month (AED 490 / year) | AED 99 / month (AED 990 / year) |
| Spending limits | Standard | 5× standard | 10× standard |
| Cashback boost | None | +1.0% | +0.5% |
| Support | In-app chat | 24/7 priority line | Account manager |
| Card issue fees waived | — | ✓ | ✓ |
| Spending insights | — | ✓ | ✓ |
| Team cards, invoices and payouts | — | — | ✓ |
| Metal card included | — | ✓ | — |

Under the cards: "Need help choosing a plan? Our team is happy to help." + copy-email button, then "Prices in AED. Yearly plans are billed once a year. Card fees, limits and availability vary by card and market."

## 10. FAQ `#faq`

"Good questions. Clear answers." Six questions, one open at a time: What is TheOrangeCard? · Can I create cards for my team? · Which cards can we issue? · How do spending controls work? · How long does onboarding take? · Where is TheOrangeCard available?

## 11. Get started `#assemble`

Phone (same as the hero) opens on an empty **Card** screen ("0 cards", "Add a card", Total balance AED 0.00). Five team cards fly in from different edges, tumble, land and stack; count and total balance update (ends at AED 758,630.00). Then "One platform. Every team card." + "Launch your company's card program in weeks, not months." + **Get started** / **Book a demo**.

## 12. Footer `#contact`

Wordmark and line, link columns (Platform, Company, Support), "Get the app — Run company spend from your phone. On iOS and Android." with App Store / Google Play, then one row: X · LinkedIn · Instagram · Telegram | © 2026 TheOrangeCard | partner-bank note.

## Global

Top navigation (hidden after 80 px) and bottom pill navigation; phone top bar with hamburger; Connect With Us pop-up / sheet; preloader; cursor; smooth scroll; click sound. See [components.md](../../design-system/components.md#global-behaviours).
