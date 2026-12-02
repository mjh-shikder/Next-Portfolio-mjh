# Portfolio V2 (Light Editorial Bento) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `NextPortfolio` into a light-only editorial Bento portfolio modeled on `shahjalalshohag.com`, tailored to Md Jubair Hossain's background (no blog section), with a unified empty-ready project schema, a `public/.gitkeep` placeholder for `resume.pdf`, and fixes for all V1 layout and API bugs.

**Architecture:** Next.js 16 App Router with Server Components for `/` (`src/app/page.jsx`) and `/projects/[id]`, lightweight Client Components for interactive UI (`Navbar`, `FeaturedProjects` read-more toggles, `EducationSection` coursework accordions, `ContactSection` form, `ProjectsPage` filtering/pagination, `BackToTop`), centralized data modules (`src/data/profile.js`, `src/data/projects.js`), and Tailwind CSS v4 tokens in `src/app/globals.css`.

**Tech Stack:** Next.js `16.1.6`, React `19.2.3`, Tailwind CSS v4, `framer-motion` `^12.34.3`, `lucide-react` `^0.575.0`, `nodemailer` `^8.0.1`, Node `node:test` (`v24.18.0`).

**Spec:** [docs/superpowers/specs/2026-12-02-portfolio-v2-design.md](docs/superpowers/specs/2026-12-02-portfolio-v2-design.md)

## Global Constraints

- Light-only theme: canvas `#FAFBFB`, card surface `#FFFFFF`, subtle chip surface `#F3F5F8`, primary text `#0F172A`, secondary text `#475569`, muted/eyebrow text `#64748B`, hairline border `rgba(15, 23, 42, 0.08)`, editorial link accent `#2563EB`, status `#ECFDF5` / `#047857`.
- No dark mode, no theme toggle, no `/blog` or Writing section, no fixed left social rail, no neon glows or SVG noise overlays.
- Remove `gsap` and `@studio-freight/lenis` dependencies; keep Hero immediately visible at `opacity: 1` on initial load.
- Clear all 10 V1 project entries from `src/data/projects.js` and `FeaturedProjects.jsx` (`projects = []`) with graceful empty states and conditional case-study rendering (no hardcoded `"Lead Developer"` or `"2 Weeks"`).
- Add `public/.gitkeep` as placeholder and gate Hero's `Download Resume` CTA on `fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"))`.
- Fix `src/app/api/contact/route.js` to read `process.env` instead of `process.env.local`.

## Review Focus

- Empty `projects = []` array must render clean editorial empty states on `/` and `/projects`, return `[]` from `generateStaticParams()`, and trigger `notFound()` on `/projects/1` without runtime errors.
- Missing `public/resume.pdf` (when only `public/.gitkeep` exists) must omit the Resume download button cleanly while automatically showing it once `public/resume.pdf` is added.
- `POST /api/contact` must read `process.env` (never `process.env.local`), silently succeed on honeypot submissions, reject invalid/short payloads with `400`, and enforce IP rate limiting with `429`.
- Navbar links from `/projects` or `/projects/[id]` must route back to `/#section` cleanly, and both the desktop `More` dropdown and mobile menu drawer must close on link selection or `Escape`.
- User-added project entries omitting optional fields (`features`, `metrics`, `role`, `timeline`, `githubLink`, `liveLink`, `image`) must render without `"undefined"`, broken images, or empty headings.

---

### Task 1: Dependencies, Light Tokens, Layout Shell, & Cleanup

**Files:**
- Modify: `package.json`
- Delete: `tailwind.config.js`, `src/components/theme/ThemeProvider.jsx`, `src/components/theme/ThemeToggleButton.jsx`, `src/components/SmoothScroll.jsx`, `src/components/NavbarWrapper.jsx`, `src/components/SocialLinks.jsx`, `src/components/Experience.jsx`, `src/components/About.jsx`
- Create: `public/.gitkeep`
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.jsx`

**Interfaces:**
- Produces: Light editorial CSS custom properties in `src/app/globals.css` and root shell in `src/app/layout.jsx` wrapping `{children}` with `<Navbar />`, `<Footer />`, and `<BackToTop />`.

- [ ] **Step 1: Remove unused motion/scroll packages & obsolete V1 files**
  Run `npm uninstall gsap @studio-freight/lenis` and remove `tailwind.config.js`, `src/components/theme/*`, `src/components/SmoothScroll.jsx`, `src/components/NavbarWrapper.jsx`, `src/components/SocialLinks.jsx`, `src/components/Experience.jsx`, and `src/components/About.jsx`.
- [ ] **Step 2: Create `public/.gitkeep`**
  Write an empty placeholder file at `public/.gitkeep` so `public/` stays ready for drop-in `public/resume.pdf`.
- [ ] **Step 3: Rewrite `src/app/globals.css` with light-only editorial Bento tokens & dot-grid background**
  Define `--bg-canvas: #FAFBFB`, `--bg-surface: #FFFFFF`, `--bg-subtle: #F3F5F8`, `--text-primary: #0F172A`, `--text-secondary: #475569`, `--text-muted: #64748B`, `--border-hairline: rgba(15, 23, 42, 0.08)`, `--border-hover: rgba(15, 23, 42, 0.18)`, `--accent-link: #2563EB`, `scroll-behavior: smooth`, a subtle body dot-grid background (`background-image: radial-gradient(rgba(15, 23, 42, 0.085) 1px, transparent 1px); background-size: 24px 24px;`), and `.bento-card` utility class; remove all `html.dark` / `html.light` overrides and glow/glass classes.
- [ ] **Step 4: Update `src/app/layout.jsx`**
  Remove `ThemeProvider`, `themeScript`, `SmoothScroll`, and `NavbarWrapper`; set `<html lang="en">` and `<body className="... bg-[#FAFBFB] text-[#0F172A] antialiased min-h-screen flex flex-col">`, rendering `<Navbar />`, `<main className="flex-1">{children}</main>`, `<Footer />`, and `<BackToTop />`.
- [ ] **Step 5: Verify no broken imports remain once Task 2 & Task 3 components exist** (deferred to Task 3 build check) and commit cleanup.

---

### Task 2: Data Layer (`profile.js`, `projects.js`) & Contact API Fix

**Files:**
- Create: `src/data/profile.js`
- Modify: `src/data/projects.js`
- Modify: `src/app/api/contact/route.js`
- Test: `tests/projects.test.mjs`, `tests/contact-route.test.mjs`

**Interfaces:**
- Produces in `src/data/projects.js`:
  - `export const projects = []` (with JSDoc template)
  - `export function getFeaturedProjects(limit = 3)`
  - `export function getAllProjectTags()`
  - `export function getProjectById(id)`
- Produces in `src/data/profile.js`:
  - `profile`, `socialLinks`, `experienceItems`, `deliveryStats`, `skillGroups`, `educationItems`, `certificationItems`, `currentlyExploring`, `projectTypes`, `contactChannels`
- Produces in `src/app/api/contact/route.js`:
  - `export async function POST(request)` reading `process.env` (fixing `process.env.local`).

- [ ] **Step 1: Write failing tests in `tests/projects.test.mjs` and `tests/contact-route.test.mjs`**
  Test `getFeaturedProjects()`, `getAllProjectTags()`, `getProjectById("1")` on empty `projects = []`, plus helper logic with sample project objects missing optional fields (`features`, `metrics`, `tech`). Test `POST` in `src/app/api/contact/route.js` for honeypot `{ website: "spam" }` returning `200 { success: true }`, missing/short fields returning `400`, and reading `process.env` (not throwing `TypeError` on `undefined` `process.env.local`).
- [ ] **Step 2: Run `node --test tests/projects.test.mjs tests/contact-route.test.mjs`**
  Expected: FAIL (helpers don't exist yet; `contact/route.js` throws on `process.env.local`).
- [ ] **Step 3: Create `src/data/profile.js`**
  Move and clean up all personal profile, social, experience/journey (fixing `"Learing"`, `"Focued"`, `"parallelly"`), skills (4 categories), education, certifications, and contact data into `src/data/profile.js`.
- [ ] **Step 4: Rewrite `src/data/projects.js`**
  Clear all 10 V1 projects (`export const projects = []`), document the clean schema in JSDoc, and implement `getFeaturedProjects(limit = 3)`, `getAllProjectTags()`, and `getProjectById(id)` safely handling empty arrays and missing optional fields.
- [ ] **Step 5: Fix `src/app/api/contact/route.js`**
  Replace `process.env.local` on line 91 with `process.env`.
- [ ] **Step 6: Run `node --test tests/projects.test.mjs tests/contact-route.test.mjs`**
  Expected: PASS across all assertions.
- [ ] **Step 7: Commit**
  `git add src/data/ src/app/api/contact/route.js tests/ && git commit -m "feat: add clean profile/project data modules and fix contact env"`

---

### Task 3: Global Chrome (`Navbar`, `Footer`, `BackToTop`) & `Hero`

**Files:**
- Modify: `src/components/Navbar.jsx`
- Create: `src/components/BackToTop.jsx`
- Modify: `src/components/Footer.jsx`
- Modify: `src/components/Hero.jsx`

**Interfaces:**
- Consumes: `profile`, `socialLinks` from `src/data/profile.js`
- Produces:
  - `Navbar()` (floating centered pill across all routes, `More` dropdown, mobile hamburger drawer, `Escape` key handler)
  - `BackToTop()` (floating bottom-right `↑` button visible when `scrollY > 400`)
  - `Footer()` (minimal copyright + quick links)
  - `Hero({ hasResume = false })` (immediate `opacity: 1`, asymmetric 12-col split, circular `public/photo.png`, square social buttons, conditional Resume CTA).

- [ ] **Step 1: Implement `src/components/Navbar.jsx`**
  Centered floating pill (`bg-white/85 backdrop-blur-md border border-slate-200/80 shadow-[0_8px_30px_rgba(15,23,42,0.06)]`), `MJH Shikder` wordmark + `logo-light.png` on left, icon+label links (`Experience`, `Skills`, `Projects`, `Education`, `Contact`) + `More` dropdown (`All Projects` `/projects`, `GitHub`, `LinkedIn`, `Calendly`), and mobile toggle menu (`< md`). Use `usePathname()` so section links scroll smoothly on `/` and navigate to `/#section` from `/projects*`.
- [ ] **Step 2: Create `src/components/BackToTop.jsx` and update `src/components/Footer.jsx`**
  Implement `BackToTop` button (`fixed bottom-6 right-6`) and minimal light editorial `Footer`.
- [ ] **Step 3: Rewrite `src/components/Hero.jsx`**
  Accept `{ hasResume = false }`, render immediately visible (`opacity: 1`) 12-col split: left availability badge, concise `<h1>Hi, I'm Md Jubair Hossain</h1>`, 2-block bio with **bold** inline highlights, square social icon buttons, CTAs (`View Projects →`, `Contact Me`, and conditional `Download Resume` when `hasResume` is true), and right circular `public/photo.png` with soft white frame/shadow.
- [ ] **Step 4: Commit**
  `git add src/components/Navbar.jsx src/components/BackToTop.jsx src/components/Footer.jsx src/components/Hero.jsx && git commit -m "feat: build light editorial navbar, footer, back-to-top, and hero"`

---

### Task 4: Home Page Sections (`ExperienceJourney`, `Skills`, `FeaturedProjects`, `EducationSection`, `ContactSection`, `page.jsx`)

**Files:**
- Create: `src/components/ExperienceJourney.jsx`
- Modify: `src/components/Skills.jsx`
- Modify: `src/components/FeaturedProjects.jsx`
- Modify: `src/components/EducationSection.jsx`
- Modify: `src/components/ContactSection.jsx`
- Modify: `src/app/page.jsx`

**Interfaces:**
- Consumes: `src/data/profile.js`, `getFeaturedProjects` from `src/data/projects.js`, `Hero` (`hasResume` prop)
- Produces: Complete `/` page in `src/app/page.jsx` checking `fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"))`.

- [ ] **Step 1: Create `src/components/ExperienceJourney.jsx`**
  Left-aligned heading + 1-line subtitle, stacked split `#FFFFFF` Bento cards (30% left role/timeframe/badge, 70% right role subtitle + bulleted impact with **bold** metrics) plus 3-stat delivery summary row.
- [ ] **Step 2: Update `src/components/Skills.jsx`**
  2×2 Bento grid of `#FFFFFF` cards containing `#F3F5F8` icon+label skill pills.
- [ ] **Step 3: Update `src/components/FeaturedProjects.jsx`**
  Render `getFeaturedProjects(3)`: when empty, display a clean `#FFFFFF` editorial placeholder card (`New projects coming soon` + GitHub link); when populated, render 3-column Bento cards with 16:10 thumbnail, micro-eyebrow, `Read more` / `Show less` toggle for `problem`/`solution`/`impact`, dot-separated `tech` + single-line `metrics`, and footer links (`Live Demo ↗`, `Code ↗`, `Case Study →`).
- [ ] **Step 4: Update `src/components/EducationSection.jsx`**
  Unified `#FFFFFF` Academic Foundation card with `1px` hairline dividers and `Key coursework` accordion + 2-column Certifications Bento grid + `Currently Exploring` pill bar.
- [ ] **Step 5: Update `src/components/ContactSection.jsx`**
  12-col Bento split: left direct email (`mjh.dev.bd@gmail.com ↗`), Calendly link, and 2×3 underlined social link grid; right light-mode validated form (`Name`, `Email`, `Project Type`, `Message`, honeypot) posting to `/api/contact`.
- [ ] **Step 6: Update `src/app/page.jsx`**
  Check `fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"))` on the server and render `Hero`, `ExperienceJourney`, `Skills`, `FeaturedProjects`, `EducationSection`, `ContactSection`.
- [ ] **Step 7: Commit**
  `git add src/components/ src/app/page.jsx && git commit -m "feat: rebuild home page sections in light editorial bento style"`

---

### Task 5: Sub-Pages (`/projects`, `/projects/[id]`, `/not-found`) & End-to-End Verification

**Files:**
- Modify: `src/app/projects/layout.jsx`
- Modify: `src/app/projects/page.jsx`
- Modify: `src/app/projects/[id]/page.jsx`
- Modify: `src/app/not-found.jsx`

**Interfaces:**
- Consumes: `projects`, `getAllProjectTags`, `getProjectById` from `src/data/projects.js`.

- [ ] **Step 1: Restyle `src/app/projects/page.jsx` & `layout.jsx`**
  Apply `#FAFBFB` / `#FFFFFF` editorial Bento styling, dynamic tag filters from `getAllProjectTags()`, `PER_PAGE = 6` pagination, and a clean empty state when `projects.length === 0`.
- [ ] **Step 2: Rewrite `src/app/projects/[id]/page.jsx`**
  Apply light editorial tokens, use `getProjectById(id)` + `notFound()`, and conditionally render `image`, `features`, `problem`/`solution`/`impact`, `challenges`, `futurePlans`, `role`, `timeline`, and `metrics` strictly from `project` without hardcoded fallbacks.
- [ ] **Step 3: Restyle `src/app/not-found.jsx`**
  Apply light editorial `#FAFBFB` / `#FFFFFF` styling.
- [ ] **Step 4: Run automated checks**
  Run `node --test tests/projects.test.mjs tests/contact-route.test.mjs`, `npm run lint`, and `npm run build`.
  Expected: All unit tests pass, `eslint` exits `0`, and `next build` exits `0` generating `/`, `/projects`, `/_not-found`, and `/api/contact`.
- [ ] **Step 5: Visual browser verification**
  Start/check dev or production server and inspect `/`, `/projects`, and `/projects/nonexistent` on desktop (`1440×900`) and mobile (`375×812`) to confirm zero overlaps, clean contrast, and working mobile menu + `More` dropdown.
- [ ] **Step 6: Commit**
  `git add src/app/projects/ src/app/not-found.jsx && git commit -m "feat: restyle projects archive, case study, and 404 in V2 editorial theme"`
