# RZ Group Workspace Rules

Always apply these skills for every task in this repository:

- `caveman`: concise, fluff-free chat responses in the user's language (plain prose for code, docs, and commits).
- `humanizer`: natural prose without AI writing tells or em dashes.
- `ponytail`: smallest complete change, minimal dependencies, no speculative abstractions.
- `frontend-ui-engineering`: accessible, responsive, modular components with semantic HTML and token-based styling.
- `ui-styling`: token-based styling, responsive mobile-first layouts, accessible component patterns, and theme contrast adapted to this repo's static HTML/CSS/JS stack.
- `ui-ux-pro-max`: visual hierarchy, contrast, touch targets (min 44px), and static performance practices.
- `antislop-ui` (with `antislop` core, saved mode: `after`): filter UI/visual slop, justify visual decisions, enforce layout rhythm, motion discipline, and static performance checks.
- `antislop-copywriting` (with `antislop` core, saved mode: `after`): honest copy, real data or explicit placeholders, no fabricated stats/testimonials, numbered audit report after changes.

## Project Boundaries

- Stack: static HTML, CSS, and vanilla JavaScript with local vendor libraries (`js/vendor/`: GSAP, ScrollTrigger, Lenis, Motion). Zero build step required.
- Palette: full monochrome scale (`#F8F9FA`, `#E9ECEF`, `#DEE2E6`, `#CED4DA`, `#ADB5BD`, `#6C757D`, `#495057`, `#343A40`, `#212529`).
- Never modify `/Users/rizaadtya/Documents/web-portofolio-riza`. Treat it as read-only reference for RZ Dev portfolio data.
- Keep all business content (services, projects, documentation, products, why, about, contact) in `js/data.js` so updates require no HTML structure edits.
- RZ Second only covers buying/selling pre-owned devices and sourcing devices on request (no consignment / titip jual).
- Never fabricate customer numbers, ratings, testimonials, or unverified claims.
- After verifying any requested change in this repository, commit with a Conventional Commit message and push directly to `origin main` (never force-push without explicit confirmation).
