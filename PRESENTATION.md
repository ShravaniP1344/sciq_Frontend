# Presentation & Q&A Notes

Use these points to confidently explain your choices and handle common trick questions.

## Architecture Overview

- Pure static site: `index.html`, one CSS file, one JS file.
- Mobile-first CSS with CSS variables (tokens) for theme and spacing.
- Semantic HTML sections with accessible nav and forms.

## Key Decisions

- No build tools: faster iteration, fewer moving parts for a static brief.
- Minimal JS: only for menu toggle and smooth scrolling; everything usable without JS.
- Accessibility: skip link, focus-visible, high contrast palette, aria labels.

## Design System

- Tokens: `--primary`, `--accent`, `--bg`, `--text`, `--muted`.
- Scale: consistent gap sizes and radius for cohesive look.
- Components: buttons, cards, panels, quotes, forms.

## Performance

- Zero framework overhead; tiny JS; single CSS file.
- Gradients and SVG icons inline (no extra requests).

## Common Trick Questions & Answers

- Q: Why not use a framework?
  - A: Static brief + speed of delivery; frameworks add runtime and build complexity without clear benefits here. Can migrate later if requirements grow.

- Q: How did you ensure accessibility?
  - A: Semantic landmarks, skip link, keyboard focus styles, aria on controls, color contrast checks, and forms usable without JS.

- Q: What about scalability if the page grows?
  - A: CSS tokens and component patterns scale; can split CSS by feature or adopt a utility-first approach later with Tailwind or similar.

- Q: Any layout pitfalls you avoided?
  - A: Mobile-first grid, container max-width, readable line lengths, and predictable spacing to avoid layout shift.

- Q: How would you internationalize?
  - A: Keep copy in a JSON or separate files, set `lang` attribute per locale, and make layout flexible for longer text.

- Q: How to deploy?
  - A: GitHub Pages, Netlify, or any static host. No server needed.

## Next Steps (once PDF specifics are in)

- Align sections and copy with exact brief.
- Adjust palette and typography to required brand.
- Add/replace sections (pricing, team, FAQs) if mandated.
