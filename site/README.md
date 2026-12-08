# Site

| File | Role |
|---|---|
| [`index.html`](index.html) | **Canonical, design-approved build.** Self-contained (markup, CSS, JS, SVG, images). |
| [`split/index.html`](split/index.html) + [`split/styles.css`](split/styles.css) + [`split/main.js`](split/main.js) | The same page split into three files for reading and diffing. Generated from `index.html`; behaviour is identical. |

Preview: open `index.html`, or run `python3 -m http.server --directory site 8080`.

**Do not edit these files without design approval.** Changes go through a pull request with the design QA checklist — see [CONTRIBUTING](../CONTRIBUTING.md). When `index.html` changes, regenerate `split/` in the same pull request by moving the single `<style>` block to `styles.css` and the single `<script>` block to `main.js`, unchanged.

Checksum of the approved build (v1.0):

```
sha256  7d7f5f999a68c786b4aaf2353e3143ca898fa5ef2650f2c705aa68f3446c150b  site/index.html
```
