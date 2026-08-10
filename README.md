# FPC Wichita — Revival in Motion / V2

A full Next.js App Router rebuild for First Pentecostal Church of Wichita, Kansas, designed around one primary outcome: reduce first-visit uncertainty and make a real Sunday at FPC feel understandable before a guest arrives.

## What changed in V2

- Rebuilt the homepage instead of reskinning V1.
- Uses the supplied FPC Wichita logo system throughout the header, footer, favicon, mobile menu, and motion language.
- Replaced the abstract hero with current FPC service media from the church's public YouTube presence, with a local campus fallback.
- Added an intentional visitor-conversion sequence: emotional proof → service facts → first-visit reassurance → actual FPC identity → worship/Word/prayer experience → spiritual response → ministry fit → current social proof → watch → app → final invitation.
- Added masked/reveal motion, subtle scroll parallax, sticky cinematic experience panels, animated header behavior, image motion, and reduced-motion fallbacks.
- Reworked Watch so remote YouTube thumbnails use a resilient plain-image component instead of the Next Image optimizer path that failed on the V1 Vercel deployment.
- Removed all public-facing implementation notes, verification warnings, CMS language, and developer placeholders.
- Rebuilt Visit, Connect, Watch, Events, About, Leadership, Beliefs, UPCI, Prayer, Home Bible Study, Give, Contact, Español, Privacy, and 404 experiences.
- Added current social-content moments and direct public post links where available.
- Preserved one centralized schedule/configuration source in `content/site.ts`.

## Stack

- Next.js 16.3 App Router
- React 19.2.8
- TypeScript 5.9
- Tailwind CSS 4.3.3 toolchain
- Server Components by default
- Client components only for navigation, forms, dynamic media fallback, next-service countdown, and scroll motion
- YouTube RSS for current service data
- Optional Supabase submission storage
- Optional Resend notifications

## Run locally

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production setup

Set `NEXT_PUBLIC_SITE_URL` to the production origin. The service schedule, church address, translations, social links, app links, giving route, and YouTube channel are centralized in `content/site.ts`.

Forms are intentionally not allowed to silently discard submissions in production. Configure at least one real submission destination before launch; Supabase storage is recommended for prayer/visitor data. See `.env.example` and `lib/forms.ts`.

For a Vercel deployment, add the same environment variables in Project Settings → Environment Variables, then deploy normally.

## Content update map

- `content/site.ts` — church identity, location, service times, translation availability, social/app/giving links
- `content/media.ts` — curated hero/experience/leadership media and focal positions
- `content/ministry.ts` — ministry pathways
- `content/social.ts` — current social moments used on the site
- `content/events.ts` — typed event model and future one-off event adapter
- `lib/youtube.ts` — current official YouTube feed
- `VERIFIED_CONTENT.md` — factual source ledger
- `AUDIT_AND_REBUILD.md` — current-site/V1 audit and V2 decisions

## Photography and media strategy

The supplied FPC logo PNGs are included under `public/images/`. Current public FPC service media is intentionally referenced remotely from YouTube for the cinematic surfaces so the site reflects real church life now rather than generic stock imagery. Every remote media surface has a local fallback.

When approved original-resolution photography becomes available, replace individual entries in `content/media.ts`; page components do not need to be rewritten.

## Forms / Supabase

Recommended table:

```sql
create table public.fpc_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  form_type text not null,
  payload jsonb not null,
  status text not null default 'new',
  source text not null default 'website'
);
```

Keep `SUPABASE_SERVICE_ROLE_KEY` server-only. Prayer requests should be handled with the church's normal privacy and pastoral-care procedures.

## QA commands

```bash
npm run typecheck
npm run lint
npm run build
```

After deployment, run Lighthouse at mobile and desktop widths, keyboard-only navigation, reduced-motion testing, and a real form submission test.

## Important deployment note

This package was source-validated in the artifact environment (all TypeScript/TSX files transpile syntactically, local aliased imports resolve, and the stylesheet parses). The package registry was unavailable in that environment, so `npm install`/a complete Next production build could not be executed there. Run the three QA commands above after dependency installation before replacing the live site.
