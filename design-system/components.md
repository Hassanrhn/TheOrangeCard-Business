# Components — landing page

Every component used in [`site/index.html`](../site/index.html). Class names are the ones in the code, so a developer can search for them. Product components (amount box, quote, stepper, fee breakdown, checklist, timeline) are documented in the [product spec §07](../design/reference/design-system-and-ux-specification.html).

Global rules: all buttons are fully rounded pills; no drop shadows; every hover animates in and out over 550 ms with `cubic-bezier(.22,1,.36,1)`; there are **no hover states on touch devices** (`@media (hover:hover)` only); minimum touch target 44 × 44 px.

---

## Buttons

| Variant | Class | Look | Where |
|---|---|---|---|
| Primary (marketing) | `.hero-go`, `.btn-glass` (top nav) | Orange 500 fill, white text; hover `#FF8A2B` | Hero, top navigation |
| Secondary outline | `.hero-plans` | Transparent, 1 px white 28% outline, arrow icon; hover lightens and the arrow loops | Hero "View plans" |
| App download | `.hero-app` (hero), `.store` (footer) | Dark glass pill with the platform icon. Hero: compact "iOS" / "Android" pills in the bottom strip. Footer: two-line "Download on the App Store" / "Get it on Google Play" | Hero, footer |
| Light | `.btn-light` | White fill, ink text | Closing section |
| Line | `.btn-line` | Outline on dark | Closing section |
| Dark | `.btn-dark` | `#222` fill, white text | Pricing (Starter, Growth) |
| Spec (light-edge) | `.btn-spec`, `.pn-cta` | Dark glass, orange 1 px border, WebGL edge light that follows the pointer (CSS fallback); background tints orange on hover | Pricing (Pro), bottom navigation |
| Orange solid | `.btn-or` | Orange fill, ink text | Connect form "Send message" |
| Tertiary link | `.tlink` | Text + arrow; underline draws in, arrow slides out and back | "Book a demo →" in pricing |
| Explore | `.explore` | Mono label + round arrow button; arrow flies out toward its direction and returns from the opposite side | "See how it works" |

States: default · hover (pointer devices only) · pressed (`scale(.97–.98)`) · focus-visible (2.5 px Orange 600 ring, 2 px offset — see accessibility). There is no disabled button on the page.

## Navigation

**Top navigation `.topwrap` / `.tn`** (desktop and tablet). A row of separate pills built from the same parts as the bottom bar: wordmark pill · item bar (Platform, How it works, Security, Pricing, FAQ) · "Get started". Hovering an item fills it with orange from below and rolls the label. Hides (slides up, fades) after 80 px of scroll.

**Bottom navigation `.pn`** (desktop and tablet, after scroll). Card-mark logo · item bar with a sliding orange dot for the active section · "Get started" (`.pn-cta`, spec button).

**Phone navigation** (≤ 809.98 px). One glass pill fixed at the top: full wordmark + hamburger (`.pn-toggle`). The menu panel (`.pn-panel`) drops down with a **solid** `#161616` fill (no blur), lists the five sections plus "Get started", highlights the current section in orange, closes on Escape or outside tap.

## Badges and tags

| Component | Class | Notes |
|---|---|---|
| Hero badge | `.st-badge` | Glass pill: dark inner chip "Live in 5 markets" + text "Virtual cards in seconds" |
| Section tag | e.g. `.lab`, `.sec-label`, `.pr-badge`, `.plan-name` | 14 px Geist, sentence case, pale grey (no dots, no numbers, no orange) |
| Spend category tag | `.chipx` | White pill with a 24-grid line icon in the text colour. Pops in with a stagger when scrolled into view. **Hover only** turns it orange with a slight lift and scale; touch: tap |
| Plan badge | `.plan-name b` | Grey pill "For teams" on Pro |

## Cards

| Component | Class | Notes |
|---|---|---|
| Marketing 3D card | `.cb` (built by `makeCard()`) | ISO ratio, 4.5% radius, 8 stacked edge layers for thickness, wordmark top-left, chip left, mono cardholder name, network mark bottom-right. Finishes: orange, ink-green, white, lime, gray |
| Story card | `.mslot` (front `.mface.front`, back `.mface.back`) | 1.72 ratio, painted artwork per currency (AED, USD, EUR, USDT). Back: magstripe, signature panel with CVV, hologram (or QR for USDT), number, holder, team, expiry, partner-bank line, network. All data is fictional |
| Stat box | `.stat` | Number + label; on hover an orange frame draws around the box (top → right → bottom → left) |
| Key-facts card | `.fcard` | Odometer figure in a circle, label, short text |
| Pricing card | `.plan` | Three plans (Starter, Growth, Pro). Rows: limits, cashback, support; check/cross list. Pixel-reveal canvas on hover and when it scrolls into view. "Yearly" switch (`.yr`, `role="switch"`) animates prices |

Exported renders: [`assets/cards/`](../assets/cards/).

## Phone mock-up

`.ph` with `.ph-in` screen: status bar, header (wordmark left, support icon right), card slot, four actions (Top up, Send, Swap, Cards), "Recent" transactions with merchant logos in round frames, dark tab bar (`.ph-tab`: Home, Cards, Top up, Swap, USDT wallet) and home indicator. The active tab is a lighter circle with an orange icon. The closing-section copy (`.wl`) uses the same phone with **Cards** active and the title "Card".

## Dashboard (hero morph)

`.st-dash` / `.db`. Dark mode, styled like the phone app: sidebar with active item, header with wordmark + "Dashboard", the orange USD card, four round actions, daily limit bar, team budgets, monthly donut, recent payments. Used only inside the hero morph.

## Overlays

**Connect With Us `.cx`.** Pop-up on desktop (two columns: dark brand panel with three steps + form), bottom sheet on phones (24 px top radius, drag handle, drag down to close). Opened by any element with `data-connect="Topic"`, which preselects the topic. Fields: full name, work email, company, team size (chips), topic (chips), message (optional), consent checkbox. Validation: required fields and email format, red border + message under the field. Success state: "Thanks, {first name}!". Focus is trapped, Escape closes, focus returns to the trigger. **Front-end only — no submission endpoint.**

**Copy email `.copy-mail`.** Copies `support@orangecard.com`; white "Copied" tooltip pops up for 1.6 s (`role="status"`).

## Content blocks

| Component | Class | Notes |
|---|---|---|
| Hero bottom strip | `.st-press` | iOS / Android pills + continuously scrolling media logos (`.press-track`); fades out on scroll |
| FAQ accordion | `.faq-item` | One open at a time, height + opacity animation 520–620 ms; + becomes × in dark orange |
| Testimonial rotation | `.tr` | Progress bars (6 s each), arrows, line-by-line blur reveal, pauses on hover/focus/off-screen, arrow keys |
| Help note | `.pr-help` | Pill under pricing with the copy-email button |
| Footer | `.footer` | Link columns, app-download strip (`#get-app`), social links with icons, copyright and partner-bank note on one line (desktop) |

## Global behaviours

| Behaviour | Notes |
|---|---|
| Preloader `.pl` | 10 orange columns (`#ef6400`), "THEORANGECARD" rises in, columns lift from the left (55 ms stagger) after 1.5 s; scroll locked meanwhile; plays even with reduced motion (approved config) |
| Cursor `.cur` | Orange arrow with white outline, spring-follows the pointer (stiffness 500, damping 40), rotates toward movement, grows over interactive elements. Fine pointers only |
| Smooth scroll | Wheel/trackpad inertia on desktop; anchor links glide; touch, keyboard and scrollbar stay native |
| Click sound | Short synthesized "boop" (Web Audio) on clicks/taps, not on form fields |
| Starfields | White dots with ~10% yellow in the hero and closing section; react to the pointer (repel, brighten, parallax) |
| Section sheets | `.sheet` sections slide over the previous one with a rounded top edge; increasing inline `z-index` |
