# Interactive Periodic Element Explorer

A single-page educational reference web app for exploring all 118 chemical elements, their atomic properties, and animated Bohr electron shell configurations.

## Features

- **Complete 118-Element Periodic Table**: Standard 18-column layout with separated lanthanide (`57–71`) and actinide (`89–103`) rows, displaying atomic number, symbol, name, atomic mass, and room-temperature state.
- **Live Search & Category Filtering**: Filter elements instantaneously by name, chemical symbol, or atomic number, toggle category filters (`Alkali Metals`, `Alkaline Earth`, `Transition Metals`, `Post-Transition`, `Metalloids`, `Nonmetals`, `Halogens`, `Noble Gases`, `Lanthanides`, and `Actinides`), and reset filters with one click.
- **Detailed Element Inspector**: View atomic mass, period and group, electron configuration, electronegativity, melting and boiling points, density, discovery year, summary characteristics, and everyday uses.
- **Interactive Bohr Electron Shell Diagram**: Animated HTML5 Canvas model rendering concentric electron shells (`K` through `Q`) with play/pause controls and interactive shell inspection.

## Files

- `index.html` — Semantic page structure
- `style.css` — Responsive grid layout and category styling
- `script.js` — Element dataset, filtering logic, and HTML5 Canvas Bohr diagram renderer

## Hosting on GitHub Pages

No build step or external dependencies are required. All assets use relative paths:

1. Push `index.html`, `style.css`, `script.js`, and `README.md` to your GitHub repository.
2. Open **Settings → Pages** in your repository.
3. Select the branch (such as `main`) and root folder (`/`) as the publishing source, then save.
4. Access the published site at `https://<username>.github.io/<repository>/`.
