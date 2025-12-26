# Sciqus Static Frontend

A clean, modern, fully static landing page designed to be easy to present in interviews. No build tools required — just open `index.html`.

## Run

- Double-click `index.html` to open in your browser, or serve locally to avoid any CORS/font issues.

Windows PowerShell example using Python (if installed):

```powershell
# From the project folder
python -m http.server 5173
# then open http://localhost:5173
```

Node.js (if installed):

```powershell
# Install once
npm -g install serve
# Run
serve -l 5173
```

## Structure

- `index.html`: Semantic HTML with accessible navigation and sections
- `styles/styles.css`: Theme tokens, layout, components, responsive rules
- `scripts/main.js`: Small progressive enhancements (menu, smooth scroll)

## Design Principles

- Accessible: skip link, focus styles, high contrast, semantic tags
- Responsive: mobile-first grid system, fluid typographic scale
- Performant: no heavy frameworks or runtime dependencies
- Maintainable: CSS custom properties (tokens), small and readable files

## Customizing to Your Brief

- Replace section copy to match the PDF’s required content.
- If specific colors are mandated, update CSS tokens in `:root`.
- If external assets are provided, add them under `assets/` and reference from HTML.
- If the brief disallows external fonts, remove Google Fonts link and rely on system fonts.

## Talking Points (for interview)

- Why static: reduces complexity, easy to host anywhere, fastest path to value.
- Accessibility: keyboard nav, visible focus, ARIA where helpful, color contrast.
- Responsive strategy: mobile-first CSS grid, container widths, spacing scale.
- CSS architecture: utility helpers + small components; tokens for theming.
- JS discipline: only for enhancement (menu toggle, smooth scrolling).
- Performance: minimal JS, no runtime framework, small CSS, lazy assets (if added).

## Notes

- The design intentionally uses system-safe choices; you can swap branding/colors in minutes.
- This is a baseline; once you share the PDF’s constraints, we’ll tailor sections to match exactly.
