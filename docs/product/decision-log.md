# Decision log

Design decisions that shaped the approved page, newest first. Each records **what** was decided and **why**, so later changes don't reopen settled questions by accident. New decisions are added through a pull request (see [CONTRIBUTING](../../CONTRIBUTING.md)).

| # | Date | Decision | Why / context | Explorations |
|---|---|---|---|---|
| D-21 | Nov 2026 | Closing section: cards fly in from the screen edges and stack inside the phone ("Card" screen, Cards tab active) | Ties the close of the page back to the hero phone; chosen from two phone scenarios (A carousel, **B stack**) | [phone-scenario-A](../explorations/phone-scenario-A.png), [phone-scenario-B](../explorations/phone-scenario-B.png) |
| D-20 | Nov 2026 | Replace the five-card star above the footer | Five non-phone options reviewed first (fan, orbit, drop and stack, converge, out of the phone); direction changed to a phone-centred scenario | [option-1…5](../explorations/) |
| D-19 | Nov 2026 | Dashboard → phone morph added after "Spend controls for every employee"; dashboard in dark mode, styled like the phone app, with an edge light and glow while it shrinks | Shows the web dashboard and the mobile app are one product | — |
| D-18 | Nov 2026 | ChatGPT-refined file adopted as the new baseline | Designer's own refinement; all later edits continue from it and change only what is requested | — |
| D-17 | Nov 2026 | Four currency cards in the hero row: AED, USD, EUR, USDT (with Tether mark) | Business positioning across four account currencies | — |
| D-16 | Nov 2026 | Hero rebuilt in the style of a scroll story (intro → pitch → phone → card lift-off → stack → swap → flip → row with drawn notes), in TheOrangeCard's brand | Reference: meshwallet.app hero; final state matches the supplied row-of-cards image | — |
| D-15 | Nov 2026 | Navigation: top bar of pills identical in parts to the bottom pill bar; phone uses one top glass bar with hamburger and a solid menu panel | Consistency between top and bottom navigation; readability of the phone menu | — |
| D-14 | Nov 2026 | Preloader = React Bits Pro "Preloader", stairs variant, 10 columns, `#ef6400`, 1.5 s, text "TheOrangeCard" (set in capitals) | Replaces two earlier curtain loaders that did not match the reference | — |
| D-13 | Nov 2026 | All hovers animate in and out over 550 ms with one easing | Consistent, calm feel | — |
| D-12 | Nov 2026 | Section tags in small sentence case, pale grey; no numbers, dots, slashes or all-caps body text | Cleaner hierarchy; capitals only for acronyms | — |
| D-11 | Nov 2026 | Pricing tiers renamed Starter / Growth / Pro; Pro button uses the navigation's light-edge style | Business naming without "Business"; Pro is the highlighted plan | — |
| D-10 | Nov 2026 | Testimonials on white, using the designer's supplied portraits | Contrast with the dark sections around it | — |
| D-9 | Nov 2026 | Connect With Us as pop-up (desktop) / bottom sheet (phone) | Product pattern: centred dialog on web, sheet on mobile | — |
| D-8 | Nov 2026 | Custom smooth arrow cursor, interaction "boop" sound, smooth wheel scrolling | Brand feel on desktop; off on touch and reduced motion | — |
| D-7 | Nov 2026 | Marketing card set adds forest green, lime and silver-gray finishes; chip on the left | Visual variety for the marketing scenes (product finishes stay Orange, Ink, White) | — |
| D-6 | Nov 2026 | Gradients removed site-wide, then the orange glow restored only on the hero, spend and closing sections, at reduced intensity | Manager feedback against gradients; designer kept a subtle glow for the key moments | — |
| D-5 | Nov 2026 | Fonts stay Geist + JetBrains Mono | Explicit instruction: do not change the fonts | — |
| D-4 | Nov 2026 | Content is business-oriented (teams, limits, suppliers, multi-currency) | The dashboard and product are for businesses | — |
| D-3 | Nov 2026 | Mobile: 16 px side margins (except sliders), no hover states, fully rounded buttons, no shadows | Mobile standard from the Figma "Mobile2" buttons and the product spec | — |
| D-2 | Nov 2026 | Single-file HTML, no framework | Fast iteration with design; framework rebuild left to engineering | — |
| D-1 | Nov 2026 | Start from the Framer reference site, rebranded to TheOrangeCard | Speed; Framer project "TheOrangeCard" holds the CardBloom 3D component | — |
