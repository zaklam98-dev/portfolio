# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Next.js (App Router) / React 19 / TypeScript / Tailwind CSS rebuild of a Figma
design for An Ny Lam's product design portfolio. **The site is feature-complete**:
Home, About, Contact, and all 7 case studies under `/work/*` are built — every
nav link resolves, nothing 404s. `work/hobbylink` is a "coming soon" page *by
design* (its Figma source is intentionally just a short hero + disclaimer,
not an unfinished build).

## Status at a glance

- ✅ **Completed** — see below. No known outstanding work.
- 🚧 **In progress** — nothing. Working tree is clean (all recent work is
  committed).
- ⏭️ **Next steps** — none blocking. See the polish/backlog list below.
- **Production/deployment** — see "Current production status" below.

## Current production status

- No deployment config (`vercel.json` or similar) is tracked in this repo.
  Git remote is `github.com/zaklam98-dev/portfolio`.
- Google Analytics is wired in (`@next/third-parties`, see `app/layout.tsx`),
  which implies the site is deployed somewhere — but the actual hosting
  platform and live URL aren't recorded in this repo. Check Vercel (or
  wherever it's hosted) directly for the current live URL/status.

## ✅ Completed

- **All pages built**: Home, About, Contact, and 7 case studies (Woolworths
  Internal Products, Woolworths • Bunch, RealSwipe, Echo Archive, Diamond
  Roofing, How the Body Remembers, HobbyLink).
- **Header/footer nav**: Home / Work (dropdown) / About / LinkedIn / CONTACT.
  The Work dropdown lists all 7 projects (sourced from `lib/projects.ts`,
  not hardcoded), click-triggered, opens downward in the header / upward in
  the footer. Mobile gets its own tap-to-expand accordion inside the
  hamburger menu.
- **Home page** (`app/page.tsx`): Hero, then a "Selected Work" section
  showing all 4 `selectedWork` cards in a staggered 2-column layout on
  desktop and a clean single-column list on mobile (see Architecture for
  how — this replaced an earlier "1 big featured card + 3-grid" layout).
  Then `ApproachSection` and `CreativitySection`.
- **Logo** (`components/ui/Logo.tsx`) — tightened `viewBox` so it renders
  visually larger without touching any container size. Favicon
  (`app/icon.svg`) uses the same mark.
- **Home/About hero entrance choreography** (the `.hero-anim-*` CSS system)
  — hand-tuned over many rounds of feedback; stable, not something to
  casually re-tune.
- **Contact/`ContactBanner` email**: click-to-copy (not `mailto:`), hover
  color-swap, "Copied!" tooltip + button pulse feedback, optically centered.
- **`CaseStudyNav`** (the floating pill nav on case studies): scroll-spy
  active state, auto-scrolls its own pill row into view, suppresses
  scroll-spy flicker during a click-triggered smooth scroll, fades out as
  the footer approaches so it can never overlap it.
- **Mobile hamburger menu**: floating overlay (doesn't shift page content
  when the Work accordion expands), closes on outside click.
- **Mobile responsiveness**: no known horizontal-overflow bugs; the About
  "photo stack" uses a viewport-relative `calc()` formula to stay
  ~90–95% of viewport width across 320–430px.
- **`/work` page** (`app/work/page.tsx`): lists all `selectedWork` (2-col
  `ProjectGrid`) + `otherExplorations` (3-col `ProjectGrid`, "Other
  Explorations" heading). Home no longer shows "Other Explorations" — it
  only lives here.
- **Nav "Work" item**: a `Link` (→ `/work`) + separate chevron button
  (toggles the dropdown) inside `WorkDropdown`. Mobile hamburger's Work row
  stays tap-to-expand only; its revealed list opens with a bold
  "View all work →" link.
- **Echo Archive case study** (`app/work/echo-archive/page.tsx`): fully
  rewritten this session to match an updated Figma reference — new
  "Companion Stone" framing (renamed from "Worry Stone"), an OzCHI 2026
  Student Design Competition award callout in the hero, six numbered
  phase sections (01–06, via `PhaseSectionHeader`), a 4-stage
  Discover/Define/Develop/Deliver process grid, an image+caption
  "Experience Walkthrough" step sequence, and a "Recognition" section
  (3-photo row + award copy). See Architecture below for the two small
  component extensions this needed (`CaseStudyHero`'s `badge` prop,
  `PhaseSectionHeader`'s `titleClassName` override).

## 🚧 In progress

Nothing. Everything from this session is committed (`git status` clean).

## ⏭️ Next steps / polish backlog / deferred features

Nothing is blocking. If picking up loose ends:

- Mobile hamburger menu closes on outside click but not on `Escape`
  (`WorkDropdown` supports both) — minor inconsistency, low priority.
- **How the Body Remembers** has a small amount of copy reconstructed from
  a source screenshot where the sticky nav-pill overlay obscured the
  original text. Flagged as "reasonably confident" at the time but never
  independently re-verified against the source Figma. (Echo Archive had
  the same caveat previously — resolved this session by a full rewrite
  read directly off a fresh, unobscured reference export.)
- **Deferred by design, not forgotten**: the Bunch case-study reference
  screenshot shows a "CONCEPT EXPLORATION" pill badge next to the "Part 02"
  eyebrow that was never implemented — adding it means giving
  `PhaseSectionHeader` a second optional badge prop alongside the eyebrow,
  which was out of scope for a text-only content pass. Revisit if the user
  wants it (note: `PhaseSectionHeader` already grew one new optional prop
  this session — `titleClassName` — for an unrelated reason; adding a
  second optional prop for this is the same low-risk pattern).
- **Content inconsistency to flag, not silently fix**: Echo Archive's
  "Four Insights Shaped Our Direction" section (research section, `02 -
  Research & Discovery`) says "five themes consistently emerged" directly
  above a 4-card grid. This is verbatim from the source Figma (likely a
  copy leftover from an earlier 5-card version) — preserved exactly per
  that task's "match the reference exactly" instruction rather than
  corrected. Worth a content pass if the user wants it tidied up.
- `README.md` is stale (Plus Jakarta Sans, logo-as-styled-text, placeholder
  LinkedIn URL, "/about and /contact not built yet"). Low priority since
  this file is what Claude reads, but worth a pass if a human contributor
  might read it.
- `PROGRESS.md` (repo root) is a stale leftover from early development,
  fully superseded by this file. Consider deleting it — flagged, not
  removed, since that's a judgment call for the user.

## 🐛 Known issues / technical debt

- No test suite configured in this repo.
- No CI/deployment config tracked here (see "Current production status").
- `npm run lint` / `npx next lint` currently fails in this dev environment
  with `Invalid project directory provided, no such directory: .../lint`
  — looks like a local CLI/environment quirk (something is passing `lint`
  as a path argument), not something introduced by recent code changes.
  `npx tsc --noEmit` is clean and is the fallback correctness check until
  this is root-caused.
- The How the Body Remembers copy-reconstruction spot and the stale
  README/PROGRESS.md files above.

## 📝 Conventions & decisions

### Architecture

- **`app/layout.tsx`** renders `SiteHeader`, `ConditionalContactBanner`, and
  `SiteFooter` on every route.
  `ConditionalContactBanner` (`components/layout/ConditionalContactBanner.tsx`)
  hides the global `ContactBanner` only on `/contact` — that page's own hero
  already *is* the banner's content, promoted to primary content. Extend its
  pathname check if another page ever needs the same opt-out.
- **`lib/projects.ts`** — `Project` type + `selectedWork`/`otherExplorations`
  arrays, the single source of truth for every project card sitewide. Also
  exports `allProjects` (`[...selectedWork, ...otherExplorations]`), used
  anywhere that lists every project (the Work dropdown, mobile accordion).
  - `selectedWork` order is `Bunch → Echo Archive → Woolworths Internal
    Products → RealSwipe`. Order is still a pure data change — every case
    study's "Next Projects" module derives from this array's order/filter,
    not a hardcoded name/slug. Home's new staggered grid additionally
    splits this array by index parity (even → column 1, odd → column 2),
    so reordering also reshuffles which two projects pair up as Home's
    left/right columns — check the Home layout after any reorder.
  - `Project` has **no `number` field** (removed this session — it was
    only ever rendered by Home's old single-featured-card treatment, and
    every case study's "Next Projects" mapping already stripped it before
    this). It also has **no `featuredImage`/`featuredImageWidth`/
    `featuredImageHeight`/`featuredImageAspectClass`/
    `featuredImageObjectPositionClass` fields** (removed for the same
    reason — that whole mechanism existed only to give Home's old single
    big featured card a wider banner crop, and that card no longer exists).
    If a future redesign brings back a single hero-style featured card,
    this is the mechanism to reintroduce, not a new one.
  - `Project.badge?: string` — new, generic, renders as a small bold teal
    line under the title on every `ProjectCard` wherever that project is
    listed (Home, `/work`, every case study's "Next Projects"). Currently
    only set on Echo Archive (`"★ OzCHI 2026 Student Design Contest
    Winner"`). Same pattern as `Project.comingSoon` — sitewide by design,
    not page-scoped.
- **`lib/constants.ts`** — `LINKEDIN_URL` and `EMAIL`, imported by
  `SiteHeader`, `SiteFooter`, and `EmailLink` instead of repeating literals.
- **`components/work/ProjectCard.tsx`** — shared card for every project
  listing sitewide. Fixed `aspect-[4/3] object-center` image crop and a
  `max-w-md`-capped description, always — the old `imageAspectClass`/
  `imageObjectPositionClass`/`wideDescription` override props were removed
  this session along with the featured-card mechanism they existed for.
  Tags always render `variant="outline"`. `Project.comingSoon` (HobbyLink)
  renders a pill over the image; `Project.badge` renders a line under the
  title (see `lib/projects.ts` above).
- **`components/work/ProjectGrid.tsx`** — shared grid for `/work` and
  every case study's "Next Projects" (one shared bordered sheet with
  internal divider lines between cells). **Home no longer uses this** —
  its new staggered 2-column layout needs each card independently
  bordered/rounded with a real gap between them, which `ProjectGrid`'s
  connected-sheet style can't produce, so Home hand-rolls its own grid
  (see below).
- **`app/page.tsx`**'s "Selected Work" grid: desktop renders a staggered
  2-column "masonry" where column 2 sits `md:mt-14` below column 1 (that
  offset was measured directly off the Figma reference, not eyeballed).
  True masonry needs two independent column flows — a single CSS Grid
  can't offset one column's rows below the other's since both columns
  share the same row boundaries — so desktop is two separate `flex-col`
  stacks (`selectedWork` split by index parity), each card independently
  wrapped in `rounded-xl2 border border-border bg-bg`. Mobile renders a
  **separate**, simpler `grid-cols-1` list (toggled via `hidden`/
  `md:hidden`) in `selectedWork`'s own order, so the mobile reading order
  is the natural sequence rather than grouped by column. Net effect: each
  of the 4 cards exists twice in the DOM, one per breakpoint — a deliberate
  tradeoff rather than pulling in a masonry library for 4 small cards.
- **`components/work/CaseStudyHero.tsx`** — `subtitle`/`intro`/`disclaimer`/
  `navItems`/`badge` are all optional and simply don't render when omitted.
  `badge` (new this session) renders as a pill above the meta table — used
  by Echo Archive for its OzCHI 2026 award callout. Check a new case
  study's actual Figma hero shape before assuming it matches Woolworths'
  (image → title/meta) layout; How the Body Remembers is hand-rolled
  instead because its hero order differs.
- **`components/work/PhaseSectionHeader.tsx`** — numbered-phase section
  header (`eyebrow` + `title` + optional `subtitle`). New this session:
  optional `titleClassName` to override the default `text-4xl md:text-5xl`
  title size per usage, defaulting to the original size so other case
  studies (Bunch, Woolworths, RealSwipe, How the Body Remembers) are
  unaffected — Echo Archive is the only current user of the override
  (`text-[1.8rem] md:text-[2.4rem]`, a deliberate 20% reduction).
- **`components/work/CaseStudyNav.tsx`** — the fixed dark pill nav:
  - Scroll-spy via `IntersectionObserver` (`rootMargin: "-20% 0px -70% 0px"`),
    not scroll-position math.
  - A click on a pill immediately sets that pill active and sets a ref flag
    that makes the observer ignore updates until the resulting smooth scroll
    settles (`scrollend` event, or a 1500ms safety timeout) — prevents every
    intermediate section from flashing active while scrolling past it.
  - Keeps the active pill in view by setting the pill row's own `scrollLeft`
    directly — never `scrollIntoView`, which would risk scrolling the page.
  - Fades out (`opacity`/`translate`) as the page footer approaches
    (`IntersectionObserver` on the `<footer>`, `rootMargin` triggers ~120px
    early) so it can never sit on top of the footer.
- **`components/work/BeforeAfterPair.tsx`** — labeled before/after image
  comparison (`side-by-side` default or `stacked`). Before using it, check
  whether either side's source screenshot bakes in extra padding/annotation
  around the actual UI — if so, set that side's `contentScale` to compensate
  (measure where real content ends via a PIL alpha-scan, don't guess).
- **`components/layout/`** — `SiteHeader`, `SiteFooter`, `ContactBanner`,
  `ConditionalContactBanner`, `WorkDropdown`.
  - `WorkDropdown` is **click-triggered, not hover** (a deliberate reversal —
    don't reintroduce hover-to-open). `direction="down"|"up"` for header vs.
    footer; closes on outside-click or `Escape`. Its "Work" label is a
    `Link` to `/work` with the chevron as a separate sibling `button` that
    toggles the dropdown — two independent tap targets, not one nested
    control. The dropdown panel's first item is a bold "View all work →"
    link to `/work`, above the individual project links.
  - `SiteHeader`'s mobile nav panel is `position: absolute` (floats over
    page content instead of pushing it down when the Work accordion
    expands) and closes on outside click via a `headerRef` + `mousedown`
    listener. It does **not** reuse `WorkDropdown` — it's a separate,
    hand-rolled accordion suited to a full-width mobile menu.
- **`components/ui/`** — `Tag`, `PillLink`, `Logo`, `Eyebrow`, `Reveal`,
  `EmailLink`.
  - `PillLink` only has `dark`/`teal` variants. An `outline` variant +
    `external` prop were added and reverted **twice** for CTAs that were
    later removed — don't re-add speculatively; a third genuine need is the
    signal to keep it permanently instead of cycling again.
  - `Logo.tsx`'s `viewBox` is deliberately cropped tight to the mark's real
    ink bounds. `fill`/`stroke` are both `currentColor` so it themes
    correctly wherever it's used.
  - `EmailLink.tsx` (click-to-copy button, hover color-swap, "Copied!"
    tooltip + button pulse) has two load-bearing structural rules — both
    documented in the file itself, don't undo them:
    1. The tooltip is a **sibling** of the button, never nested inside it —
       the button's own copy-pulse `transform` would otherwise become a new
       containing block and hijack the tooltip's position.
    2. The decorative squiggle (in both `ContactBanner` and `ContactHero`)
       is `position: absolute`, outside the wrapper's normal flow — so the
       wrapper's width (what gets centered, and what the tooltip's
       `left-1/2` centers against) is driven by the email text alone, not
       email+squiggle combined.
- Path alias `@/*` maps to the repo root (see `tsconfig.json`).

### Styling

- Design tokens in `tailwind.config.ts`: colors (`bg`/`ink`/`body`/`muted`/
  `border`/`teal`+`teal-light`/`coral`), `font-heading` (Urbanist) /
  `font-body` (Inter), `max-w-content` (1200px).
- `container-content` utility for page-width sections; `container-work` for
  case-study pages (`max-w-6xl`).
- **Border radius is a standing system rule, not per-Figma-frame**:
  `rounded-xl2` (20px) for bordered block containers, `rounded-2xl` for hero
  banners, `rounded-xl`/`rounded-lg` for card thumbnails — round a
  sharp-cornered Figma frame anyway to match.
- `tailwind.config.ts`'s `content` array must include `./lib/**/*.{ts,tsx}`
  alongside `app/**`/`components/**` — any Tailwind class literal living in
  `lib/projects.ts` (or similar data files) silently won't generate without
  it. This bit us once already; don't let a future data file reintroduce
  the same gap.
- `README.md`'s "Assumptions made" section is stale — trust this file
  instead (real heading font is Urbanist not Plus Jakarta Sans; logo is a
  real SVG asset, not styled text; LinkedIn URL is real, not a placeholder).
- **Gap-driven responsive shrink** (`components/about/AboutHero.tsx`'s
  process-icon row): when N fixed items must always stay in a single row
  and scale with viewport width, give the **gap** its own independent
  `clamp()` curve and compute each item's width as the exact remainder
  (`w-[calc((100%-4*gap)/5)]`) rather than sizing items by `vw` and letting
  `justify-between` dump leftover space into the gaps.
- **Section-to-section vertical rhythm**: on a page with multiple
  `<section>`s back to back, giving every section `py-16 md:py-20` on both
  top and bottom stacks a double-size gap at every section boundary (the
  previous section's bottom padding plus the next section's top padding).
  Keep the first section's `py-*` but drop the top half (`pb-16 md:pb-20`
  only) on every section after it, so each boundary collapses to a single
  gap that matches the spacing rhythm used *inside* a section (e.g. between
  stacked `PhaseSectionHeader`s). Caught and fixed on Echo Archive this
  session — check for the same double-gap pattern before adding new
  multi-section pages.

### Motion

- **`.hero-anim-*`** (`app/globals.css`) — one-time, CSS-only load-in
  choreography for above-the-fold hero content only (Home/About/Contact
  heroes). Not for scroll-triggered content — that's `Reveal`'s job.
  - `.hero-anim-rise` / `-letter` / `-group-settle` / `-draw` & `-draw-lg`
    (stroke-dasharray reveal — **the dasharray value must be measured per
    asset** via a bezier arc-length script, never guessed or reused across
    different squiggle assets) / `-mask` (the descender-safety buffer must
    live on the inner animated element, not the outer clip wrapper).
  - Per-element `animationDelay` values in `Hero.tsx`/`AboutHero.tsx` are
    hand-tuned from several rounds of feedback — don't "clean up" the
    specific millisecond numbers without a reason.
- **`.email-copied-pulse` / `.email-copied-tooltip`** (`app/globals.css`,
  right after `.hero-anim-*`) — `EmailLink`'s copy-confirmation animations,
  reusing `.hero-anim-*`'s spring easing. See the sibling-not-child rule
  under Architecture above.
- **`components/ui/Reveal.tsx`** — the standing scroll-into-view system,
  one shared `IntersectionObserver`, variants `heading`/`paragraph`/`image`/
  `card`/`button`/`default`. Wrap from the outside in — never replace a
  component's own root/transform. **Never wrap `CaseStudyNav` or its
  ancestors** (a `transform` breaks its `position: fixed`).
- Smooth scrolling is JS-driven per-click (`CaseStudyNav`'s pill `onClick` +
  `scrollIntoView`), not global CSS `scroll-behavior` (tried once — broke
  scroll position across route changes).

### Content/assets

- `public/images/home/` — project card images; `public/images/illustrations/`
  — hover-swap illustration art. Two pairs live there:
  `creativity-default/hover.png` (Home's hero illustration, despite the
  "creativity-" name) and `outside-default/hover.png` (`CreativitySection`'s
  "Outside of product design"). Don't assume a filename implies where an
  asset is used.
- `Project.imageWidth`/`imageHeight` must match the actual asset — passed
  directly to `next/image`.
- **A visible border on a screenshot/mockup asset may be baked into the
  PNG's pixels, not CSS.** Check every asset in a batch-exported set, not
  just the one that visibly shows it.
- **Overwriting a `/public` image file in place (same filename) can leave
  the dev server showing the old version even after a hard refresh.** Clear
  `.next/dev/cache/images` (safe, regenerable) before assuming the copy
  failed.
- **Responsive `object-cover` crops for a single source image** (e.g. a
  wide banner photo that needs a tighter mobile crop): prefer a responsive
  Tailwind `aspect-[…] md:aspect-[…]` + `object-[X%_Y%] md:object-center`
  pair over exporting a second cropped asset. To find the right
  `object-position`% for a "keep this subject fully in frame" crop: measure
  the subject's pixel bounding box in the source image, then for
  `object-fit: cover` cropping on one axis, the crop's start offset is
  `(sourceSize − visibleWindow) × (position% / 100)` — solve for `position%`
  so the window contains the subject with margin to spare, don't eyeball it.
- **A row of images that must share one height without distorting any of
  them** (different native aspect ratios, e.g. Echo Archive's Recognition
  photos): use a fixed-height grid of `relative` cells with `next/image
  fill` + `object-cover object-center` per cell — never force an aspect
  ratio by squeezing (`object-fill`)/stretching. `object-center` crops the
  widest outlier evenly from both sides.
- **Measuring a pixel offset directly from a reference image** (e.g. a
  staggered/masonry column offset): a PIL pixel-scan for a border-color
  transition along a vertical line gives an exact value to scale into the
  built page's container width, rather than eyeballing a Tailwind spacing
  class.

### Verifying copy against a reference screenshot

- For "match this reference screenshot exactly" copy passes, a single
  downscaled overview image is **not sufficient** to catch every change.
  Crop the reference into full-resolution vertical slices (PIL's
  `Image.crop`, saved and read one at a time) rather than relying on a
  scaled-down overview, even for sections that "look the same" at a glance.
  Validated twice now — first on Bunch/Woolworths (a first low-res pass
  missed ~10 real changes), then again on Echo Archive's full rewrite.
- These passes commonly include whole new/removed paragraphs, dropped
  bullet lists, merged/split paragraphs and renamed headings — not just
  word-level tweaks within an existing sentence. Check structure, not only
  wording, section by section.
- If the reference implies a genuinely new UI element (e.g. a pill badge
  next to an eyebrow, or an award callout) rather than a wording change,
  that's a **structural** change — it may need a small, additive,
  optional-prop component extension (see `CaseStudyHero.badge` and
  `PhaseSectionHeader.titleClassName` above for the low-risk pattern: new
  prop, defaults to prior behavior, zero impact on other pages).
- If the reference copy itself contains an internal inconsistency (e.g.
  text saying "five themes" above a 4-card grid), preserve it verbatim
  rather than silently correcting it, and flag it in the next-steps/polish
  list instead.

## Commands

```bash
npm install      # install deps
npm run dev       # start dev server at http://localhost:3000
npm run build     # production build
npm run start     # run production build
npm run lint       # next lint (eslint-config-next / core-web-vitals) — see Known issues, currently broken in this environment
npx tsc --noEmit   # type-check only; use this to verify changes while `lint` is broken
```

No test suite, no env vars/secrets — fully static content, no backend/API calls.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
