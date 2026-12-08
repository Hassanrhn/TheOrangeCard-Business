# TheOrangeCard — Business landing page

Marketing site for **TheOrangeCard**, the card-issuing and spend platform for businesses: company cards for every team, spend limits for every employee, and accounts in AED, USD, EUR and USDT.

This repository is the single hand-off point between Product Design and Frontend: the approved build, the design system, the product and hand-off documentation, and the exported assets.

| | |
|---|---|
| **Version** | 1.0 — design approved 08 Dec 2026 ([changelog](CHANGELOG.md)) |
| **Design owner** | Hassan (Product Design) |
| **Stack** | Plain HTML, CSS and JavaScript — no framework, no build step, no packages |
| **Status** | Design-complete prototype. Integration work and placeholder replacement required before launch ([launch checklist](docs/handoff/launch-checklist.md)) |

![Hero, desktop](docs/screens/desktop/01-hero.png)

## Quick start

```bash
git clone https://github.com/Hassanrhn/TheOrangeCard-Business.git
cd TheOrangeCard-Business
python3 -m http.server --directory site 8080
# open http://localhost:8080
```

Or simply open `site/index.html` in a browser.

## Repository map

```
.
├── site/                      Approved build — do not edit without design approval
│   ├── index.html             Canonical, self-contained page
│   └── split/                 Same page as index.html + styles.css + main.js
├── design-system/             Tokens and rules
│   ├── tokens/                tokens.json (W3C DTCG) · tokens.css · build-css.py
│   ├── foundations.md         Colour, type, space, radius, motion, breakpoints
│   ├── components.md          Every component, its variants and states
│   ├── accessibility.md       WCAG 2.2 AA status and open items
│   └── content-guidelines.md  Voice, copy and number rules
├── docs/
│   ├── product/               Brief · page spec · decision log
│   ├── handoff/               Developer hand-off · motion spec · launch & QA checklists
│   ├── screens/               Reference screens: desktop, tablet, phone (16 states each)
│   └── explorations/          Storyboards reviewed during design
├── assets/                    Exported brand marks, card renders, icons, photos (with licence notes)
├── design/                    Links to Figma and Framer + reference specs and prototype
└── .github/                   Issue and pull-request templates for design ↔ dev workflow
```

## Where to start

| You are… | Read |
|---|---|
| A frontend developer | [Developer hand-off](docs/handoff/developer-handoff.md) → [Motion spec](docs/handoff/motion-spec.md) → [Components](design-system/components.md) |
| A designer | [Design system](design-system/README.md) → [Decision log](docs/product/decision-log.md) |
| Product / marketing | [Product brief](docs/product/product-brief.md) → [Page spec](docs/product/page-spec.md) → [Launch checklist](docs/handoff/launch-checklist.md) |
| QA | [QA checklist](docs/handoff/qa-checklist.md) → [Reference screens](docs/screens/) |

## Design system

The marketing site sits on top of **The Orange Card design system v1.0** (product spec in [`design/reference/`](design/reference/design-system-and-ux-specification.html)). Brand foundations are shared; marketing-only values and deliberate deviations are documented in [`design-system/README.md`](design-system/README.md#known-deviations). Tokens are in [W3C DTCG format](design-system/tokens/tokens.json) for Figma variables, Tokens Studio or Style Dictionary.

## Working together

Branching, commit conventions, design review and sign-off are in [CONTRIBUTING.md](CONTRIBUTING.md). Use the issue templates for design changes, design-QA findings and bugs.

## Before launch

The page contains **placeholders and simulated data** (testimonials, media logos, merchant logos, card numbers, balances, pricing). The Connect With Us form does not submit anywhere yet. See the [launch checklist](docs/handoff/launch-checklist.md).

## Rights

© 2026 TheOrangeCard. All rights reserved. No open-source licence is granted. Third-party trademarks, photos and videos referenced here belong to their owners and are placeholders — see [assets/README.md](assets/README.md).
