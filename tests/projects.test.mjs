import test from "node:test";
import assert from "node:assert/strict";

import {
  projects,
  getFeaturedProjects,
  getAllProjectTags,
  getProjectById,
} from "../src/data/projects.js";

test("projects catalog starts empty with legacy entries removed", () => {
  assert.ok(Array.isArray(projects));
  assert.equal(projects.length, 0);
});

test("getFeaturedProjects handles empty list and custom project arrays safely", () => {
  assert.deepEqual(getFeaturedProjects(), []);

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
  assert.deepEqual(getAllProjectTags(), ["All"]);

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
  assert.equal(getProjectById("1"), null);
  assert.equal(getProjectById(undefined), null);

  const sample = [{ id: "proj-1", title: "Sample" }];
  assert.equal(getProjectById("proj-1", sample)?.title, "Sample");
  assert.equal(getProjectById("missing", sample), null);
});
