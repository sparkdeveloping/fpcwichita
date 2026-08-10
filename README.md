# FPC Wichita — Revival in Motion

Production-oriented Next.js App Router rebuild foundation for First Pentecostal Church of Wichita, Kansas.

## Stack

- Next.js 16.3 App Router
- React 19.2
- TypeScript
- Tailwind CSS 4.3
- Server Components by default
- Route Handler forms with validation, honeypot, payload limits, origin checks, and rate limiting
- YouTube RSS integration for current service content without an API key
- Centralized service schedule and church configuration
- WCAG-oriented navigation, focus states, reduced-motion support, and semantic structure

## Run locally

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production checklist

1. Review `VERIFIED_CONTENT.md` and re-verify every Medium/Low-confidence item before publishing.
2. Add approved high-resolution FPC photography in `public/images/` and update `content/media.ts`.
3. Configure Supabase and/or Resend before enabling public forms. In production the forms refuse to silently discard submissions.
4. Replace the empty event adapter with the church's chosen CMS/CCB source.
5. Confirm parking, entrance, children's ministry, accessibility, transportation help, current ministries, Spanish worship details, leadership bios, and final giving URL.
6. Run `npm run build`, Lighthouse, keyboard testing, and screen-reader checks.

## Content architecture

- `content/site.ts` — one source of truth for location, contact, schedule, languages, social links
- `content/ministry.ts` — verified ministry records only
- `content/events.ts` — typed event model and filtering helpers
- `content/media.ts` — approved local image registry
- `lib/youtube.ts` — current YouTube feed
- `lib/forms.ts` — validation/security/persistence utilities

## Forms database

Create a Supabase table (or adapt `lib/forms.ts`) with these minimum fields:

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

Keep the service-role key server-only.

## Photography

The included FPC images were downloaded from the church's existing public website as implementation references. Replace or supplement them with the church's approved original-resolution media library before final launch.
# fpcwichita
