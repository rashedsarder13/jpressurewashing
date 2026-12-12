# Johnson's Pressure Washing, LLC website

Next.js (App Router), TypeScript, Tailwind CSS and Lucide icons. All pages are statically generated.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` to the live domain before deploying (see `.env.example`). Canonical links, the sitemap,
structured data and social previews all use it.

## Confirm with the owner before launch

| Item | What the site uses now | Why it needs checking |
| --- | --- | --- |
| Ownership and name | Johnson's Pressure Washing, LLC, Albany | A BBB profile with the same phone and Facebook link is titled "Johnson's Pressure Washing Services, LLC" (Leesburg), is marked out of business, and records new ownership dated 4/3/2026. |
| Email | `jpressurewashing96@gmail.com` | Seen only in search results for the Facebook page. **Estimate requests go here.** |
| Rating | 4.9 stars, 79 reviews | Taken from the project brief. Not checked against Google. |
| Street address | Not shown | Public listings disagree (2925 Ledo Rd Ste 9 and 924 Gaissert Rd, among others). |
| Window cleaning | Shown as "Ask about availability" | Not found in the business's own listings. |
| Free estimates | Stated on the site | Seen in a Facebook video post offering a free quote. |
| Licensing and insurance | Not mentioned | Nothing verified. |

## Brand assets still needed

- **Logo:** save it as `public/brand/logo.svg`, `logo.png` or `logo.webp`, then rebuild. It replaces the text wordmark
  in the header and footer. A logo made for light backgrounds may need a second version for the dark footer.
- **Colors:** the current navy, blue and amber are provisional. Change the values in the `@theme` block of
  `app/globals.css`. Also update `app/icon.svg`, the theme color in `app/layout.tsx`, and `public/og.jpg`.
- **Job photos:** the before/after sliders are illustrations (stock photos with simulated soiling) and are labelled that
  way. To show a real job, put a before and an after photo taken from the same spot in `public/images/before-after/`
  and add an entry with `real: true` in `lib/projects.ts`. Remove the illustrations once there are enough real jobs.
- **Reviews:** add exact Google or Facebook review text to `lib/reviews.ts`. The review cards appear automatically.

## Quote form

With no `NEXT_PUBLIC_FORM_ENDPOINT`, the form opens a pre-filled email in the visitor's email app. The visitor has to
press Send, and attach any photos there. For direct delivery with photo upload, set the variable to a form service that
accepts multipart POSTs, rebuild, and send a test request. Add spam protection through that service.

## Where things live

| Path | Contents |
| --- | --- |
| `lib/site.ts` | Phone, email, links, rating |
| `lib/services.ts` | Service copy, SEO titles and images |
| `components/` | Page sections and the form |
| `app/` | Routes, metadata, sitemap, robots |

Photo sources are listed in `CREDITS.md`.
