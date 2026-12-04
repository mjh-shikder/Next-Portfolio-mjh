import test from "node:test";
import assert from "node:assert/strict";

import {
  projects,
  getFeaturedProjects,
  getAllProjectTags,
  getProjectById,
  getProjectImages,
} from "../src/data/projects.js";

test("projects catalog orders UniManage, RentNest, and TypeHere as top 3 featured projects", () => {
  assert.ok(Array.isArray(projects));
  assert.equal(projects.length, 3);

  assert.equal(projects[0].id, "unimanage");
  assert.equal(projects[0].featured, true);
  assert.ok(projects[0].shortDesc);
  assert.ok(Array.isArray(projects[0].tech) && projects[0].tech.length > 0);
  assert.deepEqual(
    projects[0].images,
    Array.from({ length: 9 }, (_, i) => `/images/unimanage-${i + 1}.png`)
  );
  assert.equal(
    projects[0].frontend?.repoUrl,
    "https://github.com/mjh-shikder/A07-Level-2-University-Management-Frontend"
  );
  assert.equal(
    projects[0].backend?.repoUrl,
    "https://github.com/mjh-shikder/A06-Level-2-University-Management-Backend"
  );

  assert.equal(projects[1].id, "rentnest");
  assert.equal(projects[1].featured, true);
  assert.equal(
    projects[1].frontend?.repoUrl,
    "https://github.com/mjh-shikder/A05-Level-2-RentNest_Frontend"
  );
  assert.equal(
    projects[1].backend?.repoUrl,
    "https://github.com/mjh-shikder/A04-Level-2-Rent_Nest_Backend"
  );

  assert.equal(projects[2].id, "typehere");
  assert.equal(projects[2].featured, true);
  assert.equal(
    projects[2].githubLink,
    "https://github.com/mjh-shikder/TypeHere"
  );
});

test("getFeaturedProjects handles empty list and custom project arrays safely", () => {
  assert.deepEqual(getFeaturedProjects(3, []), []);

  const sample = [
    { id: "a", title: "Alpha", featured: false, tech: ["React"] },
    { id: "b", title: "Beta", featured: true, tech: ["Next.js"] },
    { id: "c", title: "Gamma", featured: true },
  ];
  assert.deepEqual(
    getFeaturedProjects(3, sample).map((item) => item.id),
    ["b", "c"]
  );

  const withoutFeaturedFlag = [
    { id: "1", title: "One" },
    { id: "2", title: "Two" },
  ];
  assert.deepEqual(
    getFeaturedProjects(1, withoutFeaturedFlag).map((item) => item.id),
    ["1"]
  );
});

test("getAllProjectTags deduplicates tags and ignores missing tech arrays", () => {
  assert.deepEqual(getAllProjectTags([]), ["All"]);

  const sample = [
    { id: "1", tech: ["React", "Next.js"] },
    { id: "2" },
    { id: "3", tech: ["Next.js", "PostgreSQL"] },
  ];
  assert.deepEqual(getAllProjectTags(sample), [
    "All",
    "React",
    "Next.js",
    "PostgreSQL",
  ]);
});

test("getProjectById returns null when not found and matches stringified ids", () => {
  assert.equal(getProjectById("missing"), null);
  assert.equal(getProjectById(undefined), null);

  const sample = [{ id: "proj-1", title: "Sample" }];
  assert.equal(getProjectById("proj-1", sample)?.title, "Sample");
  assert.equal(getProjectById("missing", sample), null);
});

test("getProjectImages merges images array and primary image cleanly", () => {
  assert.deepEqual(getProjectImages(null), []);
  assert.deepEqual(getProjectImages({}), []);
  assert.deepEqual(getProjectImages({ image: "/images/a.png" }), [
    "/images/a.png",
  ]);
  assert.deepEqual(
    getProjectImages({
      image: "/images/a.png",
      images: ["/images/a.png", "/images/b.png", "  "],
    }),
    ["/images/a.png", "/images/b.png"]
  );
});
