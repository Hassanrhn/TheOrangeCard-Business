# Developer hand-off

| | |
|---|---|
| **Version** | 1.0 — design approved 08 Dec 2026 |
| **Designer** | Hassan (Product Design) |
| **Build to match** | [`site/index.html`](../../site/index.html) — the approved, self-contained build |
| **Status of the code** | Production-quality prototype: plain HTML, CSS and JavaScript, no framework, no build step, no packages |

## 1. What you are getting

| Path | Purpose |
|---|---|
| `site/index.html` | **Canonical build.** One file: markup, CSS, JS, inline SVG and base64 images. Visual and behavioural reference for everything. |
| `site/split/` | The same page split into `index.html`, `styles.css`, `main.js`. Identical behaviour; easier to read and diff. |
| `design-system/` | Tokens (DTCG JSON + CSS), foundations, components, accessibility, content rules. |
| `docs/product/` | Brief, section-by-section page spec, decision log. |
| `docs/handoff/` | This file, [motion spec](motion-spec.md), [launch checklist](launch-checklist.md), [QA checklist](qa-checklist.md). |
| `docs/screens/` | Reference screenshots of 16 states at desktop 1440×900, tablet 820×1180 and phone 390×844. |
| `assets/` | Exported logos, marks, card renders, icons, photos and media logos with a licence manifest. |
| `design/reference/` | Product design system spec, app prototype and the Figma-derived landing export. |

## 2. Run it

Open `site/index.html` in a browser, or serve the folder:

```bash
python3 -m http.server --directory site 8080   # then open http://localhost:8080
```

Nothing to install. Network is needed for Google Fonts and the Unsplash/Framer media (see §6).

## 3. Ground rules

1. **The HTML is the approved design.** Do not change markup, CSS or JS in `site/` without a design-approved pull request (see [CONTRIBUTING](../../CONTRIBUTING.md)).
2. If you rebuild the page in a framework, treat `site/index.html` as the spec and match the [screens](../screens/) and [motion spec](motion-spec.md) pixel for pixel and beat for beat.
3. `site/split/` is derived from `site/index.html`. If the canonical file changes, regenerate the split in the same PR.
4. Use the tokens in `design-system/tokens/` for any new or rebuilt code; the site still hard-codes its values (mapping in the [design-system README](../../design-system/README.md#how-tokens-relate-to-the-code)).

## 4. Architecture of the current build

- **One render loop.** A single `requestAnimationFrame` loop calls every registered scene (`scenes.push({ el, update(dt, t, rect, visible) })`) and every `ticks.push(fn)` callback. Off-screen scenes skip work.
- **Pinned scenes** use `position: sticky` stages inside tall sections: `#story` (1150svh), `#dial`, `#journey`, `#ribbon`, `#assemble` (2600px).
- **Stacked sheets.** Content sections have class `.sheet` and an inline `z-index` that increases down the page, so each slides over the previous one with a rounded top edge.
- **3D** is CSS 3D transforms (`preserve-3d`, stacked edge layers for card thickness). No WebGL except the small edge-light effect on `.pn-cta` / `.btn-spec` (CSS fallback included).
- **Canvas** for starfields, card artwork (painted once at load) and the pricing pixel effect.
- **Connect With Us** opens from any element with `data-connect="Topic"`; topics in use: Get started, Book a demo, Pricing, Support, Careers, General.
- **Breakpoints:** phone ≤ 809.98 px · tablet 810–1099.98 px · small desktop ≤ 1199.98 px. Touch devices get native scrolling, no hover states, no custom cursor.

## 5. Integration work required before launch

| # | Item | Notes |
|---|---|---|
| I-1 | **Connect With Us form back-end** | Front-end only today: validates, shows success, sends nothing. Wire to the CRM/form service; keep the field names `name`, `email`, `company`, `size`, `topic`, `msg` and the consent checkbox. Add spam protection and an error state for failed submissions. |
| I-2 | Store and social links | iOS/Android, App Store/Google Play, X, LinkedIn, Instagram, Telegram currently point to in-page anchors. |
| I-3 | Footer and legal pages | Privacy policy, Terms, Careers, Press, Help center point to anchors or open Connect. |
| I-4 | Analytics and consent | None installed. Add a consent banner before any tracking. Suggested events: `cta_click {location, label}`, `connect_open {topic}`, `connect_submit {topic}`, `pricing_toggle {yearly}`, `store_click {platform}`, `copy_email`. |
| I-5 | SEO and sharing | `<title>` and meta description exist. Add Open Graph/Twitter tags, canonical URL, favicon set and `robots.txt` / `sitemap.xml`. |
| I-6 | Self-host media | Move fonts (Geist, JetBrains Mono), Unsplash photos and Framer-hosted videos to your own CDN; see [assets/README](../../assets/README.md) for licensing. |
| I-7 | Performance | Page weight ≈ 275 KB HTML plus fonts, photos and videos. Lazy-load ribbon videos (already loaded on demand), add `width`/`height` to all images, consider extracting base64 images to files. Target LCP < 2.5 s on 4G. |
| I-8 | Accessibility | Resolve the open items in [accessibility.md](../../design-system/accessibility.md#open-items-before-launch). |

## 6. External dependencies

| Dependency | Used for | Action |
|---|---|---|
| Google Fonts — Geist 300/400/500/800, JetBrains Mono 400/500 | All text | Self-host for production (both are open-licence: OFL) |
| `images.unsplash.com` | Use-case photos in the spend journey | Placeholders; replace with licensed brand photography |
| `framerusercontent.com` | Team-story videos in the ribbon | Borrowed placeholders from the Framer reference; replace |

## 7. Definition of done for a rebuild

- [ ] Every state in `docs/screens/` matches at all three viewports (visual diff ≤ 1% outside animated regions)
- [ ] Motion beats match [motion-spec.md](motion-spec.md) within ±0.05 screens
- [ ] [QA checklist](qa-checklist.md) passes in Chrome, Safari, Firefox, Edge, iOS Safari and Android Chrome
- [ ] Integration items I-1 to I-8 closed or explicitly deferred by Product
- [ ] Designer sign-off recorded on the pull request
