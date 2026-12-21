# SAMA (سما) — Individual Website (Task 2)

**Module:** Web Foundations (`UFCFTN-30-0`) — GCET / UWE Bristol  
**Student:** Samiya Ali Salim Al-Busaidi (`251049`)  
**Starting Page:** `index.html`

## Project Structure

- `index.html` — Homepage with hero search, category index, featured activities, and organiser callout
- `explore.html` — Filterable activity directory (keyword, category, governorate, OMR price)
- `activity-details.html` — Dynamic activity detail view (`?id=...`), reservation state, and direct organiser messaging
- `request-space.html` — Labelled HTML5 venue enquiry form with privacy consent, error summary, and confirmation state
- `about.html` — Mission, accessibility commitment, native `<details>` FAQ accordion, and external Oman/W3C links
- `css/styles.css` — Single shared external CSS3 stylesheet (CSS Grid, Flexbox, custom properties; zero frameworks)
- `js/app.js` — External event-driven JavaScript using `document.getElementById()` for navigation, filtering, messaging, validation, and FAQ expand/collapse
- `images/` — Optimised editorial Oman photography assets (JPEG)

## How to Run Locally

No build tools, dependencies, or servers are required:

1. Extract this archive into a folder.
2. Double-click `index.html` to open it in any modern browser (Google Chrome, Mozilla Firefox, Microsoft Edge, or Safari).
3. All internal links, filters, reservation demos, organiser messaging, and form confirmation states work offline.

## Standards & Accessibility

- Pure semantic HTML5, CSS3, and vanilla JavaScript (no Bootstrap or JS frameworks).
- Designed and tested for Mobile (`414 × 896`), Tablet (`768 × 1024`), and Desktop (`1366 × 768`).
- WCAG 2.2 AA colour contrast verified mathematically (`#1A4349` on white `10.81:1`, `#0F6967` on white `6.49:1`, `#FFFFFF` on `#B35827` `4.84:1`).
- Images generated with AI tooling strictly for non-commercial academic coursework demonstration; no third-party copyrighted stock images are used.
