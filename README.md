# challoner.dev

David Challoner’s portfolio. Next.js 16 builds a static export with React 19, TypeScript, Tailwind CSS and Motion. The site uses Fraunces, Geist and JetBrains Mono through `next/font`.

## Local development

```sh
npm ci
npm run dev
npm run format:check
npm run build
```

The development server runs at http://localhost:3000. The build checks types and writes the static site to `out/`. Cloudflare Pages publishes the production site from `main`.

## Update the portfolio

- Edit the project catalog in `lib/projects.ts`. Give each entry a public GitHub repository name, a website URL, or both. Categories and totals on the Projects page follow the catalog.
- The homepage shows `featuredProjects` in order. Match each featured project’s name to a drawing in `components/projects/diagram.tsx`. The About page links to named projects independently of their position in the catalog.
- Edit the introduction in `components/home/hero.tsx` and the featured chapter in `components/home/featured.tsx`. The illustration is in `assets/los-angeles.webp`.
- Other pages live in `app/about`, `app/articles`, and `app/consulting`, with their sections in the corresponding `components` directories.
- Shared colors and type sizes live in `tailwind.config.ts`. Global typography, texture and the responsive homepage illustration live in `app/globals.css`.
