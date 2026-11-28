# Chithrika Digital Studio

## Local development

This project uses Next.js 16 App Router, React 19, and Tailwind CSS 4.

```sh
npm ci
npm run dev
```

Before release, run:

```sh
npm run lint
npx tsc --noEmit
npm run build
```

## Media

Photography image paths are delivered from the `chithrika-photo-studio` Cloudinary folder using `cloudinary-loader.ts`. Set `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` in the local and deployment environments. The source identifiers map to files already uploaded to the matching Cloudinary folders. The home hero video and studio owner portrait are served from the matching `brand` folder in Cloudinary.

## Enquiries

The enquiry form validates visitor input and opens WhatsApp with a prefilled message. Visitors must review and send the message in WhatsApp. If `ENQUIRY_WEBHOOK_URL` is configured, the validated enquiry is also forwarded server-side. Set `ENQUIRY_WEBHOOK_SECRET` only when the receiving endpoint requires bearer authentication. The API currently has no rate limiting; add a rate limiter before relying on webhook delivery at scale.

## Business details and launch checks

Business contact details, region, social profiles, and the demo flag are maintained in `data/site.ts`. Verify those values with the studio before launch; the configured phone and WhatsApp numbers currently differ. Do not publish unconfirmed information.

Indexing defaults to disabled. `NEXT_PUBLIC_ALLOW_INDEXING` must be deliberately set to `true` to allow crawling, emit canonical/social absolute URLs, or populate the sitemap. Keep it `false` or unset until launch approval. `NEXT_PUBLIC_SITE_URL` is the required production origin before deployment; leave it blank until the owner supplies the real domain. It is normalized to an origin, so paths and trailing slashes are removed. Without it, canonical URLs and absolute social URLs are omitted and the sitemap is empty. The approved branded social preview is `/brand/social-preview.png` (1200 × 630).

## Cloudflare Workers preparation

This is a Next.js 16 App Router application with server-rendered pages and an `/api/enquiry` Route Handler, so a plain static export is not suitable. Cloudflare currently recommends beta `vinext` for new Next.js Workers projects. Its compatibility check passed for most project features, but reported that it ignores this project's `images.loaderFile` configuration. That loader is required for the current Cloudinary image URLs, so the prepared configuration uses Cloudflare's supported OpenNext adapter with the existing Next build. The OpenNext preview runs locally in the Workers runtime; do not run a deploy command as part of local validation. The current app uses a custom Cloudinary image loader and Cloudinary-hosted hero video, so those remote delivery paths remain external to the Worker. The contact form may call its configured server-side webhook, but its WhatsApp handoff still requires the visitor to review and send the message.

The OpenNext configuration does not add R2, Cloudflare Images, or other paid bindings/services. No Cloudflare account ID is needed for local preview. Confirm current Workers plan limits and costs with Cloudflare before launch; usage beyond any included free allowance may require a paid Workers plan.

## Environment variables

- Required: `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` for the existing Cloudinary image and video URLs.
- Required before production deployment: `NEXT_PUBLIC_SITE_URL`, supplied by the owner as the real site origin. Leave it blank locally until known; no default or localhost canonical is used.
- Optional, launch-gated: `NEXT_PUBLIC_ALLOW_INDEXING`. Missing or `false` keeps pages `noindex, nofollow`, disallows crawling, and suppresses sitemap entries. Set to `true` only after explicit launch approval and after setting the real site URL.
- Optional, server-only: `ENQUIRY_WEBHOOK_URL`, `ENQUIRY_WEBHOOK_SECRET`, and `ENQUIRY_REDIRECT_URL`. The configured enquiry path continues to require the visitor to review and send their WhatsApp message.
- Listed for possible Cloudinary API tooling: `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`. The website currently reads only `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`; do not add secret values to `.env.example`.
- No account-specific or public Cloudflare environment variable is needed for the prepared local OpenNext preview. Configure deployment values only after the owner provides the real site origin and launch settings. Never commit account IDs or secrets.

Cloudflare project/account identifiers are intentionally not configured here. Cloudflare preview/build variables must be supplied in the chosen adapter's local environment or dashboard before launch. `NEXT_PUBLIC_*` values are embedded at build time. Never place account credentials or webhook secrets in `.env.example`.
