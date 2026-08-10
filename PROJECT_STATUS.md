# FPC Wichita V2 — Project Status

## Included

- Complete visual/UX rebuild of V1 rather than incremental styling
- Supplied official FPC Wichita logo system integrated into navigation, footer, brand motion, favicon, and app icon treatment
- Cinematic current-service hero with resilient local fallback
- Conversion-oriented first-visit sequence focused on reducing uncertainty before asking for commitment
- Dynamic next-service countdown in America/Chicago
- Centralized Sunday/Wednesday schedule
- Sticky Worship / The Word / Prayer visual sequence
- Scroll reveals and controlled parallax with `prefers-reduced-motion` support
- Current public FPC social moments and direct post links
- Current official YouTube RSS Watch experience with future-video filtering
- Visitor, Connect, Watch, Events, Prayer, Home Bible Study, Give, About, Leadership, Beliefs, UPCI, Contact, Español, Privacy, and 404 routes
- FPC app pathways for Apple and Google Play
- Current Pushpay giving route
- Server-side form endpoint with Zod validation, payload limit, honeypot, origin checks, basic rate limiting, optional Supabase persistence, and optional Resend notification
- Unique route metadata, Church JSON-LD, sitemap, robots, manifest, favicon/app icon, security headers
- Keyboard-trapped mobile menu with Escape-to-close and focus return
- `VERIFIED_CONTENT.md` factual source ledger
- `AUDIT_AND_REBUILD.md` documenting why V1 was rejected and how V2 addresses it

## Deliberately omitted rather than guessed

- Exact parking lane/visitor-space instructions
- Exact entrance-door guidance
- Exact service duration
- Per-service children's check-in details
- Transportation/ride claims
- Detailed property accessibility claims
- Independent Spanish-service schedule beyond currently verified in-service translation
- Unapproved leadership biographies
- Unverified one-off event dates

## Before replacing production

1. Install dependencies.
2. Run `npm run typecheck`, `npm run lint`, and `npm run build`.
3. Configure a real form destination (Supabase recommended; Resend may also be configured).
4. Deploy to a Vercel preview URL and test every CTA/form on mobile and desktop.
5. Run Lighthouse and keyboard/reduced-motion tests.
6. Replace remote service thumbnails with approved original-resolution FPC photography whenever the church supplies it; `content/media.ts` is designed for this swap.
