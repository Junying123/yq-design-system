# YQ design system

The colours, type, logos, components and brand rules of Yi Quan Trading Enterprise (YQ), in one place. The website, social posts, documents and decks all take their look from here. The pages are built with [Storybook](https://storybook.js.org).

## See it

```sh
npm install
npm run dev
```

Then open http://localhost:6006. You need Node.js 22 or newer.

## What is here

| Folder | What |
| --- | --- |
| `tokens/tokens.json` | The one file that sets colours, type, spacing, corners and shadows |
| `tokens/dist/` | The same values as CSS variables and as plain JSON (generated) |
| `logos/` | The YQ logo as SVG and PNG |
| `fonts/` | Outfit |
| `components/` | React components, including the social post |
| `styles/index.css` | One import for fonts, tokens and component styles. Needs Tailwind CSS 4. |
| `docs/`, `stories/` | The pages you see in Storybook |

## Change a token

1. Edit `tokens/tokens.json`.
2. Run `npm run tokens`.
3. Run `npm test`. It fails if a generated file is out of date, a component uses a raw colour, or text would be too pale to read.

## Use it elsewhere

- **CSS:** import `tokens/dist/tokens.css` and write `var(--yq-color-navy)`.
- **Scripts, PDFs, email:** read `tokens/dist/tokens.json`.
- **React:** import `styles/index.css` once, then use the components from `components/`.

## Publish the pages

The pages are hosted on Vercel. Import this repository in Vercel once; `vercel.json` holds the build settings, and every push to `main` then updates the site. GitHub Actions tests each push and pull request.

## Rights

The YQ name and logos belong to Yi Quan Trading Enterprise Pte. Ltd. and may not be used without permission. No licence is granted for the rest of this repository yet. Third-party work keeps its own licence, listed in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
