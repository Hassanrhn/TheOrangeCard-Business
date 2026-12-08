# Design QA checklist

Run on every pull request that touches `site/` and before release. Compare against [`docs/screens/`](../screens/). File failures with the **Design QA** issue template.

## Matrix

| Browser | Desktop 1440×900 | Small desktop 1280×720 | Tablet 820×1180 | Phone 390×844 | Phone 360×780 |
|---|---|---|---|---|---|
| Chrome (latest) | ☐ | ☐ | ☐ | ☐ | ☐ |
| Safari 16+ / iOS Safari | ☐ | ☐ | ☐ | ☐ | ☐ |
| Firefox 110+ | ☐ | ☐ | — | — | — |
| Edge (latest) | ☐ | — | — | — | — |
| Android Chrome | — | — | ☐ | ☐ | ☐ |

Also check: `prefers-reduced-motion: reduce`, dark OS theme (page is fixed-theme), 200% browser zoom, keyboard only, VoiceOver / TalkBack spot check.

## Visual

- [ ] Fonts are Geist and JetBrains Mono (no fallback flash after load)
- [ ] Colours match tokens; only the approved sections carry the orange glow (hero, spend, closing)
- [ ] All buttons are pill-shaped; no drop shadows on buttons or components
- [ ] Phone: 16 px side margins on every section except sliders; nothing overflows horizontally
- [ ] Section tags are small, sentence case, pale grey
- [ ] Wordmark never clipped (top nav, hero, phone, cards)
- [ ] Hero card row fits inside the viewport and is centred at every desktop size

## Motion and interaction

- [ ] Preloader plays once, scroll unlocks after it
- [ ] Hero story beats in order: intro → pitch A → pitch B → dashboard → morph → phone → lift-off → swap → flip → row → notes
- [ ] Scrolling back up reverses every scene with no jumps
- [ ] Dashboard morph lands exactly on the phone screen (no visible jump when the frame appears)
- [ ] Closing section: five cards fly in, stack, counters update, headline appears; phone does not overlap the headline
- [ ] Hovers animate in and out (550 ms); no hover states on touch
- [ ] Top nav hides after scroll; bottom nav active dot follows sections; phone menu solid and readable
- [ ] Connect With Us opens from every `data-connect` trigger with the right topic; validation, consent, success, Escape, focus return; sheet drag-to-close on phone
- [ ] Copy email shows "Copied"
- [ ] Yearly toggle animates prices; FAQ opens one at a time; testimonials rotate and pause on hover

## Accessibility

- [ ] Every interactive element reachable by keyboard with a visible focus ring
- [ ] Reduced motion removes decorative motion
- [ ] No console errors

## Performance

- [ ] Lighthouse (mobile): Performance ≥ 80, Accessibility ≥ 90, Best practices ≥ 90, SEO ≥ 90
- [ ] Scroll frame time ≤ 20 ms on a mid-range laptop through all pinned scenes
