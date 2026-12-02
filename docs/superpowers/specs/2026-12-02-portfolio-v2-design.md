# Portfolio V2 Design Specification — Light Editorial Bento

**Date:** 2026-12-02  
**Project:** `NextPortfolio` (Md Jubair Hossain / MJH Shikder)  
**Reference Aesthetic:** [shahjalalshohag.com](https://shahjalalshohag.com/)  
**Chosen Direction:** Approach A — Light-Only Editorial Bento, no blog/writing section.

---

## 1. Intent & Why

Redesign the current dark-glassmorphism portfolio (V1) into a crisp, high-readability, light-only editorial Bento portfolio (V2) inspired by `shahjalalshohag.com`, tailored authentically to Md Jubair Hossain's actual background (React/Next.js/Node.js web engineering, cybersecurity training, and 3D creative production) rather than copying unrelated competitive programming or blog sections.

At the same time, V2 resolves concrete functional, visual, and code-hygiene defects observed in V1:
- **Layout collisions:** V1's fixed left `SocialLinks` bar overlaps hero headings, body copy, and section headers on `1440×900` desktop.
- **Above-the-fold framing & initial blank frame:** V1's 7-line hero `<h1>` pushes primary CTAs below the `900px` fold, and initial `opacity: 0` animation leaves text temporarily invisible on first paint.
- **Metric card overflow:** Featured Project Lighthouse metric labels (`LARGEST CONTENTFUL PAINT (LCP)`, `PERFORMANCE SCORE`) clip over narrow 5-column boxes.
- **Light-mode contrast & unstyled sub-pages:** `globals.css` uses fragile `html.light` utility overrides, while `src/app/projects/[id]/page.jsx` uses dark-only `text-white` / `text-gray-300` / `bg-gray-800` classes and references an undefined `project.features` field.
- **Missing mobile nav & hidden navbar on `/projects*`:** `Navbar.jsx` hides links below `md` with no mobile menu, and `NavbarWrapper.jsx` hides the navbar on `/projects` routes.
- **Broken contact API & missing asset:** `src/app/api/contact/route.js` reads `process.env.local` instead of `process.env`, `Hero.jsx` links to a non-existent `/resume.pdf`, `src/components/Experience.jsx` is orphaned, `gsap` is unused outside that orphaned component, and V1 project data had duplicated placeholder copy across `FeaturedProjects.jsx` and `src/data/projects.js`.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Editorial Bento Visual Language:** Soft off-white canvas (`#FAFBFB`), pure white `#FFFFFF` cards with crisp `1px` borders and subtle diffused elevation shadows, deep slate-navy headings (`#0F172A`), and muted slate metadata (`#64748B`).
- **Tailored Section Architecture:**
  `Navbar` → `Hero` → `Experience & Journey` → `Skills` → `Featured Projects` → `Education & Certifications` → `Contact & Link Grid` → `Footer` + floating bottom-right `Back to Top` button.
- **Responsive Navigation Everywhere:** Floating frosted-glass pill navbar across all routes (`/`, `/projects`, `/projects/[id]`) with a desktop `More` dropdown and a mobile hamburger dropdown menu.
- **Clean Project System Ready for New Projects:** Remove all 10 previous V1 project entries (both from `FeaturedProjects.jsx` and `src/data/projects.js`), unify them into a single clean data schema in `src/data/projects.js`, provide graceful empty-state UI on `/` and `/projects` until new projects are added, and ensure `/projects/[id]` renders all case-study fields without hardcoded `"Lead Developer"` / `"2 Weeks"` placeholders.
- **Drop-In Resume Placeholder & Working Contact API:** Keep `public/.gitkeep` (and `public/resume/.gitkeep` or `/resume.pdf` convention) ready for the user's `resume.pdf` drop-in, and fix `/api/contact` (`process.env`).

### Non-Goals
- No dark mode or theme toggle (strictly light-only per user decision).
- No `/blog` or Writing archive section (explicitly excluded per user decision).
- No fabricated sections (no competitive programming stats, IMO/ICPC badges, or talks/press).
- No external CMS or database; all portfolio content lives in structured local modules under `src/data/`.

### Anti-Goals
- No fixed side rails overlapping page content.
- No neon blurs, dark radial glows, SVG noise overlays, or heavy scroll-hijacking libraries (`lenis`, `gsap`).
- No `opacity: 0` initial-load traps on hero content.
- No multi-column micro-boxes that clip labels on desktop or mobile.
- No hardcoded timelines, fake impact claims, or duplicated placeholder text on project pages.

---

## 3. Design System & Typography

- **Color Tokens & Background (`src/app/globals.css`):**
  - `--bg-canvas`: `#FAFBFB` with a subtle editorial dot-grid background (`background-image: radial-gradient(rgba(15, 23, 42, 0.085) 1px, transparent 1px); background-size: 24px 24px;`) while `#FFFFFF` Bento cards remain solid and crisp on top.
  - `--bg-surface`: `#FFFFFF`
  - `--bg-subtle`: `#F3F5F8`
  - `--text-primary`: `#0F172A`
  - `--text-secondary`: `#475569`
  - `--text-muted`: `#64748B`
  - `--border-hairline`: `rgba(15, 23, 42, 0.08)` (`#E5E7EB` fallback)
  - `--border-hover`: `rgba(15, 23, 42, 0.18)`
  - `--accent-link`: `#2563EB` (subtle editorial blue for inline/card external links and active states)
  - `--status-bg`: `#ECFDF5`, `--status-text`: `#047857`, `--status-border`: `#A7F3D0` (for availability & verified badges)
- **Typography:**
  - Retain `Geist` (`--font-geist-sans`) and `Geist_Mono` (`--font-geist-mono`) via `next/font/google`.
  - **Navbar Brand:** Clean editorial wordmark (`MJH Shikder`) paired with `logo-light.png` mark.
  - **Hero `<h1>`:** `clamp(2.25rem, 4.2vw, 3.35rem)`, `font-bold`, `tracking-[-0.03em]`, `leading-[1.1]`, keeping the greeting concise so the entire Hero (headline, bio, social buttons, CTAs, and portrait) fits comfortably above the `900px` desktop fold.
  - **Section Headings (`<h2>`):** `1.875rem`–`2.25rem`, `font-bold`, `#0F172A`, left-aligned with a concise single-line `#64748B` subtitle underneath (matching `shahjalalshohag.com` section rhythm).
  - **Micro-eyebrows:** `11px`, `font-semibold`, `uppercase`, `tracking-[0.12em]`, `#64748B`.
- **Motion & Cleanup:**
  - Remove `@studio-freight/lenis` and `gsap` usage/dependencies (use native CSS `scroll-behavior: smooth` + lightweight `framer-motion` `whileInView` reveals only for below-the-fold sections, with `Hero` rendered visibly at `opacity: 1` immediately).
  - Remove `ThemeProvider`, `ThemeToggleButton`, `SocialLinks`, `NavbarWrapper` route hiding, and unused `Experience.jsx`.

---

## 4. Navigation & Page Shell

- **Container Width:** Centered `max-w-[1200px]` (`px-5 sm:px-8`), giving generous outer whitespace without any fixed sidebars.
- **Floating Pill Navbar (`src/components/Navbar.jsx`):**
  - Fixed top centered pill (`rounded-full`, `bg-white/85 backdrop-blur-md`, `border border-slate-200/80`, `shadow-[0_8px_30px_rgba(15,23,42,0.06)]`).
  - Left: Brand wordmark linking to `/` (scrolls to top on `/`, navigates home from `/projects*`).
  - Desktop Right (`md+`): Icon + text links for primary sections (`Experience`, `Skills`, `Projects`, `Education`, `Contact`) plus a `More` dropdown button containing secondary links (`All Projects (/projects)`, `GitHub`, `LinkedIn`, `Calendly`). At `md–lg` widths, secondary links collapse cleanly into `More`.
  - Mobile (`< md`): Hamburger / Close (`Menu` / `X`) toggle opening a floating rounded `#FFFFFF` card directly beneath the pill listing all navigation & external links with icons.
- **Back to Top Button:** Fixed bottom-right square rounded white card button (`↑`) that fades in after `scrollY > 400`.

---

## 5. Home Page Sections (`/`)

1. **Hero (`#home`)**
   - Asymmetric 12-column split (`lg:col-span-7` text left, `lg:col-span-5` portrait right; portrait stacks cleanly on mobile).
   - **Left:**
     - Subtle green availability pill (`Available for freelance & full-time roles`).
     - `<h1>`: `Hi, I'm Md Jubair Hossain`.
     - Scannable 2-block bio separated by a subtle hairline rule, using **bold inline highlights** (`React`, `Next.js`, `Node.js`, `PostgreSQL`, `20+ production apps`, `up to 40% performance gains`, `350+ 3D & creative deliveries`, `Cybersecurity & Web Pentesting`).
     - Row of crisp rounded-square `#FFFFFF` social icon buttons (`GitHub`, `LinkedIn`, `Email`, `X`, `Facebook`, `Fiverr`) + primary CTA links (`View Projects →`, `Contact Me`, plus a server-checked `Download Resume` button when `public/resume.pdf` exists so there is never a broken 404 link while `public/.gitkeep` sits as placeholder).
   - **Right:** Circular portrait (`public/photo.png`) inside a soft `#FFFFFF` bordered frame with subtle shadow — no floating text overlay covering the portrait.

2. **Experience & Journey (`#experience`)**
   - Left-aligned heading (`Experience & Journey`) + 1-line subtitle (`From 3D creative production and cybersecurity fundamentals to full-stack web engineering.`).
   - Full-width stacked split `#FFFFFF` cards (matching `shahjalalshohag.com`'s Work Experience layout: ~30% left column with icon badge, title/org, timeframe, and status/location; ~70% right column with role subtitle + bulleted impact points featuring bold metrics/tech):
     1. **Web App Developer** (`2025 – Present` · Full-Stack & Frontend Engineering) — Building production web apps with React, Next.js, Node.js, PostgreSQL, and AI-assisted workflows; 20+ apps delivered; up to 40% performance optimizations.
     2. **Cybersecurity & Web Penetration Testing** (`2024 – 2025` · Security Foundations & Practice) — Hands-on study of ethical hacking, OWASP web vulnerabilities, and defensive networking.
     3. **3D & Creative Specialist** (`2020 – 2023` · Fiverr Level 2 Seller) — Delivered 350+ global 3D logo & product animation projects with a 4.9-star rating.
   - Compact 3-stat delivery summary row (`20+ Production Apps`, `Up to 40% Speedups`, `350+ Client Deliveries · 4.9★`).

3. **Skills (`#skills`)**
   - Left-aligned heading (`Skills`) + 1-line subtitle.
   - 2×2 Bento grid of `#FFFFFF` cards, each containing wrapping `#F3F5F8` rounded-lg skill pills with subtle icons/dots:
     - **Frontend:** `React`, `Next.js`, `TypeScript`, `JavaScript`, `Tailwind CSS`, `Framer Motion`
     - **Backend & Data:** `Node.js`, `Express`, `PostgreSQL`, `Prisma`, `REST APIs`, `Firebase`
     - **Performance & Security:** `Core Web Vitals`, `Code Splitting`, `Caching & Profiling`, `Web Penetration Testing`, `Ethical Hacking`
     - **Tools & Creative:** `Git & GitHub`, `Figma`, `Vercel`, `3D Animation`, `AI-Assisted Dev`

4. **Featured Projects (`#projects`)**
   - Left-aligned heading (`Featured Projects`) + 1-line subtitle + top/bottom right-aligned `All Projects ↗` pill link to `/projects`.
   - Driven exclusively by `src/data/projects.js` (filtering `featured: true`, or falling back to the first 3 projects).
   - **Initial State (0 projects):** Because all 10 V1 projects are removed so the author can add new projects, renders a clean editorial `#FFFFFF` placeholder Bento card (`New projects coming soon` + direct link to `github.com/mjh-shikder`) so the section maintains visual polish without fake entries.
   - **Populated Card Anatomy (once projects are added):**
     - Clean 16:10 framed screenshot (`next/image`) at top of card
     - Uppercase micro-eyebrow (`project.eyebrow`)
     - Project title + concise summary with interactive `Read more` / `Show less` toggle for `problem` / `solution` / `impact` (rendered conditionally when present)
     - Middle-dot tech stack string (`React · Next.js · Tailwind`)
     - Clean single-line metric strip (only rendered if `project.metrics` is provided — no narrow 5-box overflow)
     - Hairline divider + footer links (`Live Demo ↗`, `Code ↗`, `Case Study →`).

5. **Education & Certifications (`#education`)**
   - Left-aligned heading (`Education & Certifications`) + 1-line subtitle.
   - **Academic Foundation:** Single unified `#FFFFFF` card containing stacked rows separated by `1px` hairline dividers (`BSS, Social Work — National University Bangladesh`, `HSC, Humanities — Govt Shaheed Suhrawardy College`, `SSC, Commerce — Jurain Govt High School`) with degree badge (`BSS`, `HSC`, `SSC`), year, board/college details, and an accessible `Key coursework` accordion toggle.
   - **Certifications & Continuous Learning:** 2-column Bento grid of 4 `#FFFFFF` cards (`Next Level Web Development`, `Complete Web Development`, `Web Penetration Testing Course`, `Ethical Hacking Course`) with issuer, year, focus summary, and green `Verified` / `Ongoing` badge, plus a clean `Currently Exploring` pill bar.

6. **Contact & Footer (`#contact`)**
   - 12-column Bento split:
     - **Left (`5 cols`):** `Contact Me` heading, short availability/response-time note, large underlined direct email link (`mjh.dev.bd@gmail.com ↗`), Calendly booking link (`Book a strategy call ↗`), and a clean 2-column × 3-row underlined profile link grid (`GitHub`, `LinkedIn`, `X / Twitter`, `Facebook`, `Instagram`, `Fiverr`).
     - **Right (`7 cols`):** Clean `#FFFFFF` bordered card containing the validated contact form (`Name`, `Email`, `Project Type`, `Message`, honeypot field) submitting to `POST /api/contact`.
   - **Minimal Footer:** Subtle `1px` top border with `© 2026 Md Jubair Hossain (MJH Shikder)` and quick section/project links.

---

## 6. Sub-Pages, Data Schema & Backend Fixes

- **Unified Project Schema (`src/data/projects.js`):**
  - Export an empty `projects = []` array (all 10 V1 projects removed as requested) accompanied by a clear JSDoc template showing every supported field:
    `id`, `title`, `eyebrow`, `featured`, `tech`, `shortDesc`, `description`, `image`, `liveLink`, `githubLink`, `features` (string array), `problem`, `solution`, `impact`, `challenges`, `futurePlans`, `role`, `timeline`, `metrics` (`[{ label, value }]`).
- **`/projects` (`src/app/projects/page.jsx`):**
  - Restyled in `#FAFBFB` + `#FFFFFF` editorial Bento theme.
  - Dynamic tag filters derived from `projects` (`All` + unique tags), 2- or 3-column Bento grid, pagination (`PER_PAGE = 6`), and a clean empty state when `projects.length === 0`.
- **`/projects/[id]` (`src/app/projects/[id]/page.jsx`):**
  - Restyled in the light editorial palette (no `text-white`, `text-gray-300`, `bg-gray-800`, or `glass-panel`).
  - `generateStaticParams()` safely returns `projects.map((p) => ({ id: p.id }))` (handles empty array cleanly, and unknown IDs call `notFound()`).
  - Conditionally renders `features` (bulleted list), `challenges`, `futurePlans`, `role`, `timeline`, and `metrics` strictly from `project` fields — zero hardcoded `"Lead Developer"` or `"2 Weeks"` fallbacks.
- **`/not-found` (`src/app/not-found.jsx`):**
  - Restyled in the `#FAFBFB` / `#FFFFFF` editorial theme.
- **API Route (`src/app/api/contact/route.js`):**
  - Fix line 91 from `process.env.local` to `process.env` so Gmail/SMTP environment variables load properly.
- **Resume Placeholder (`public/.gitkeep`):**
  - Add `public/.gitkeep` (note: `public/resume.pdf` is the expected drop-in path matching V1's `/resume.pdf` route). The Hero/Navbar checks for `public/resume.pdf` on the server so the button appears automatically as soon as `resume.pdf` is placed in `public/`, without showing a broken 404 link beforehand.

---

## 7. Implementation Calls Made

- **Single source of truth for projects:** Merged `FeaturedProjects.jsx`'s separate `caseStudies` array and `src/data/projects.js` into one unified `projects` export in `src/data/projects.js`.
- **Server-checked `/resume.pdf` button:** Added `public/.gitkeep` as requested while gating the `Download Resume` button on `fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"))` in the Server Component (`src/app/page.jsx`) so visitors never hit a 404 before `resume.pdf` is added, and zero code changes are needed once you drop `public/resume.pdf` in.
- **Typo & copy cleanup:** Fixed V1 typos in About/Education (`"Learing"` → `"Learning"`, `"Focued"` → `"Focused"`, `"parallelly"` → `"in parallel"`).
- **Retained user's existing assets & contact backend:** Kept `public/photo.png`, `public/logo-light.png`, and `src/app/api/contact/route.js` validation/rate-limiting logic intact.
