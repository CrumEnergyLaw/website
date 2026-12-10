# Crum Energy Law

A lightweight website for Crum Energy Law, led by managing partner Lisa Crum. Firm, About, Services, and Contact Us are separate static HTML pages. Biographical copy, matter descriptions, and contact details are illustrative.

## Run locally

Use Node.js 24 LTS and npm. Run these commands from the repository directory.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Edits to HTML, CSS, and TypeScript appear in the browser as you work.

## Verify the production build

```sh
npm run build
npm run preview
```

The build checks TypeScript and generates the static site in `dist/`. The preview command serves that build locally. Run `npm run check` for the type check alone.

See the [design and maintenance guide](DESIGN.md) for the file map, global theme settings, and instructions for editing content.
