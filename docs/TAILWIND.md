# Tailwind CSS Setup

Tailwind has been configured for this project.

What I changed:

- **Added** `tailwind.config.cjs` and `postcss.config.cjs`.
- **Added** Tailwind directives to `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- **Added** a demonstration Tailwind class to `src/App.jsx` (`<h1 className="text-3xl font-bold underline">Vite + React</h1>`).

How to run locally:

```bash
cd hospitalbooking
npm install
npm run dev
```

Open http://localhost:5173 and verify the styles (the H1 should be larger, bold, and underlined).

Notes:

- If you add new file types or locations containing classes, update `content` in `tailwind.config.cjs`.
- For production builds, Tailwind will purge unused CSS using the configured `content` paths.

Note for Tailwind v4 users: Tailwind moved its PostCSS plugin into a separate package. If you see an error about using `tailwindcss` as a PostCSS plugin, install `@tailwindcss/postcss` (devDep) and update `postcss.config.cjs` to use `"@tailwindcss/postcss": {}` instead of `tailwindcss: {}`.
