# Gumbros Firewood — website

Homepage for Gumbros Firewood (Cowwarr, Gippsland). Next.js (App Router) · React · TypeScript (strict) · Tailwind CSS v4 · Vercel.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build
```

## Where things live

| What | Where |
|---|---|
| Prices, plans, Gum Club, coverage, phone, feature flags | `src/config/business.ts` (the only place to change them) |
| Navigation, routes, site URL, indexing switch | `src/config/site.ts` |
| FAQ copy (also feeds FAQ structured data) | `src/content/faq.ts` |
| Homepage sections | `src/components/*` |
| Order / account entry points (honest holding pages) | `src/app/order`, `src/app/account` |
| Legal placeholders | `src/app/legal/[slug]` |

## Supplied brand assets — ACTION REQUIRED

Vercel **production** builds fail if a `required` asset in `assets.manifest.json` is missing (logo, hero, campaign, Gum Club). The firewood product photos are optional for now: their sections render without an image until supplied. Check with `npm run check:assets`.

| File | Asset |
|---|---|
| `public/images/hero.jpg` | Hero photo: bloke in the blue princess dress in the recliner (≥ 2560 px wide preferred) |
| `public/images/light-my-fire.jpg` | "Come on baby, light my fire" promo image |
| `public/images/logo.png` | Gumbros logo (transparent PNG preferred; the white-background version also works on the white header/footer) |
| `public/images/firewood-load.jpg` | Real photo of a delivered load of split red gum (3:2) |
| `public/images/plans/light-heat.jpg` … `toasty-home.jpg`, `full-gum.jpg`, `absolute-unit.jpg` | Four matching real photos of ~75 / 150 / 200 / 300 kg of split red gum, same set, lighting and angle (4:3) |
| `public/images/gum-club.jpg` | Warm, realistic fireside lifestyle photo (4:5 or 3:2) |

Then run `python3 scripts/make-icon.py` to regenerate the favicon from the logo. Keep image aspect ratios (photos are 16:9-ish, ~1672×941).

## Search indexing

Indexing is **off** by default (`noindex` + `robots.txt` `Disallow: /`). It turns on only when **both**
`NEXT_PUBLIC_ALLOW_INDEXING=true` **and** Vercel reports `VERCEL_ENV=production`. Preview deployments can never be indexed.
Set `NEXT_PUBLIC_SITE_URL` to the confirmed production domain for canonical URLs, sitemap and Open Graph.

## Feature flags

Everything in `features` (`src/config/business.ts`) is `false`: ordering, subscriptions, Gum Club sign-up, accounts and payments are **not live**.
"Order firewood", "Choose plan", "Join the Gum Club" and "Account" lead to holding pages that say so plainly and collect no personal information.
The phone number `1800 GOT WOOD` stays hidden until `business.phone.enabled` is set to `true`.

## Deployments

- `main` → Vercel **production** (indexing still disabled until `NEXT_PUBLIC_ALLOW_INDEXING=true`).
- Any other branch → Vercel **preview**.
