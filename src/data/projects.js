/**
 * Unified project catalog for both Featured Projects (/) and the /projects archive.
 *
 * Add your new projects directly to the `projects` array using this shape:
 * {
 *   id: "1",
 *   title: "Project Name",
 *   eyebrow: "WEB", // Category label shown above the title (e.g. "WEB", "FULL-STACK", "MOBILE")
 *   status: "Completed", // Optional status pill (e.g. "In progress", "Completed")
 *   featured: true, // Set true on up to 3 projects shown on the home page
 *   tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
 *   shortDesc: "Concise 2-3 line summary shown on the showcase row.",
 *   description: "Full project overview for the /projects/[id] case study page.",
 *   image: "/images/example.png", // Primary cover image
 *   images: ["/images/example-1.png", "/images/example-2.png"], // Optional multi-slide carousel
 *   liveLink: "https://example.com",
 *   githubLink: "https://github.com/mjh-shikder/example",
 *   privateRepo: false, // Optional: opens a Private Repository modal when true and githubLink is omitted
 *   privateRepoNote: "Optional explanation shown inside the Private Repository modal.",
 *   problem: "Optional problem statement for the case study.",
 *   solution: "Optional solution summary for the case study.",
 *   impact: "Optional verified outcome or status.",
 *   features: ["Feature 1", "Feature 2"],
 *   challenges: "Optional technical challenges faced.",
 *   futurePlans: "Optional roadmap items.",
 *   role: "Optional role label (e.g. Full-Stack Developer)",
 *   timeline: "Optional timeline (e.g. 3 Weeks)",
 *   metrics: [{ label: "LCP", value: "1.1s" }],
 *   frontend: {
 *     repoUrl: "https://github.com/...",
 *     liveUrl: "https://...",
 *     summary: "Frontend architecture summary",
 *     tech: ["Next.js", "TypeScript"],
 *     highlights: ["Key frontend implementation point"],
 *   },
 *   backend: {
 *     repoUrl: "https://github.com/...",
 *     liveUrl: "https://...",
 *     erdUrl: "https://...",
 *     summary: "Backend architecture summary",
 *     tech: ["Express", "PostgreSQL", "Prisma"],
 *     highlights: ["Key backend implementation point"],
 *   },
 * }
 */

export const projects = [
  {
    id: "unimanage",
    title: "UniManage — University Management Platform",
    eyebrow: "FULL-STACK",
    status: "Live",
    featured: true,
    image: "/images/unimanage-1.png",
    images: [
      "/images/unimanage-1.png",
      "/images/unimanage-2.png",
      "/images/unimanage-3.png",
      "/images/unimanage-4.png",
      "/images/unimanage-5.png",
      "/images/unimanage-6.png",
      "/images/unimanage-7.png",
      "/images/unimanage-8.png",
      "/images/unimanage-9.png",
    ],
    shortDesc:
      "Full-stack academic operations platform with 4 role-based portals, transactional course enrollment, SGPA/CGPA computation, and Stripe tuition payments.",
    description:
      "Full-stack academic operations and learning management platform supporting four role-based portals (Public, Admin, Instructor, Student), transactional course enrollment, GPA calculation, and Stripe tuition payments.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Express 5",
      "PostgreSQL",
      "Prisma ORM",
      "Stripe",
    ],
    tags: ["Full-Stack", "Next.js", "PostgreSQL", "Prisma", "Stripe"],
    liveLink: "https://a07-level-2-university-management-f.vercel.app",
    githubLink: "",
    role: "Full-Stack Developer",
    problem:
      "Managing university admissions, prerequisite validation, capacity-locked course registration, grading, and tuition payments requires strict transactional consistency across separate client portals and REST services.",
    solution:
      "Separated the system into a Next.js App Router frontend proxying authenticated requests through /api/backend/* to an Express 5 + Prisma PostgreSQL API structured with Feature-Based Modular Route-Controller-Service boundaries.",
    features: [
      "38 frontend routes spanning Public & Auth (7), Admin (12), Instructor (9), and Student & Stripe Payment (10) portals.",
      "Concurrency-safe seat enrollment using PostgreSQL SELECT ... FOR UPDATE row-level locking and BFS prerequisite cycle detection.",
      "4.0-scale SGPA/CGPA computation with a Latest-Attempt retake policy and Stripe Checkout payment processing with idempotent webhook verification.",
      "15-minute JWT access tokens paired with hashed 7-day rotating refresh tokens stored in httpOnly cookies via the Next.js proxy.",
    ],
    frontend: {
      repoUrl:
        "https://github.com/mjh-shikder/A07-Level-2-University-Management-Frontend",
      liveUrl: "https://a07-level-2-university-management-f.vercel.app",
      summary:
        "Role-based Next.js 16 App Router client built with React 19, TypeScript, Tailwind CSS v4, shadcn/ui, TanStack Query, and Zustand. Proxies all client API calls through /api/backend/* so accessToken and refreshToken stay in httpOnly cookies.",
      tech: [
        "Next.js 16.4.6",
        "React 19.3.0",
        "TypeScript",
        "Tailwind CSS v4",
        "shadcn/ui",
        "TanStack Query",
        "Zustand",
        "React Hook Form",
        "Zod",
        "Recharts",
        "Sonner",
        "Biome",
      ],
      highlights: [
        "38 routes across 4 dedicated portals: Public & Auth (7), Admin (12), Instructor (9), and Student & Stripe Payment (10).",
        "Same-origin /api/backend/* BFF proxy keeping JWT access and rotating refresh tokens isolated from client-side JavaScript.",
        "Interactive faculty/program catalog, enrollment workflows, academic dashboards with Recharts, and Stripe payment result views.",
        "Theme switching with next-themes, toast notifications with Sonner, and typed form validation with React Hook Form + Zod.",
      ],
    },
    backend: {
      repoUrl:
        "https://github.com/mjh-shikder/A06-Level-2-University-Management-Backend",
      liveUrl: "https://university-management-backend-indol.vercel.app/",
      erdUrl:
        "https://drawsql.app/teams/mjh-dev/diagrams/university-management-a6",
      summary:
        "Express 5 + strict TypeScript REST API backed by PostgreSQL and Prisma ORM 7 (@prisma/adapter-pg). Designed with Feature-Based Modular Architecture (Route-Controller-Service) and transactional academic integrity guarantees.",
      tech: [
        "Node.js",
        "Express 5.3.0",
        "TypeScript",
        "PostgreSQL",
        "Prisma ORM 7.10.1",
        "Zod",
        "JWT + BCrypt",
        "Stripe SDK",
        "Cloudinary",
        "Multer",
        "Helmet",
        "Vitest + Supertest",
      ],
      highlights: [
        "Row-level concurrency locking (SELECT ... FOR UPDATE) preventing race-condition over-enrollment in offered courses.",
        "Breadth-first search (BFS) prerequisite cycle detection before persisting course dependency graphs.",
        "Automated 4.0-scale SGPA & CGPA calculation supporting Latest-Attempt retake policies and transactional audit logging.",
        "Signature-verified, idempotent Stripe webhook handlers alongside Helmet, CORS, and Express-Rate-Limit hardening.",
      ],
    },
  },
  {
    id: "rentnest",
    title: "RentNest — Property Rental Platform",
    eyebrow: "FULL-STACK",
    status: "Live",
    featured: true,
    image: "/images/rentnest-1.png",
    images: ["/images/rentnest-1.png", "/images/rentnest-2.png", "/images/rentnest-3.png", "/images/rentnest-4.png", "/images/rentnest-5.png", "/images/rentnest-6.png", "/images/rentnest-7.png", "/images/rentnest-8.png", "/images/rentnest-9.png"],
    shortDesc:
      "Full-stack property rental marketplace connecting tenants, landlords, and administrators with property discovery, approval workflows, and Stripe Checkout payments.",
    description:
      "Online rental marketplace allowing visitors to discover available listings with multi-criteria search, tenants to submit rental requests and pay approved rentals via Stripe Checkout, landlords to manage listings and booking approvals, and administrators to oversee users and platform activity.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Express 5",
      "PostgreSQL",
      "Prisma ORM",
      "Stripe",
    ],
    tags: ["Full-Stack", "Next.js", "PostgreSQL", "Prisma", "Stripe"],
    liveLink: "https://rentnest.mjhshikder.com/",
    githubLink: "",
    role: "Full-Stack Developer",
    problem:
      "Rental marketplaces require strict role separation across tenants, landlords, and admins alongside multi-step approval gating so payment links only open after landlord sign-off.",
    solution:
      "Built a Next.js App Router frontend using Server Actions and HTTP-only cookies backed by an Express 5 + PostgreSQL/Prisma 7 REST API with multi-file schema models and Stripe webhook verification.",
    features: [
      "Property browser with keyword search plus filters for category, availability, bedrooms, furnishing, and monthly rent sorting.",
      "Dedicated role-based dashboards for Tenants (/dashboard/tenant), Landlords (/dashboard/landlord), and Administrators (/dashboard/admin).",
      "Landlord approval workflow gating Stripe Checkout sessions and automated POST /api/payment/confirm webhook confirmation.",
      "Eligible completed-rental reviews alongside user activation and moderation controls for admins.",
    ],
    frontend: {
      repoUrl:
        "https://github.com/mjh-shikder/A05-Level-2-RentNest_Frontend",
      liveUrl: "https://rentnest.mjhshikder.com/",
      summary:
        "Next.js 16.4.2 App Router client built with React 19, TypeScript, Tailwind CSS 4, Radix UI, shadcn/ui, next-themes, and Sonner. Stores backend JWT tokens in HTTP-only cookies and delegates protected mutations through Server Actions and proxy.ts route guards.",
      tech: [
        "Next.js 16.4.2",
        "React 19.3.0",
        "TypeScript",
        "Tailwind CSS v4",
        "Radix UI",
        "shadcn/ui",
        "next-themes",
        "Sonner",
        "Lucide React",
      ],
      highlights: [
        "Role-aware dashboards for Tenant, Landlord, and Admin workflows protected on the server by proxy.ts.",
        "Filterable and paginated /properties catalog with detailed listing views (/properties/[id]) and rental request forms.",
        "Server-only BACKEND_URL integration keeping JWT access tokens inside HTTP-only cookies.",
        "Dedicated /payment/success and /payment/cancel Checkout return screens with light/dark/system theme support.",
      ],
    },
    backend: {
      repoUrl:
        "https://github.com/mjh-shikder/A04-Level-2-Rent_Nest_Backend",
      liveUrl: "https://a04-level-2.onrender.com",
      erdUrl: "https://drawsql.app/teams/mjh-dev/diagrams/assignment-4",
      summary:
        "Express 5 REST API written in TypeScript with PostgreSQL, multi-file Prisma 7 (@prisma/adapter-pg) schemas, JWT + bcryptjs authentication, and Stripe Checkout + webhook payment processing.",
      tech: [
        "Node.js",
        "Express 5.2.1",
        "TypeScript",
        "PostgreSQL",
        "Prisma ORM 7.10.0",
        "Stripe SDK",
        "JWT",
        "bcryptjs",
        "cookie-parser",
      ],
      highlights: [
        "Seven modular API domains (auth, admin, category, payments, properties, rentalRequest, review) paired with a multi-file Prisma schema.",
        "Role-based access control middleware enforcing Tenant, Landlord, and Admin permissions per endpoint.",
        "Stripe Checkout session creation (/api/payment/create) and webhook confirmation (/api/payment/confirm) for approved rentals.",
        "Centralized global error handler normalizing Prisma validation/conflict errors, JWT errors, and custom AppError responses.",
      ],
    },
  },
  {
    id: "typehere",
    title: "TypeHere — Open Source Typing Test Platform",
    eyebrow: "FULL-STACK",
    status: "Live",
    featured: true,
    image: "/images/typehere-1.png",
    images: ["/images/typehere-1.png", "/images/typehere-2.png", "/images/typehere-3.png", "/images/typehere-4.png"],
    shortDesc:
      "Free, open-source typing speed platform with 1/3/5-minute tests, live Ghost PB pacing, per-second analytics, and global leaderboards.",
    description:
      "Open-source full-stack typing practice platform built for improving speed, accuracy, and stamina. Visitors can launch timed tests immediately as guests with localStorage persistence or sign in with Google via Auth.js to sync progress, inspect keystroke telemetry, and compete on daily, weekly, and all-time leaderboards.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
      "Recharts",
      "Auth.js",
      "PostgreSQL",
      "Prisma ORM",
    ],
    tags: [
      "Full-Stack",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Auth.js",
    ],
    liveLink: "https://type.mjhshikder.com/",
    githubLink: "https://github.com/mjh-shikder/TypeHere",
    role: "Full-Stack Developer",
    problem:
      "Typing platforms often gate basic practice behind accounts or lack transparent per-second speed telemetry and personal-best pacing during a live run.",
    solution:
      "Built a unified Next.js 16 full-stack application combining low-latency client test state in Zustand and Framer Motion with PostgreSQL/Prisma persistence and Auth.js Google OAuth for guest-to-account score synchronization.",
    features: [
      "1, 3, and 5-minute timed typing tests computing net/raw WPM, accuracy, consistency, and per-second Recharts performance charts.",
      "Ghost PB Pacer rendering a secondary cursor that moves at the exact pace of the user's recorded personal best run.",
      "Guest mode persisting summaries in browser localStorage with seamless sync when signing in via Google OAuth (Auth.js v5 + Prisma adapter).",
      "Customizable themes, fonts, cursor styles, and word banks alongside daily, weekly, and all-time leaderboards and public /u/[username] profiles.",
    ],
  },
];

export function getFeaturedProjects(limit = 3, list = projects) {
  if (!Array.isArray(list) || list.length === 0) return [];
  const explicitlyFeatured = list.filter((item) => item?.featured === true);
  const source = explicitlyFeatured.length > 0 ? explicitlyFeatured : list;
  return source.slice(0, limit);
}

export function getAllProjectTags(list = projects) {
  if (!Array.isArray(list) || list.length === 0) return ["All"];
  const seen = new Set();
  for (const project of list) {
    if (!Array.isArray(project?.tech)) continue;
    for (const tag of project.tech) {
      if (typeof tag === "string" && tag.trim()) {
        seen.add(tag.trim());
      }
    }
  }
  return ["All", ...Array.from(seen)];
}

export function getProjectById(id, list = projects) {
  if (!id || !Array.isArray(list)) return null;
  const target = String(id);
  return list.find((item) => String(item?.id) === target) || null;
}

export function getProjectImages(project) {
  if (!project || typeof project !== "object") return [];
  const collected = [];
  if (typeof project.image === "string" && project.image.trim()) {
    collected.push(project.image.trim());
  }
  if (Array.isArray(project.images)) {
    for (const src of project.images) {
      if (typeof src === "string" && src.trim() && !collected.includes(src.trim())) {
        collected.push(src.trim());
      }
    }
  }
  return collected;
}
