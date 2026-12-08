# Assets

Exported from the approved `site/index.html` (the site still embeds its own copies; these are for design tools, a rebuild and marketing use). File names are kebab-case.

## Brand — owned by TheOrangeCard

| File | Notes |
|---|---|
| `brand/theorangecard-wordmark-white.svg` / `-ink.svg` / `-orange.svg` | Wordmark as used on the site. Approved colourways: white on orange, black on white, white on black, orange on white. Clear space = cap height of ORANGE; minimum 96 px wide on screen. The master vector from the brand book supersedes this trace. |
| `brand/card-mark.svg` | Small card icon (navigation, sidebar) |
| `brand/card-chip.svg` | Gold chip. Card use only — never a UI fill |
| `brand/favicon.svg` | Favicon |
| `icons/categories/*.svg` | 12 spend-category icons, 24 px grid, 1.6 px stroke, `currentColor` |

## Card renders — owned by TheOrangeCard

`cards/` — transparent PNGs at 2× (story cards ≈ 1120 × 652 px, team cards 1040 × 658 px).

| File | Card |
|---|---|
| `story-aed-debit-front/back.png` | AED account card (dark, wave artwork) |
| `story-usd-virtual-front/back.png` | USD virtual card (orange) |
| `story-eur-prepaid-front/back.png` | EUR prepaid card (green, halftone) |
| `story-usdt-wallet-front/back.png` | USDT wallet card (lime) |
| `team-*.png` | The five marketing team cards (orange, ink-green, white, lime, gray) |

All names, numbers, balances, CVVs and the wallet address are **fictional**.

## Third-party and placeholder material — check before any public use

| File | Source | Status |
|---|---|---|
| `images/testimonials/*.jpg` | Stock portraits supplied by design | **Placeholder.** Confirm the licence; do not pair real people's photos with invented quotes in production |
| `images/merchants/figma.jpg`, `aws.jpg`, `careem.jpg` | Company logos supplied by design | **Third-party trademarks.** Illustrative only; permission required for marketing use |
| `images/press/media-logos-strip.png` | Cut from the Mesh reference site | **Third-party trademarks.** Use only for outlets that covered TheOrangeCard, with permission |
| Network marks (Visa, Mastercard, Apple Pay, Google Pay, Tether) | Drawn inline in the HTML | Follow each network's brand guidelines |
| Use-case photos | `images.unsplash.com` (loaded remotely, not stored here) | Unsplash licence; replace with brand photography |
| Team-story videos | `framerusercontent.com` (loaded remotely, not stored here) | Borrowed from the Framer reference; replace |
| Fonts — Geist, JetBrains Mono | Google Fonts (loaded remotely) | SIL Open Font License |

This repository is public. Only TheOrangeCard-owned assets should stay here long term; move licensed or third-party files to private storage once replacements exist.
