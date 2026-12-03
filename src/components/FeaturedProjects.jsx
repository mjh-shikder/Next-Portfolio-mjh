"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FolderKanban, Github } from "lucide-react";
import { profile } from "@/data/profile";
import { getFeaturedProjects } from "@/data/projects";

export default function FeaturedProjects() {
  const featured = getFeaturedProjects(3);
  const [expandedIds, setExpandedIds] = useState({});

  function toggleExpanded(id) {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-300 px-5 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="projects-heading"
              className="text-2xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-3xl"
            >
              Featured Projects
            </h2>
            <p className="mt-2 text-sm text-[#64748B] sm:text-base">
              Selected engineering work focused on clean architecture, performance, and usability.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0F172A]/12 bg-[#f2f1ef] px-4 py-2 text-xs font-medium text-[#0F172A] shadow-xs transition-colors hover:border-[#0F172A]/25 hover:bg-[#e7e5e0]/70"
          >
            <span>All Projects</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" />
          </Link>
        </div>

        {featured.length === 0 ? (
          <div className="bento-card rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-8 shadow-xs sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0F172A]/10 bg-[#e7e5e0]/75 text-[#0F172A]">
                  <FolderKanban className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-[#0F172A]">
                  New projects coming soon
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  I removed older learning prototypes and am curating my newest production builds and case studies here.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0F172A]/12 bg-[#f2f1ef] px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]/25 hover:bg-[#e7e5e0]/70"
                >
                  <Github className="h-4 w-4" />
                  <span>Explore GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" />
                </a>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-[#f2f1ef] transition-colors hover:bg-slate-800"
                >
                  <span>Projects Archive</span>
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => {
              const isExpanded = Boolean(expandedIds[project.id]);
              const hasDetails = Boolean(
                project.problem || project.solution || project.impact
              );

              return (
                <article
                  key={project.id}
                  className="bento-card flex flex-col overflow-hidden rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-5 shadow-xs"
                >
                  {project.image ? (
                    <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-xl border border-[#0F172A]/10 bg-[#e7e5e0]/75">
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

                  <h3 className="mt-1.5 text-lg font-semibold leading-snug text-[#0F172A]">
                    {project.title}
                  </h3>

                  {project.shortDesc ? (
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {project.shortDesc}
                    </p>
                  ) : null}

                  {hasDetails ? (
                    <div className="mt-2.5">
                      {isExpanded ? (
                        <div className="space-y-1.5 rounded-xl bg-[#e7e5e0]/75 p-3 text-xs leading-relaxed text-[#475569]">
                          {project.problem ? (
                            <p>
                              <strong className="font-semibold text-[#0F172A]">
                                Problem:
                              </strong>{" "}
                              {project.problem}
                            </p>
                          ) : null}
                          {project.solution ? (
                            <p>
                              <strong className="font-semibold text-[#0F172A]">
                                Solution:
                              </strong>{" "}
                              {project.solution}
                            </p>
                          ) : null}
                          {project.impact ? (
                            <p>
                              <strong className="font-semibold text-[#0F172A]">
                                Impact:
                              </strong>{" "}
                              {project.impact}
                            </p>
                          ) : null}
                        </div>
                      ) : null}

                      <button
                        type="button"
                        onClick={() => toggleExpanded(project.id)}
                        className="mt-2 text-xs font-medium text-[#2563EB] hover:underline"
                      >
                        {isExpanded ? "Show less" : "Read more"}
                      </button>
                    </div>
                  ) : null}

                  {Array.isArray(project.tech) && project.tech.length > 0 ? (
                    <p className="mt-4 text-xs font-medium text-[#64748B]">
                      {project.tech.join(" · ")}
                    </p>
                  ) : null}

                  {Array.isArray(project.metrics) && project.metrics.length > 0 ? (
                    <p className="mt-2 text-xs text-[#475569]">
                      {project.metrics
                        .map((m) => `${m.label} ${m.value}`)
                        .join(" · ")}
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

                      {project.githubLink ? (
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
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
