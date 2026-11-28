# Risan Shrestha: Portfolio

A single-page portfolio built with React, Vite, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

## Installing the modules one by one

If you ever need to install them manually:

```bash
# App
npm i react react-dom framer-motion opentype.js

# Build tools and styling (dev dependencies)
npm i -D vite @vitejs/plugin-react tailwindcss @tailwindcss/vite
```

### Icon and font modules

```bash
# Skill logos (Figma, Adobe XD, Canva, Notion, VS Code, Git, GitHub, HTML, CSS, JavaScript, React)
npm i devicon

# Script font used by the animated signature
npm i @fontsource/herr-von-muellerhoff
```

The Framer and Adobe InDesign logos are not in the icon package, so they are drawn inline in `App.jsx`.

## Project structure

```
Portfolio/
├── public/                         Static files (currently empty)
├── src/
│   ├── components/
│   │   └── ui/
│   │       ├── signature.jsx       Animated handwritten signature
│   │       ├── navigation-menu.jsx Floating nav pill
│   │       ├── chrome-arcs.jsx     WebGL shader background
│   │       └── dock-tabs.jsx       Dock-style skill icons
│   ├── App.jsx                     Page layout and all sections
│   ├── main.jsx                    React entry point
│   └── index.css                   Tailwind import and global styles
├── index.html                      HTML shell and Montserrat font link
├── jsconfig.json                   Editor support for the "@/" alias
├── vite.config.js                  Vite, React, Tailwind and the "@/" alias
├── package.json                    Dependencies and scripts
└── README.md
```

## Notes

- The date in the hero uses the visitor's own device clock.