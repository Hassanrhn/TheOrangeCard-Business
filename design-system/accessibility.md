# Accessibility

**Target:** WCAG 2.2 AA on every surface (product spec §18). This page records what the landing page already does and what is still open, so the gap is visible before launch.

## In place on the landing page

| Area | Implementation |
|---|---|
| Reduced motion | `prefers-reduced-motion: reduce` turns off decorative motion: blurs, halos, tumbling cards, edge lights, the custom cursor, auto-rotating testimonials. The preloader still plays (approved configuration) — see A9 |
| Keyboard | Connect With Us traps focus, closes on Escape and returns focus to the trigger. FAQ items are native `<details>`/`<summary>`. Testimonials respond to ← / →. Phone menu closes on Escape |
| Screen readers | `role="dialog"` + `aria-modal` on the pop-up; `role="switch"` on the Yearly toggle; `aria-live` on testimonials, the copy-email tooltip and form results; decorative SVG and scenes are `aria-hidden`; the hero `h1` and the preloader carry text labels |
| Touch | No hover-only information; hover effects exist only under `@media (hover:hover)`; tags light on tap |
| Forms | Visible labels, `autocomplete` on name/email/company, error text under each invalid field, required consent with its own error |
| Language | `lang="en"` on `<html>` |

## Open items before launch

| # | Issue | WCAG | Suggested fix | Owner |
|---|---|---|---|---|
| A1 | White text on Orange 500 "Get started" buttons is 2.8:1 | 1.4.3 / 1.4.11 | Ink text on orange (5.6:1), or accept as a documented brand exception | Design decision |
| A2 | Secondary grey text on dark (white at 45–55%) is close to 4.5:1 in places | 1.4.3 | Audit with a contrast checker; raise to ≥ 60% where it fails | Frontend |
| A3 | Focus ring is inconsistent across custom buttons (some use the browser default) | 2.4.7 / 2.4.13 | Apply the 2.5 px Orange 600 (Orange 300 on dark) ring, 2 px offset, to every interactive element | Frontend |
| A4 | Long pinned scroll scenes (hero ≈ 11.5 screens, closing section) are hard to skip | 2.4.1 | Add a "Skip to content" link and section landmarks | Frontend |
| A5 | Click sound plays without a user setting | 1.4.2 (spirit) | Offer a mute control or play only after an explicit opt-in | Design decision |
| A6 | Custom cursor replaces the system cursor on desktop | — | Keep it off for `prefers-reduced-motion` (done) and for high-contrast modes (`forced-colors`) | Frontend |
| A7 | Text and logos baked into images (media logos strip) | 1.1.1 / 1.4.5 | Alt text is present; prefer individual SVG logos with `alt` | Frontend |
| A8 | Arabic / RTL is specified for the product but not for the landing page | — | Decide whether the marketing site needs RTL | Product |
| A9 | Preloader plays under reduced motion and locks scroll for ~2 s | 2.3.3 / 2.2.2 | Skip or shorten it for `prefers-reduced-motion` | Design decision |

Track each item as a GitHub issue using the **Design QA** template.
