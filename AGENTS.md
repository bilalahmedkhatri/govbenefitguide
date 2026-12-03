<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Content seeding rule

Reference data (countries, regions, categories) aur 27 general benefit listings `supabase/migrations/20261203010000_seed_benefits.sql` me hain. Har seeded benefit ke saath official government source + verification date hai (publish guard enforce karta hai), lekin descriptions jaan-boojh kar general hain — exact amounts/thresholds nahi diye. Naya benefit publish karne se pehle official source + `last_verified_at` zaroori hai; AI eligibility rules ya policy changes publish nahi karega. Launch se pehle seeded rows dobara verify karni hain.

## Known behavior: benefit pages

Published benefit pages are prerendered at build from `getPublishedBenefitEntries()`; unknown slugs return a real 404. Naya benefit publish karne ke baad build ya `POST /api/revalidate` (`{ "tag": "benefits" }`) chalayein — page pehli request par render ho jayega, magar sitemap aur baqi cached shells refresh karne ke liye revalidate zaroori hai. `last_verified_at` sitemap me `lastModified` banta hai.

## SEO plumbing

- `src/lib/site.ts` = canonical origin (`NEXT_PUBLIC_SITE_URL`), site name, OG helpers. Production me env set karna zaroori hai, warna sab localhost par point karega.
- `src/lib/seo.ts` `pageMetadata()` har page ki canonical + OpenGraph + Twitter image banata hai.
- OG image `src/app/og/route.tsx` par generate hoti hai (`next/og`), title/subtitle query se. Koi raster asset repo me nahi.
- Structured data: Organization + WebSite (SearchAction) root layout me; BreadcrumbList + ItemList page-level components (`src/components/seo/`); benefit page par WebPage + GovernmentService (dates `last_verified_at` se).
- On-demand cache refresh: `POST /api/revalidate` with `Authorization: Bearer $REVALIDATE_SECRET`, optional `{ "tag": "benefits" }`. Admin publish flow isi ko call karega.

## Benefit finder

`/finder` sirf discovery hai — plain-language topic (category slug) + country se published programs dikhata hai. Ye eligibility/amount calculate nahi karta aur koi verdict nahi deta; page par ye baat likhi hai. Amount calculators sirf tab banayein jab official rates/rules editorial verify kare (AI khud eligibility rules publish nahi karega).

## Images

Koi stock photo nahi hai: category art inline SVG + MUI icons (`src/components/media/category-art.tsx`), hero inline SVG (`hero-art.tsx`), aur country flags `public/flags/*.svg`. Category image DB column ki zaroorat nahi — slug se art map hota hai. Image generation credits khatam hone ki wajah se raster art nahi bana; jab Backblaze B2 credentials mil jayein to `public/flags` aur future `public/images` ko B2 par upload karke base URL switch karna hai (bucket layout same paths rakhein). `.env.example` me B2 placeholders hain.


