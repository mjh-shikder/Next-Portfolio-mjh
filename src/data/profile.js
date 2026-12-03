export const profile = {
  name: "Md Jubair Hossain",
  handle: "MJH Shikder",
  role: "Full-Stack Developer",
  availability: "Available for freelance & full-time roles",
  email: "mjh.dev.bd@gmail.com",
  githubUrl: "https://github.com/mjh-shikder",
  photo: "/photo.png",
  logoLight: "/logo-light.png",
  tagline: "Design with emotion. Build with logic. Ship with purpose.",
};

export const socialLinks = [
  { name: "GitHub", href: "https://github.com/mjh-shikder" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mjh-shikder/" },
  { name: "Email", href: "mailto:mjh.dev.bd@gmail.com" },
  { name: "X", href: "https://x.com/mjh_shikder" },
  { name: "Facebook", href: "https://www.facebook.com/mjhshikder/" },
  { name: "Instagram", href: "https://www.instagram.com/mjh_shikder/" },
  { name: "Fiverr", href: "https://www.fiverr.com/mjh_shikder" },
];

export const experienceItems = [
  {
    id: "web-dev",
    organization: "Independent & Client Builds",
    role: "Web App Developer",
    subtitle: "Full-Stack & Frontend Engineering · React, Next.js, Node.js",
    period: "2025 – Present",
    location: "Remote · Bangladesh",
    badge: "Current Focus",
    bullets: [
      {
        lead: "Built 20+ production web applications",
        text: "with React, Next.js, Node.js, and PostgreSQL, translating product goals into fast, maintainable user journeys.",
      },
      {
        lead: "Improved key performance paths by up to 40%",
        text: "through Core Web Vitals optimization, code splitting, caching, and clean component architecture.",
      },
      {
        lead: "Focused on AI-powered web applications",
        text: "combining responsive frontend interactions with resilient backend contracts and scalable system design.",
      },
    ],
  },
  {
    id: "cybersecurity",
    organization: "Security Training & Practice",
    role: "Cybersecurity & Web Penetration Testing",
    subtitle: "Offensive & Defensive Web Fundamentals",
    period: "2024 – 2025",
    location: "Dhaka, Bangladesh",
    badge: "Security",
    bullets: [
      {
        lead: "Studied Ethical Hacking & Web Penetration Testing",
        text: "across hands-on coursework at Creative IT Institute and Cyber Bangla Academy.",
      },
      {
        lead: "Focused on securing web applications",
        text: "by understanding common web vulnerabilities, networking fundamentals, and defensive hardening workflows.",
      },
    ],
  },
  {
    id: "creative-3d",
    organization: "Fiverr (Level 2 Seller)",
    role: "3D & Creative Specialist",
    subtitle: "Visual Production · Logo & Product Animation",
    period: "2020 – 2023",
    location: "Global Remote",
    badge: "4.9★ Rating",
    bullets: [
      {
        lead: "Delivered 350+ global 3D logo and product animation projects",
        text: "while maintaining a 4.9-star client rating as a Fiverr Level 2 Seller.",
      },
      {
        lead: "Brought visual production discipline into software",
        text: "where timing, clarity, and detail directly elevate usability and product quality.",
      },
    ],
  },
];

export const deliveryStats = [
  { label: "Production Builds", value: "20+ Apps" },
  { label: "Performance Impact", value: "Up to 40% gain" },
  { label: "Client Track Record", value: "350+ Deliveries · 4.9★" },
];

export const skillGroups = [
  {
    title: "Frontend Systems",
    skills: [
      { name: "React", slug: "react" },
      { name: "Next.js", slug: "next.js" },
      { name: "TypeScript", slug: "typescript" },
      { name: "JavaScript", slug: "javascript" },
      { name: "Tailwind CSS", slug: "tailwindcss" },
      { name: "Framer Motion", slug: "framer" },
      { name: "shadcn/ui", slug: "shadcnui" },
      { name: "DaisyUI", slug: "daisyui" },
      { name: "GSAP", slug: "gsap" },
    ],
  },
  {
    title: "Backend & Data",
    skills: [
      { name: "Node.js", slug: "node.js" },
      { name: "Express", slug: "express" },
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "Prisma", slug: "prisma" },
      { name: "Neon", slug: "neon" },
      { name: "Redis", slug: "redis" },
      { name: "REST APIs", slug: "swagger" },
      { name: "Firebase", slug: "firebase" },
    ],
  },
  {
    title: "Performance & Security",
    skills: [
      { name: "Core Web Vitals", slug: "lighthouse" },
      { name: "Code Splitting", slug: "webpack" },
      { name: "Caching & Profiling", slug: "redis" },
      { name: "Web Penetration Testing", slug: "owasp" },
      { name: "Ethical Hacking", slug: "kalilinux" },
      { name: "Burp Suite", slug: "burpsuite" },
      { name: "Wireshark", slug: "wireshark" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git & GitHub", slug: "github" },
      { name: "Figma", slug: "figma" },
      { name: "Vercel", slug: "vercel" },
      { name: "Netlify", slug: "netlify" },
      { name: "Render", slug: "render" },
      { name: "Cloudinary", slug: "cloudinary" },
      { name: "Linux", slug: "linux" },
      { name: "AI-Assisted Dev", slug: "googlegemini" },
    ],
  },
  {
    title: "Creative",
    fullWidth: true,
    skills: [
      { name: "Blender", slug: "blender" },
      { name: "Photoshop", badge: "Ps" },
      { name: "Illustrator", badge: "Ai" },
      { name: "Premiere Pro", badge: "Pr" },
      { name: "After Effects", badge: "Ae" },
      { name: "DaVinci Resolve", slug: "davinciresolve" },
    ],
  },
];

export const educationItems = [
  {
    degree: "BSS, Social Work",
    badge: "BSS",
    institution: "National University Bangladesh · Abu Dharr Ghifari College",
    year: "Ongoing",
    detail:
      "Pursuing undergraduate social research studies in parallel with production software development.",
    coursework: [
      "Social Research Methods",
      "Community Development",
      "Public Policy Basics",
    ],
  },
  {
    degree: "HSC, Humanities",
    badge: "HSC",
    institution: "Govt Shaheed Suhrawardy College",
    year: "2023",
    detail: "Dhaka Board — Intermediate and Secondary Education Boards Examination.",
    coursework: ["Social Work", "Economics", "Logic", "Civics"],
  },
  {
    degree: "SSC, Commerce",
    badge: "SSC",
    institution: "Jurain Govt High School",
    year: "2021",
    detail: "Dhaka Board — Secondary School Certificate Examination.",
    coursework: [
      "Business Studies",
      "Accounting",
      "Finance",
      "Entrepreneurship",
    ],
  },
];

export const certificationItems = [
  {
    title: "Next Level Web Development",
    issuer: "Programming Hero",
    year: "Ongoing",
    verified: true,
    focus:
      "Advanced full-stack engineering, AI-driven software workflows, system design, and production architecture.",
  },
  {
    title: "Complete Web Development",
    issuer: "Programming Hero",
    year: "2026",
    verified: true,
    focus: "Full-stack web engineering with modern React ecosystem practices.",
  },
  {
    title: "Web Penetration Testing Course",
    issuer: "Cyber Bangla Academy",
    year: "2025",
    verified: true,
    focus: "Hands-on vulnerability analysis and secure web application hardening.",
  },
  {
    title: "Ethical Hacking Course",
    issuer: "Creative IT Institute, Bangladesh",
    year: "2025",
    verified: true,
    focus:
      "Security fundamentals, threat modeling, networking, and defensive workflows.",
  },
];

export const currentlyExploring = [
  "AI-assisted development",
  "Advanced system design",
  "Performance optimization",
  "Scalable backend architecture",
];

export const projectTypes = [
  "AI-Powered Web App",
  "Ecommerce Website",
  "Performance Optimization",
  "Other",
];

export const contactChannels = [
  {
    label: "Email",
    value: "mjh.dev.bd@gmail.com",
    href: "mailto:mjh.dev.bd@gmail.com",
  },
];
