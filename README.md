# Accsys Accountants – Astro test build

Test rebuild of the Accsys Accountants home page (concept 2, "fresh and light") in Astro, deployed to Cloudflare Workers as static assets. This is **not** the live site: it runs on a `*.workers.dev` URL and is marked `noindex`.

## Run locally

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs ./dist
```

## Structure

- `src/pages/index.astro` – the home page, assembled from section components
- `src/components/` – one component per section: Header, Hero, HelpTiles, Services, FreeGuides, Founder, Reviews, Insights, Contact, Footer (+ the Squares motif)
- `src/data/home.ts` – page copy (services, reviews, posts, contact details)
- `src/assets/` – brand images, optimised to WebP at build time by `astro:assets`
- `wrangler.jsonc` – Cloudflare Workers config, serving `./dist` as static assets

## Cloudflare Workers Builds

Connect this repo in Cloudflare (Workers & Pages → Create → Import a repository) with:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Production branch: `main` (other branches get preview URLs)

Brand colours: teal `#00A094` (`#007A70` for text/buttons), green `#8BC53C`, lime `#A0CE4E`, charcoal `#333333`. Font: Figtree.
