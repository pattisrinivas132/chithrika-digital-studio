# Chithrika Digital Studio

The public website for a photography and print studio in Wanaparthy, Telangana. Visitors can explore the studio’s work, browse photographs by service and prepare a booking enquiry in WhatsApp.

## First-phase website

- The homepage introduces the studio with a Cloudinary-hosted film, a wedding feature and links to the studio’s services.
- Dedicated pages cover weddings, pre-wedding sessions, engagements, events, baby milestones, maternity and family, solo portraits and in-studio services.
- The portfolio groups photographs into eight categories. The About, Contact and Image Credits pages complete the visitor experience.
- The contact form validates the visitor’s details and opens a prefilled WhatsApp message. The visitor sends it in WhatsApp. The first-phase application stores no enquiry records.

## Run locally

Use a Node.js version supported by Next.js 16 and Wrangler. Install dependencies with the committed lockfile.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Set `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` in `.env.local` before opening the website. Use an existing local environment file if one is already configured. Open [the development site](http://localhost:3000).

## Project guide

| Location | Contents |
| --- | --- |
| `app/` | Public routes, page copy, metadata and global styles |
| `components/` | Site navigation, galleries, motion, homepage sections and enquiry form |
| `data/` | Studio details, service descriptions, portfolio categories and image placements |
| `lib/cloudinary.ts` and `cloudinary-loader.ts` | Cloudinary delivery paths, image sizing and video delivery |
| `public/brand/` | Wordmarks, icons and web manifest |
| `wrangler.jsonc` and `open-next.config.ts` | Cloudflare Workers build configuration |

Phase one uses Next.js App Router, React, TypeScript and Tailwind CSS. Photography and film are served from the Cloudinary `chithrika-photo-studio` folder. Their source identifiers start with `/images/` and resolve to Cloudinary at render time. In this phase, content changes are made in source and released with the site.

## Builds and release settings

```sh
npm run lint
npx tsc --noEmit
npm run build
npm run build:cloudflare
```

Use `npm run preview:cloudflare` to build and preview in the local Workers runtime. Configure the public Cloudinary cloud name at build time. Set `NEXT_PUBLIC_SITE_URL` to the public origin and `NEXT_PUBLIC_ALLOW_INDEXING=true` when enabling search indexing. Local environment files and provider secrets stay outside Git.
