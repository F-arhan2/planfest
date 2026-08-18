# Planfest — React + TypeScript + Tailwind CSS

Converted from the supplied HTML/CSS/JavaScript project.

## Stack
- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- React Router
- Lucide React

## Pages
- `/` — Home
- `/events` — Events with live search/category filtering
- `/about` — About
- `/pricing` — Pricing with plan actions
- `/login` — Login / Sign Up toggle

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Notes
- The original JavaScript DOM manipulation was replaced with React state and event handlers.
- The original multi-page HTML navigation was replaced with React Router.
- Styling is implemented with Tailwind utility classes and a small `src/index.css` for global tokens/animation.
- The original ZIP did not contain the referenced image assets, so the visual placeholders/mockups are recreated as React UI rather than broken image links.
- Authentication, checkout, OAuth, and event-detail navigation are UI placeholders until a backend is connected.
