"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  FolderKanban,
  Github,
  Lock,
  X,
} from "lucide-react";
import ProjectMediaCarousel from "@/components/ProjectMediaCarousel";
import { profile } from "@/data/profile";
import { getFeaturedProjects, getProjectImages } from "@/data/projects";

export default function FeaturedProjects() {
  const featured = getFeaturedProjects(3);
  const [privateModalProject, setPrivateModalProject] = useState(null);

  useEffect(() => {
    if (!privateModalProject) return undefined;
    function onKeyDown(event) {
      if (event.key === "Escape") setPrivateModalProject(null);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [privateModalProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-300 px-5 sm:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#64748B]">
              Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-3xl"
            >
              Selected work
            </h2>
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
                  I removed older learning prototypes and am curating my newest
                  production builds and case studies here.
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
          <div className="space-y-16 sm:space-y-24">
            {featured.map((project, idx) => {
              const reversed = idx % 2 !== 0;
              const mediaImages = getProjectImages(project);

              return (
                <article
                  key={project.id}
                  className={`bento-card flex flex-col items-start gap-8 rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-5 shadow-xs sm:p-7 md:gap-10 lg:gap-12 ${
                    reversed ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  <div className="w-full md:w-3/5">
                    <ProjectMediaCarousel
                      images={mediaImages}
                      title={project.title}
                    />
                  </div>

                  <div className="w-full pt-1 md:w-2/5">
                    {project.eyebrow || project.status ? (
                      <div className="mb-3.5 flex flex-wrap items-center gap-2.5">
                        {project.eyebrow ? (
                          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#64748B]">
                            {project.eyebrow}
                          </span>
                        ) : null}
                        {project.status ? (
                          <span className="rounded-full border border-[#0F172A]/10 bg-[#e7e5e0]/80 px-2.5 py-0.5 text-xs font-medium text-[#475569]">
                            {project.status}
                          </span>
                        ) : null}
                      </div>
                    ) : null}

                    <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#0F172A] sm:text-3xl">
                      <Link
                        href={`/projects/${project.id}`}
                        className="transition-colors hover:text-[#475569]"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    {project.shortDesc ? (
                      <p className="mt-3.5 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                        {project.shortDesc}
                      </p>
                    ) : null}

                    {Array.isArray(project.tech) && project.tech.length > 0 ? (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-2xl border border-[#0F172A]/10 bg-[#e7e5e0]/75 px-3 py-1 text-xs font-medium text-[#0F172A] shadow-2xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}

                    <div className="mt-7 flex flex-wrap items-center gap-2.5">
                      <Link
                        href={`/projects/${project.id}`}
                        className="inline-flex items-center gap-1.5 rounded-2xl bg-[#0F172A] px-5 py-2.5 text-xs font-medium tracking-wide text-[#f2f1ef] shadow-xs transition-colors hover:bg-slate-800"
                      >
                        <span>Project Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>

                      {project.liveLink ? (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-2xl border border-[#0F172A]/15 bg-[#f2f1ef] px-3.5 py-2 text-xs font-medium text-[#0F172A] shadow-2xs transition-colors hover:border-[#0F172A]/30 hover:bg-[#e7e5e0]/70"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      ) : null}

                      {project.frontend?.repoUrl || project.backend?.repoUrl ? (
                        <>
                          {project.frontend?.repoUrl ? (
                            <a
                              href={project.frontend.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-2xl border border-[#0F172A]/15 bg-[#f2f1ef] px-3.5 py-2 text-xs font-medium text-[#475569] shadow-2xs transition-colors hover:border-[#0F172A]/30 hover:text-[#0F172A]"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>Frontend</span>
                            </a>
                          ) : null}
                          {project.backend?.repoUrl ? (
                            <a
                              href={project.backend.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-2xl border border-[#0F172A]/15 bg-[#f2f1ef] px-3.5 py-2 text-xs font-medium text-[#475569] shadow-2xs transition-colors hover:border-[#0F172A]/30 hover:text-[#0F172A]"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>Backend</span>
                            </a>
                          ) : null}
                        </>
                      ) : project.githubLink ? (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-2xl border border-[#0F172A]/15 bg-[#f2f1ef] px-3.5 py-2 text-xs font-medium text-[#475569] shadow-2xs transition-colors hover:border-[#0F172A]/30 hover:text-[#0F172A]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Code</span>
                        </a>
                      ) : project.privateRepo ? (
                        <button
                          type="button"
                          onClick={() => setPrivateModalProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-2xl border border-[#0F172A]/15 bg-[#f2f1ef] px-3.5 py-2 text-xs font-medium text-[#475569] shadow-2xs transition-colors hover:border-[#0F172A]/30 hover:text-[#0F172A]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Code</span>
                        </button>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {privateModalProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="private-repo-title"
          onClick={() => setPrivateModalProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/20 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-[#0F172A]/12 bg-[#f2f1ef] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              aria-label="Close dialog"
              onClick={() => setPrivateModalProject(null)}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0F172A]/10 bg-[#e7e5e0]/80 text-[#475569] transition-colors hover:text-[#0F172A]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#0F172A]/10 bg-[#e7e5e0]/80 text-[#0F172A]">
              <Lock className="h-5 w-5" />
            </div>

            <p className="mt-4 inline-block rounded-full border border-[#0F172A]/10 bg-[#e7e5e0]/80 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#475569]">
              Private Repository
            </p>

            <h3
              id="private-repo-title"
              className="mt-3 text-xl font-bold text-[#0F172A]"
            >
              {privateModalProject.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
              {privateModalProject.privateRepoNote ||
                "This source repository is currently private. Reach out via the contact section if you'd like a code walkthrough."}
            </p>

            <button
              type="button"
              onClick={() => setPrivateModalProject(null)}
              className="mt-6 w-full rounded-2xl bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-[#f2f1ef] transition-colors hover:bg-slate-800"
            >
              Got it
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
