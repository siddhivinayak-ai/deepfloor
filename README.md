# DeepFloor — Official Website

Official company website for **DeepFloor** — Agentic AI for Manufacturing.

> Building the intelligence layer for autonomous manufacturing.

## Tech Stack

- **React 18** + **Vite 6**
- **Tailwind CSS v4**
- **Lucide React** for minimal icons
- **CSS Variables & SVG** for the geometric isometric diamond floor-grid system

## Structure

```text
deepfloor/
├── public/
│   ├── images/
│   │   └── logo.png
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Intelligence.jsx
│   │   ├── Architecture.jsx
│   │   ├── Vision.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── BrandMark.jsx
│   ├── config/
│   │   └── site.js
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── useReveal.js
│   ├── styles/
│   │   └── globals.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Contact Configuration

Verified contact details (email, LinkedIn URL, scheduling link) are centralized in `src/config/site.js`. Placeholder states are rendered cleanly until verified values are supplied.
