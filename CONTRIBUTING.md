# Contributing

How Product Design and Frontend work together in this repository.

## Roles

| Role | Owns | Approves |
|---|---|---|
| Product Design (Hassan) | `design-system/`, `docs/product/`, `docs/explorations/`, `assets/`, `design/` | Any visual or behavioural change to `site/` |
| Frontend | Implementation, `docs/handoff/developer-handoff.md` integration sections | Code quality, performance |
| Product | `docs/product/product-brief.md`, launch checklist sign-offs | Scope, copy, figures |

## Branches

`main` is always the approved state. Work on short-lived branches:

| Prefix | For |
|---|---|
| `design/` | Design changes (new spec, tokens, assets, approved visual change) |
| `feat/` | New functionality (e.g. form back-end, analytics) |
| `fix/` | Bugs and design-QA findings |
| `docs/` | Documentation only |

## Commits

[Conventional Commits](https://www.conventionalcommits.org/): `type(scope): summary`

- Types: `feat`, `fix`, `design`, `docs`, `chore`, `perf`, `refactor`
- Scopes: `site`, `tokens`, `hero`, `pricing`, `nav`, `connect`, `assets`, `docs`, …
- Examples: `design(hero): dark dashboard morph`, `fix(nav): phone menu solid fill`, `docs(handoff): add motion spec`

## Pull requests

1. Open a PR against `main` using the template. Link the issue.
2. For anything that changes how the page looks or moves:
   - attach before/after screenshots at desktop, tablet and phone (same viewports as `docs/screens/`);
   - run the [design QA checklist](docs/handoff/qa-checklist.md);
   - request review from the design owner. **Design approval is required to merge changes in `site/`.**
3. If `site/index.html` changes, regenerate `site/split/` in the same PR and update the checksum in `site/README.md`.
4. If a value changes, update `design-system/tokens/tokens.json`, rebuild `tokens.css`, and update `foundations.md`.
5. If a decision is made, add it to [`docs/product/decision-log.md`](docs/product/decision-log.md).
6. Add an entry to [`CHANGELOG.md`](CHANGELOG.md) under **Unreleased**.
7. Squash-merge with a Conventional Commit title.

## Design hand-off standard

A design is ready for development when it has:

- [ ] Final states for desktop, tablet and phone (screens or a built prototype)
- [ ] Every component listed in `design-system/components.md` with variants and states (default, hover, pressed, focus, disabled, loading, empty, error as applicable)
- [ ] Tokens for every new value; no unnamed hex codes
- [ ] Motion described with triggers, ranges, durations and easing (as in the motion spec)
- [ ] Copy final, or placeholders listed in the launch checklist
- [ ] Accessibility notes: contrast, focus order, labels, reduced motion
- [ ] Assets exported to `assets/` with sources and licences noted

## Versioning

[Semantic Versioning](https://semver.org/) for the design release: **major** = new page structure or redesign, **minor** = new section/component or behaviour, **patch** = fixes and copy. Tag releases `vX.Y.Z` on `main`.
