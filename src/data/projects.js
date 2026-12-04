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
