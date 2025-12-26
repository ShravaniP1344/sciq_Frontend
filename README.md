# Harbor Living — Waterfront Apartments (Static Frontend)

Modern, responsive static site showcasing apartment rentals with a desktop sidebar and mobile hamburger. No build tools required — open `index.html`.

## Run Locally

- Double-click `index.html` to open in your browser, or serve locally for testing.

```powershell
cd "c:\Users\Shravani\Documents\Sciqus Frontend"
Start-Process "$PWD\index.html"
```

Optional server (Node):
```powershell
npm.cmd -g install serve
npx.cmd serve -l 5173 .
```

## Deploy (GitHub Pages)

This repo includes a Pages workflow (`.github/workflows/pages.yml`). To publish:
- Open GitHub → Repo Settings → Pages → Set "Deploy from a branch" or "GitHub Actions".
- If using Actions, the workflow will deploy on every push to `main`.
- Your site will be live at `https://ShravaniP1344.github.io/sciq_Frontend/` once Pages is enabled.

## Structure

- `index.html`: Header, desktop sidebar, six content containers (gallery, highlights, floor plans, location, inquire, amenities)
- `styles/styles.css`: Theme tokens, 12-col grid, components, responsive rules
- `scripts/main.js`: Sidebar toggle, smooth scroll, reusable slider logic
- `PRESENTATION.md`: Architecture overview and interview Q&A notes

## Design Principles

- Accessible: skip link, visible focus, semantic tags, ARIA on controls
- Responsive: mobile-first single column; desktop 12-col grid with sidebar
- Performant: minimal JS, optimized layout, lazy imagery
- Maintainable: CSS custom properties (tokens) + small components

## Customization

- Update colors in `:root` to match brand
- Replace gallery images (royalty-free sources) and copy per property
- Hook up actions (inquire/apply) to a backend or form service if needed
