/**
 * Unified project catalog for both Featured Projects (/) and the /projects archive.
 *
 * Add your new projects directly to the `projects` array using this shape:
 * {
 *   id: "1",
 *   title: "Project Name",
 *   eyebrow: "CATEGORY · STACK",
 *   featured: true,
 *   tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
 *   shortDesc: "Concise 1-2 line summary shown on Bento cards.",
 *   description: "Full project overview for the case study page.",
 *   image: "/images/example.png",
 *   liveLink: "https://example.com",
 *   githubLink: "https://github.com/mjh-shikder/example",
 *   problem: "Optional problem statement for the Read more toggle.",
 *   solution: "Optional solution summary for the Read more toggle.",
 *   impact: "Optional verified outcome or status.",
 *   features: ["Feature 1", "Feature 2"],
 *   challenges: "Optional technical challenges faced.",
 *   futurePlans: "Optional roadmap items.",
 *   role: "Optional role label (e.g. Full-Stack Developer)",
 *   timeline: "Optional timeline (e.g. 3 Weeks)",
 *   metrics: [{ label: "LCP", value: "1.1s" }],
 * }
 */

export const projects = [];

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
