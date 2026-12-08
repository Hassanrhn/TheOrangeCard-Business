# Foundations

Values below are also in [`tokens/tokens.json`](tokens/tokens.json). Product rules come from the [Design system and UX specification v1.0](../design/reference/design-system-and-ux-specification.html); landing-page specifics are marked **(site)**.

## Brand principles

1. **One orange field per surface.** Never two competing orange areas in one layout. In the product the card is that field.
2. **Say the number.** Real figures, no adjectives.
3. **The card is the hero image.**
4. **Weight contrast stays fixed** in the wordmark: ORANGE heavy, CARD light, THE bold at 22% of ORANGE's cap height.
5. **White is a colour too.** Proportion: White 55 · Orange 30 · Ink 10 · Grey 5.

## Colour

### Brand palette

| Token | Hex | Use |
|---|---|---|
| `orange-500` | `#FF6F00` | Brand. PANTONE 1585 C. Card field, one brand moment per surface |
| `orange-600` | `#C25400` | Pressed, links and accent text on white (4.6:1) |
| `orange-300` | `#FFA766` | Hover, accent text on dark |
| `orange-100` | `#FFE7D9` | Surface tint, selected tab |
| `ink` | `#222222` | Text, primary buttons (product), balance field |
| `white` | `#FFFFFF` | Space |
| `grey-100` / `300` / `600` | `#F2F2F2` / `#C9C9C9` / `#6B6B6B` | Neutrals |
| `chip-gold` | `#D9A94C` | Card chip only — never a UI fill |
| `panel-silver` | `#C4CBD2` | Signature panel only — never a UI fill |

### Semantic tokens (light / dark)

| Token | Light | Dark | Used for |
|---|---|---|---|
| `bg` | `#FFFFFF` | `#000000` | Page background |
| `surface` | `#FFFFFF` | `#161616` | Panels, sheets |
| `surface-2` | `#F2F2F2` | `#222222` | Quiet fills, inputs at rest |
| `text` | `#222222` | `#F2F2F2` | Primary text |
| `text-2` | `#6B6B6B` | `#A8A8A8` | Secondary text |
| `line` | `#E4E4E4` | `#2C2C2C` | Dividers |
| `line-strong` | `#C9C9C9` | `#444444` | Input borders |
| `accent-text` | `#C25400` | `#FFA766` | Links, accent labels |
| `accent-soft` | `#FFE7D9` | `#3A2414` | Selected nav |
| `btn-bg` / `btn-text` | `#222222` / `#FFFFFF` | `#FFFFFF` / `#222222` | Primary button |
| `ok` / `warn` / `bad` | `#1F7A4D` / `#8A5A00` / `#B3261E` | `#6FD39E` / `#F2C063` / `#FF8A80` | Status |
| `focus` | `#C25400` | `#FFA766` | 2.5 px focus ring |

Status never relies on colour alone: every chip has a word, every error has text, green amounts carry a `+`.

### Contrast pairs

| Pair | Ratio | Allowed for |
|---|---|---|
| White on Ink | 15.9:1 | Anything |
| Ink on Orange 500 | 5.6:1 | UI text on orange |
| Orange 600 on White | 4.6:1 | Links, accent text |
| White on Orange 500 | **2.8:1** | Card face and display type only |

**(site)** The orange "Get started" buttons use white text on Orange 500. This is below 3:1. It was approved for the look; the accessible alternative is Ink text on the same orange (5.6:1). Logged in [accessibility.md](accessibility.md).

### Marketing colours (site)

Dark sections use `#000` with panels `#0D0D0D`, `#151515`, `#1E1E1E`. Orange hover is `#FF8A2B`. Card finishes for the marketing set:

| Finish | Gradient | Ink |
|---|---|---|
| Forest green | `#4F7A1C → #355A12 → #24400B` | `#E6F2C8` |
| Lime | `#F2FF8A → #E1FF3D → #C9F51C` | `#3F4D0A` |
| Silver-gray | `#F4F6EE → #DFE3D4 → #C6CBB8` | `#2C3126` |
| Orange / White | flat `#FF6F00` / `#FFFFFF` | White / Ink |

## Typography

### Product

| Role | Face | Size |
|---|---|---|
| Display (> 40 px) | Clash Display (fallback Archivo 118% width) | Brand scale |
| Text and UI | Archivo 400/500/600 | 1rem / 1.5 body, .875rem small |
| Labels | Roboto Mono, uppercase, +8% to +22% tracking | .72rem |
| Figures | OCR-B → Roboto Mono | 1–3.4rem |

Brand scale (px): Display 84/92 · H1 56/66 · H2 36/46 · Body L 27/42 · Body 22/34 · Label 20/28.

### Landing page (site)

| Role | Face | Size (desktop → phone) |
|---|---|---|
| Hero headline | Geist 300, tracking −0.035em | `clamp(48px, 7.4vw, 128px)` → `clamp(40px, 11.5vw, 54px)` |
| Story pitch lines | Geist 300 | `clamp(52px, 7.4vw, 128px)` |
| Section headings | Geist 400, tracking −0.035 to −0.045em | 36–84 px |
| Body | Geist 400 | 15–19 px, line-height 1.45–1.55 |
| Section tags | Geist 400, sentence case, pale grey | 14 px |
| Small labels, card text | JetBrains Mono 400/500 | 10.5–13 px |
| Buttons | Geist 500 | 13–16 px |

Rules: sentence case everywhere except acronyms (KYB, KYC, AML, AED, USDT). No all-caps body text. Large headlines may be uppercase only where already approved ("EVERY COMPANY CARD…").

## Spacing

4 px base: 4 · 8 · 12 · 16 · 20 · 24 · 28 · 32 · 40 · 56 · 72.

**(site)** Side gutter 32 px desktop, 16 px on phones (every section except sliders). Section padding 120 px top desktop, 80 px phone.

## Radii

8 inputs inner · 12 inputs · 14–16 tiles · 22 panels · 24 sheets and pricing cards · 999 every button and chip. The payment card radius is 4.5% of its width.

**(site)** Stacked section sheets round their top corners 28 px (20 px on phones).

## Elevation

Flat. Hierarchy comes from surface tokens and 1 px lines. No drop shadows on buttons or components. Only the overlay scrim darkens what is behind a sheet.

## Iconography

24 px grid, 1.6–1.75 px stroke, round caps and joins. Icons support a label and never replace one (except the tab bar). Exported icons: [`assets/icons/`](../assets/icons/).

## Motion

| Token | Value | Use |
|---|---|---|
| `easing.standard` | `cubic-bezier(.22,1,.36,1)` | Hovers, reveals, sheets |
| `easing.in-out` | `cubic-bezier(.65,0,.25,1)` | Accordion, arrow loops |
| `easing.curtain` | `cubic-bezier(.76,0,.24,1)` | Preloader |
| `easing.spring-overshoot` | `cubic-bezier(.34,1.56,.64,1)` | Tags popping in |
| `duration.hover` | 550 ms | Every hover, in and out **(site)** |
| `duration.press` | 350 ms | Press scale |
| `duration.sheet` | 240 ms | Sheets rise 40 px (product) |
| `duration.card-flip` | 550 ms | Card flip (product) |

All decorative motion switches off under `prefers-reduced-motion`. Full scroll timelines: [motion spec](../docs/handoff/motion-spec.md).

## Layout and breakpoints

| Surface | Breakpoint |
|---|---|
| Product mobile app | 320–599 px, one column, 16 px margins, tab bar, bottom sheets |
| Product web compact | 600–959 px |
| Product web desktop | 960 px+, 252 px sidebar |
| **(site)** Phone | ≤ 809.98 px |
| **(site)** Tablet | 810–1099.98 px |
| **(site)** Small desktop | 1100–1199.98 px |
| **(site)** Desktop | ≥ 1200 px |
