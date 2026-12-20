# [simonesiega.com](https://simonesiega.com)

A collection of my projects, the stories behind them, and a little about me away from the keyboard.

If you’re working on something interesting or just want to chat, let’s connect on [LinkedIn](https://www.linkedin.com/in/simonesiega/) :)

[![Simone Siega’s portfolio homepage](.github/assets/home-preview.gif)](https://simonesiega.com)

## How it’s built

I built the site with Next.js, React, TypeScript, and Tailwind CSS. Each project pairs a [TypeScript entry](src/lib/config/text/projects/entries) with an [MDX case study](src/lib/config/text/projects/content). The homepage and project pages share the same data, so I only need to update it in one place.

## Run locally

Use Node.js 26 ([`.node-version`](.node-version)) and the Bun version pinned in [`package.json`](package.json).

```bash
git clone https://github.com/simonesiega/portfolio.git
cd portfolio
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000). Analytics are disabled by default.

## Checks

Run `bun run check` for formatting, linting, type checking, unit tests, and a production build.

For browser tests, install Chromium, Firefox, and WebKit once. On Linux, add `--with-deps` to the install command.

```bash
bunx playwright install chromium firefox webkit
bun run test:e2e --workers=2
```

Playwright builds and starts its own server on port `3100`. Stop the dev server and let any other builds finish first, since they share the same `.next` directory.

## Production

To preview the production build locally, run `bun run build:local` followed by `bun run start`.

For deployment, set `NEXT_PUBLIC_SITE_URL` or `SITE_URL` before running `bun run build`. If both are defined, `NEXT_PUBLIC_SITE_URL` takes precedence.

See [`.env.example`](.env.example) for analytics and security settings. Never store secrets in `NEXT_PUBLIC_*` variables.

## License

[MIT](LICENSE)
