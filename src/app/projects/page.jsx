"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  Github,
} from "lucide-react";
import { profile } from "@/data/profile";
import { getAllProjectTags, projects } from "@/data/projects";

const PER_PAGE = 6;

export default function ProjectsPage() {
  const [activeTag, setActiveTag] = useState("All");
  const [page, setPage] = useState(1);

  const allTags = useMemo(() => getAllProjectTags(), []);

  const filtered = useMemo(() => {
    if (activeTag === "All") return projects;
    return projects.filter(
      (p) => Array.isArray(p?.tech) && p.tech.includes(activeTag)
    );
  }, [activeTag]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  function handleTagChange(tag) {
    setActiveTag(tag);
    setPage(1);
  }

  function handlePageChange(next) {
    setPage(next);
    document
      .getElementById("projects-grid")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-300 px-5 sm:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="mt-6 mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
              Archive
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl">
              All Projects
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
              Full-stack web applications, tools, and case studies built with React, Next.js, and Node.js.{" "}
              <strong className="font-semibold text-[#0F172A]">
                Visit my GitHub profile to explore all current repositories and ongoing builds.
              </strong>
            </p>
          </div>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-[#0F172A]/12 bg-[#f2f1ef] px-4 py-2.5 text-sm font-medium text-[#0F172A] shadow-2xs transition-colors hover:border-[#0F172A]/25 hover:bg-[#e7e5e0]/70 sm:self-auto"
          >
            <Github className="h-4 w-4" />
            <span>GitHub Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" />
          </a>
        </div>

        {projects.length === 0 ? (
          <div className="bento-card rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-8 shadow-xs sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0F172A]/10 bg-[#e7e5e0]/75 text-[#0F172A]">
                  <FolderKanban className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-lg font-semibold text-[#0F172A]">
                  No projects published yet
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  Legacy projects were cleared for V2. New production projects added to{" "}
                  <code className="rounded bg-[#e7e5e0]/75 px-1.5 py-0.5 font-mono text-xs text-[#0F172A]">
                    src/data/projects.js
                  </code>{" "}
                  will appear here automatically with tag filters and case studies.
                </p>
              </div>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#0F172A]/12 bg-[#f2f1ef] px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]/25 hover:bg-[#e7e5e0]/70"
              >
                <Github className="h-4 w-4" />
                <span>View GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" />
              </a>
            </div>
          </div>
        ) : (
          <>
            {allTags.length > 1 ? (
              <div className="mb-6 flex flex-wrap gap-2">
                {allTags.map((tag) => {
                  const active = activeTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleTagChange(tag)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#0F172A] bg-[#0F172A] text-[#f2f1ef]"
                          : "border-[#0F172A]/12 bg-[#f2f1ef] text-[#475569] hover:border-[#0F172A]/25 hover:text-[#0F172A]"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            ) : null}

            <div className="mb-6 flex items-center justify-between text-xs text-[#64748B]">
              <span>
                {filtered.length} project{filtered.length !== 1 ? "s" : ""}
              </span>
              {totalPages > 1 ? (
                <span>
                  Page {page} of {totalPages}
                </span>
              ) : null}
            </div>

            <div
              id="projects-grid"
              className="grid gap-6 scroll-mt-24 md:grid-cols-2 lg:grid-cols-3"
            >
              {paginated.map((project) => (
                <article
                  key={project.id}
                  className="bento-card flex flex-col overflow-hidden rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-5 shadow-xs"
                >
                  {project.image ? (
                    <div className="relative mb-4 aspect-16/10 overflow-hidden rounded-xl border border-[#0F172A]/10 bg-[#e7e5e0]/75">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : null}

                  {project.eyebrow ? (
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                      {project.eyebrow}
                    </p>
                  ) : null}

                  <h2 className="mt-1.5 text-lg font-semibold leading-snug text-[#0F172A]">
                    {project.title}
                  </h2>

                  {project.shortDesc ? (
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569]">
                      {project.shortDesc}
                    </p>
                  ) : null}

                  {Array.isArray(project.tech) && project.tech.length > 0 ? (
                    <p className="mt-4 text-xs font-medium text-[#64748B]">
                      {project.tech.join(" · ")}
                    </p>
                  ) : null}

                  <div className="mt-auto pt-4">
                    <div className="mb-3 h-px bg-[#0F172A]/10" />
                    <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                      {project.liveLink ? (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[#2563EB] hover:underline"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null}

                      {project.frontend?.repoUrl || project.backend?.repoUrl ? (
                        <>
                          {project.frontend?.repoUrl ? (
                            <a
                              href={project.frontend.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[#475569] hover:text-[#0F172A]"
                            >
                              <span>Frontend</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          ) : null}
                          {project.backend?.repoUrl ? (
                            <a
                              href={project.backend.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[#475569] hover:text-[#0F172A]"
                            >
                              <span>Backend</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          ) : null}
                        </>
                      ) : project.githubLink ? (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[#475569] hover:text-[#0F172A]"
                        >
                          <span>Code</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null}

                      <Link
                        href={`/projects/${project.id}`}
                        className="ml-auto inline-flex items-center gap-1 text-[#0F172A] hover:text-[#2563EB]"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {totalPages > 1 ? (
              <div className="mt-10 flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1}
                  aria-label="Previous page"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0F172A]/12 bg-[#f2f1ef] text-[#475569] transition-colors hover:border-[#0F172A]/25 hover:text-[#0F172A] disabled:pointer-events-none disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => handlePageChange(num)}
                      aria-current={num === page ? "page" : undefined}
                      className={`h-9 w-9 rounded-xl border text-xs font-medium transition-colors ${
                        num === page
                          ? "border-[#0F172A] bg-[#0F172A] text-[#f2f1ef]"
                          : "border-[#0F172A]/12 bg-[#f2f1ef] text-[#475569] hover:border-[#0F172A]/25 hover:text-[#0F172A]"
                      }`}
                    >
                      {num}
                    </button>
                  )
                )}

                <button
                  type="button"
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page === totalPages}
                  aria-label="Next page"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0F172A]/12 bg-[#f2f1ef] text-[#475569] transition-colors hover:border-[#0F172A]/25 hover:text-[#0F172A] disabled:pointer-events-none disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
