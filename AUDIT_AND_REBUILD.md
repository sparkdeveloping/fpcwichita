# FPC Wichita — Audit and V2 Rebuild Decisions

Audit date: 2026-08-10

## Primary objective

The site is judged by one first-time-visitor outcome: a person should understand what FPC is about, know what a Sunday looks like, feel less uncertain about arriving, recognize that real people and real ministry are present, and have a clear next step to visit.

## Legacy site: fpcwichita.org

### What was worth preserving

- Authentic FPC language and ministry substance.
- Current location, phone, service schedule, translation statement, UPCI relationship, and world-gospel vision.
- Prayer as a real pastoral pathway with privacy choices.
- Home Bible Study as a first-class ministry response.
- Existing app as an operational church-life hub.
- Real ministries including Teen Outreach and International Asian & Filipino Ministry.
- Existing “There is room in the house of God for everybody” welcome language.

### Main problems

- Organization-first hierarchy rather than a nervous first-time visitor's sequence of questions.
- Current church life is difficult to scan quickly.
- Watch and Events function more like directories/embeds than designed experiences.
- Important visitor reassurance is buried in copy rather than shown visually.
- Weak visual hierarchy and limited storytelling do not communicate the emotional reality of worship, prayer, preaching, generations, and belonging.

## V1 deploy: fpcwichita.vercel.app

### What V1 improved

- Cleaner information architecture.
- Centralized service schedule.
- Dedicated Visit, Prayer, Bible Study, Watch, and Connect routes.
- Better typography and spacing than the legacy site.
- Dynamic YouTube feed and server-side form foundation.

### Why V1 was rejected

1. **The hero was an art-direction idea, not proof of church life.** The abstract rings and oversized type dominated while real people were absent.
2. **Too little photography.** The package effectively relied on one low-resolution worship asset and a campus image even though the design brief called photography the brand.
3. **Broken remote thumbnails.** The deployed Watch experience routed YouTube images through Next Image optimization and produced failed images on the Vercel deployment.
4. **Developer language leaked into public UX.** Visitors were shown implementation notes, verification gaps, CMS/model language, and “not verified” warnings.
5. **Verification was allowed to become anti-hospitality.** Instead of silently omitting facts that were not known, pages highlighted what the build did not know.
6. **Weak conversion psychology.** A Plan Your Visit CTA existed, but the site did not first answer the emotional questions that make a person comfortable clicking it.
7. **Motion system was effectively absent.** There was no meaningful cinematic scroll sequence or parallax system.
8. **Connect and Events regressed in usefulness.** Data purity became more important than showing church life.
9. **Typography carried too much of the emotional load.** Repeated oversized editorial headings created sameness instead of rhythm.

## V2 conversion architecture

### 1. Is this church alive?

The first screen now uses current FPC service media as visual evidence, not abstract graphics as the main image. The supplied FPC flame becomes a secondary brand/motion layer.

### 2. When and where do I go?

The service utility immediately exposes Sunday morning/evening, location, and translation availability. A dynamic next-service card makes the schedule feel current.

### 3. What if I feel awkward?

A first-Sunday reassurance section explicitly handles uncertainty: not knowing people, not knowing the atmosphere, and just needing the basics. It links the visitor to actual service media instead of generic promises.

### 4. What does this church actually value?

The House section explains FPC's Apostolic Pentecostal identity and UPCI relationship. The cinematic experience sequence then shows Worship, The Word, and Prayer as distinct lived experiences.

### 5. What if I need ministry before I need membership?

Prayer, Home Bible Study, and direct contact are presented as pastoral actions, not lead-generation funnels.

### 6. Are there people here in my season of life?

Connect surfaces current public ministry evidence for children, teenagers, adults, international ministry, Bible study, and prayer instead of a generic card directory.

### 7. Is anything happening between Sundays?

Current public social posts are turned into a “What God is doing” section, with direct links back to FPC's own channels.

### 8. Can I test the experience before I visit?

Watch is integrated into the conversion path. The latest service feed is current and remote images use a fallback-capable `<img>` path to avoid the V1 optimizer failure.

### 9. What do I do next?

The page ends with the actual Sunday schedule, translation availability, location, directions, and one dominant invitation to plan the first visit.

## Motion rules in V2

- Reveal: IntersectionObserver-driven editorial reveals.
- Parallax: requestAnimationFrame updates limited to visible media/brand elements.
- Experience sequence: sticky full-viewport media panels for Worship / The Word / Prayer.
- Hero: slow-scale media motion with layered shading and FPC flame treatment.
- Header: transparent-to-solid transition on scroll.
- Hover: image scale, border/arrow response rather than generic card lift.
- Accessibility: all decorative motion resolves to static presentation when `prefers-reduced-motion: reduce` is enabled.

## Content philosophy

Current FPC site and current official social/YouTube material are the working source. Newer authoritative material wins when older indexed content conflicts. Unknown operational details are omitted, not invented and not exposed as developer warnings.
