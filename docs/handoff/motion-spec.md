# Motion specification

All scroll scenes are **scroll-linked, not time-based**: progress is derived from the scroll position every animation frame and smoothed, so scrolling backwards plays everything in reverse. Timings below are copied from the code in [`site/index.html`](../../site/index.html) so a rebuild (for example in GSAP ScrollTrigger or Framer Motion) can match them exactly.

Easing names refer to [`tokens.json`](../../design-system/tokens/tokens.json) (`motion.easing.*`). `eio` = ease-in-out cubic, `eo3` = ease-out cubic, `sm` = smoothstep.

## 1. Hero story `#story`

- Section height `1150svh`; the stage `.st-stage` is `position: sticky` for the whole section.
- **U** = scrolled distance ÷ stage height, clamped to `0…10.5` (`MAXU`), then smoothed (`1 − e^(−6·dt)`).
- **V** = `U − 1.7` (`DM`): everything after the dashboard morph runs 1.7 screens later.

| Beat | U range | What happens | Easing |
|---|---|---|---|
| Intro out | 0.12 → 0.70 | Badge, headline, CTAs and bottom strip move up 28 px, fade, blur to 12 px | `sm` |
| Pitch A in / out | in 0.80 (+0.16 per line, 0.45 each) · out 1.60 (+0.08 per line, 0.42) | "One account for / every team's spend" + subtitle | `eo3` in, `sm` out |
| Pitch B in / out | in 2.10 · out 2.75 | "Spend controls for / every employee" | same |
| Dashboard in | 2.95 → 3.40 | Dark dashboard fades in, unblurs, rises 60 px, scale 0.96 → 1 | `sm` |
| Morph | 3.60 → 4.60 | Dashboard shrinks to the phone screen: width, height, position and corner radius interpolate; horizontal clip narrows desktop → phone proportions; three trailing outlines; orange edge light circles ~1.5 times; glow behind; from 45% of the morph the phone screen cross-fades in | `eio` |
| Phone frame in | 4.56 → 4.68 | Phone frame fades in around the screen | `sm` |
| Dashboard out | 4.62 → 4.74 | Dashboard and halo fade out | `sm` |
| Captions in | 4.20 (left) / 4.32 (right) | "Issue as many cards" / "as your business needs" lines rise and unblur | `eo3` |
| Phone + captions out | 6.10 → 6.50 | Blur and fade away | `sm` |
| Card lift-off | 5.95 → 6.65 | Orange USD card leaves the phone slot, arcs forward and tilts into the stack | `eio` |
| Other cards appear | 6.30 → 6.65 | Rest of the stack fades in, rising 30 px | `sm` |
| Swap | 6.80 → 7.45 | Orange card rises and moves to the back; AED card slides to the front | `eio` |
| Flip | 7.60 → 8.15 | Front card rotates 360° on X (back face shows mid-way) | `eio` |
| Spread | 8.25 → 8.75 (+0.07 per card) | Cards fan out into a row, `rotateY(−63°)` desktop / 2 × 2 grid `−34°` phone; row auto-fits 86% of the width and is centred | `eio` |
| Notes | 8.95 → 9.75 | Labels fade in, arrows draw (stroke-dashoffset), bracket draws, caption fades in | `sm` |

Pointer effects in the hero: starfield dots repel within 20% of the stage, brighten and parallax ≤ 5%; smoothed with `1 − e^(−7·dt)`.

## 2. How it works `#dial`

Pinned. The orange card turns through three steps (Onboard → Configure → Issue) on a dial; step labels cross-fade. Card glow `dglow`: 4.8 s breathing loop, opacity 0.8 ↔ 1, scale 0.96 ↔ 1.04.

## 3. Spend journey `#journey`

Pinned. The card travels along a path past six use-case photos; copy lines highlight in sequence; the scene ends in a full orange screen that hands over to Key facts (Key facts slides over it with a rounded top).

## 4. Built for every team `#ribbon`

Pinned. "BUILT FOR" and "EVERY TEAM" translate in opposite directions; video panels ride a curved ribbon. Videos load on demand and unload when far off-screen.

## 5. Get started `#assemble`

- Section height `2600px`; **v** = progress through the pinned range (0…1), smoothed with a spring (`k 60, c 18`).

| Beat | v range | What happens |
|---|---|---|
| Card *k* flight (k = 0…4) | start `0.04 + 0.15k`, length 0.17 | Card enters from its edge (top-left, right, bottom, top, left) at 1.35–1.5× scale with 3D tumble, arcs (8% of height), settles into the stack 27% of a card height below the previous one |
| Landing flash | 0.05 after each landing | 2 px orange outline pulse |
| Empty slot out | 0.15 → 0.19 | "Add a card" fades |
| Counters | live | "n cards" and total balance count up as each card lands (ends AED 758,630.00) |
| Headline in | 0.84 → 0.96 | "One platform. Every team card." + buttons rise 30 px and fade in; on desktop the phone eases up and scales down to make room |

## 6. Micro-interactions

| Element | Motion |
|---|---|
| Preloader | 10 columns lift `translateY(−101%)`, 800 ms each, 55 ms stagger from the left, `easing.curtain`; word rises 110% → 0 over 700 ms; total hold 1.5 s, text fades at 99% |
| Buttons, links, tags | 550 ms `easing.standard` for colour/background/shadow; press 350 ms scale 0.97–0.98 |
| Explore arrow | 620 ms loop: out +18 px diagonally, re-enter from −18 px |
| Tertiary link | Underline draws 550 ms; arrow 600 ms loop out → in |
| Download arrow | 700 ms bob 5 px down |
| Stat frame | Four 1 px edges draw in sequence, 320 ms each, 180 ms apart; reverse on leave |
| Tags | Pop in on view: 18 px rise, scale 0.92 → 1, blur 6 → 0, 45 ms stagger, `easing.spring-overshoot` |
| FAQ | Height + opacity 520–620 ms `easing.in-out`, one open at a time |
| Testimonials | 6 s per quote; lines rise 18 px from 8 px blur, 550 ms, 75 ms per line; out 280 ms |
| Pricing pixels | Reveal wave 600 ms from the centre; glow follows the pointer (spring k 120); click ripple |
| Yearly switch | Prices count between monthly and yearly |
| Navigation | Top bar hides at 80 px scroll (700 ms); bottom bar rises; hover fill rises from below and label rolls |
| Connect sheet | Desktop: fade + 24 px rise + scale 0.97 → 1 (550 ms). Phone: slides up from 100%, drag down > 110 px to close |
| Cursor | Spring stiffness 500, damping 40, rotates toward travel above 60 px/s |
| Smooth scroll | Target-follow factor `1 − e^(−8.5·dt)` on wheel/trackpad only |

## Reduced motion

With `prefers-reduced-motion: reduce`: blurs, halos, ghosts, tumbling and edge lights are off; cards and text jump to their end states; the preloader still plays (configured `respectReducedMotion: false`); testimonials do not auto-advance; the custom cursor and smooth scrolling are off.
