# Studio workspace setup

## Local preview

1. Install dependencies with `npm ci`.
2. Add the existing Cloudinary cloud name, API key and secret to your ignored `.env.local`. Set a studio password of at least 16 characters in that file or in `.env.development.local`.
3. Run `npx wrangler d1 migrations apply STUDIO_DB --local`.
4. Run `npm run dev` and open [the studio workspace](http://localhost:3000/admin).

The workspace edits the local D1 database. Local uploads use the Cloudinary `chithrika-photo-studio/admin-preview/` prefix. Deleting a preview upload removes it from Cloudinary, while original site media stays protected in preview mode.

Use **Media library** to find files and see where they appear. Add a photo to publish it in Life in Frames and its service gallery. Opening an existing file lets you edit its title and description or replace it across its current placements. Open the existing homepage film to replace it with an MP4. Use **Website pages** or **Studio settings** to edit page copy or studio contact details. The enquiry inbox receives copies that visitors opt to send from the contact form. Visitors send their WhatsApp messages separately.

## Production release

The site uses the existing OpenNext Worker and a separate production D1 database. Sign in to Wrangler, create `chithrika-studio-content` in the Worker account, and set its actual `database_id` for `STUDIO_DB` in `wrangler.jsonc`. Run `npx wrangler d1 migrations apply STUDIO_DB --remote` before deploying. Keep the local database for preview.

Set `STUDIO_ADMIN_PASSWORD`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` as Worker secrets. Set `STUDIO_MEDIA_MODE=live` on the production Worker to enable original asset replacement and deletion. Build with the existing public Cloudinary cloud name, production origin and indexing settings. Preserve the original assets' credits and confirm usage rights for existing reference photographs before the client-facing release.

Run `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm run build:cloudflare`. Deploy through the existing Worker release process after approval, then confirm sign-in, publishing and public delivery.

When a file is replaced or deleted, the website change is saved first. The dashboard records any pending Cloudinary deletion and retries it on dashboard visits or through the **Retry** button.
