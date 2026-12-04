import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Database,
  Github,
  Monitor,
  Server,
} from "lucide-react";
import ProjectMediaCarousel from "@/components/ProjectMediaCarousel";
import { getProjectById, getProjectImages, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    id: String(project.id),
  }));
}

function ArchitectureSectionCard({ title, icon: Icon, liveLabel, data }) {
  if (!data) return null;

  return (
    <section className="bento-card flex flex-col rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-6 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0F172A]/10 bg-[#e7e5e0] text-[#0F172A]">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
              Architecture
            </p>
            <h2 className="text-xl font-semibold tracking-tight text-[#0F172A]">
              {title}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {data.repoUrl ? (
            <a
              href={data.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0F172A]/15 bg-[#e7e5e0] px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]/30 hover:bg-[#e7e5e0]/70"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : null}

          {data.liveUrl ? (
            <a
              href={data.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[#0F172A]/15 bg-[#f2f1ef] px-3 py-1.5 text-xs font-medium text-[#2563EB] transition-colors hover:border-[#2563EB]/40"
            >
              <span>{liveLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}

          {data.erdUrl ? (
            <a
              href={data.erdUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[#0F172A]/15 bg-[#f2f1ef] px-3 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#0F172A]/30 hover:text-[#0F172A]"
            >
              <Database className="h-3.5 w-3.5" />
              <span>ERD</span>
            </a>
          ) : null}
        </div>
      </div>

      {data.summary ? (
        <p className="mt-4 text-sm leading-relaxed text-[#475569]">
          {data.summary}
        </p>
      ) : null}

      {Array.isArray(data.tech) && data.tech.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {data.tech.map((item) => (
            <span
              key={item}
              className="rounded-md border border-[#0F172A]/10 bg-[#e7e5e0] px-2.5 py-1 text-xs font-medium text-[#334155]"
            >
              {item}
            </span>
          ))}
        </div>
      ) : null}

      {Array.isArray(data.highlights) && data.highlights.length > 0 ? (
        <ul className="mt-5 space-y-2 border-t border-[#0F172A]/10 pt-4 text-sm text-[#475569]">
          {data.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

export default async function ProjectDetails({ params }) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) return notFound();

  const mediaImages = getProjectImages(project);
  const hasSidebar = Boolean(
    project.role ||
      project.timeline ||
      (Array.isArray(project.metrics) && project.metrics.length > 0)
  );

  const architectureSections = [
    project.frontend
      ? {
          key: "frontend",
          title: "Frontend",
          icon: Monitor,
          liveLabel: "Live App",
          data: project.frontend,
        }
      : null,
    project.backend
      ? {
          key: "backend",
          title: "Backend",
          icon: Server,
          liveLabel: "Live API",
          data: project.backend,
        }
      : null,
  ].filter(Boolean);

  const hasDualRepos = Boolean(
    project.frontend?.repoUrl || project.backend?.repoUrl
  );

  const hasHeaderActions = Boolean(
    project.liveLink ||
      project.githubLink ||
      project.frontend?.repoUrl ||
      project.backend?.repoUrl ||
      project.backend?.liveUrl
  );

  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>

        <header className="mt-8">
          {project.eyebrow ? (
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
              {project.eyebrow}
            </p>
          ) : null}

          <h1 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-5xl">
            {project.title}
          </h1>

          {project.shortDesc ? (
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              {project.shortDesc}
            </p>
          ) : null}

          {Array.isArray(project.tech) && project.tech.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-[#0F172A]/10 bg-[#e7e5e0]/75 px-3 py-1 text-xs font-medium text-[#0F172A]"
                >
                  {item}
                </span>
              ))}
            </div>
          ) : null}

          {hasHeaderActions ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveLink ? (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-[#f2f1ef] transition-colors hover:bg-slate-800"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}

              {project.frontend?.repoUrl ? (
                <a
                  href={project.frontend.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0F172A]/12 bg-[#f2f1ef] px-5 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]/25 hover:bg-[#e7e5e0]/70"
                >
                  <Github className="h-4 w-4" />
                  <span>Frontend Repo</span>
                </a>
              ) : null}

              {project.backend?.repoUrl ? (
                <a
                  href={project.backend.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0F172A]/12 bg-[#f2f1ef] px-5 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]/25 hover:bg-[#e7e5e0]/70"
                >
                  <Github className="h-4 w-4" />
                  <span>Backend Repo</span>
                </a>
              ) : null}

              {project.backend?.liveUrl ? (
                <a
                  href={project.backend.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0F172A]/12 bg-[#f2f1ef] px-5 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]/25 hover:bg-[#e7e5e0]/70"
                >
                  <span>Live API</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}

              {!hasDualRepos && project.githubLink ? (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0F172A]/12 bg-[#f2f1ef] px-5 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]/25 hover:bg-[#e7e5e0]/70"
                >
                  <Github className="h-4 w-4" />
                  <span>Source Code</span>
                </a>
              ) : null}
            </div>
          ) : null}
        </header>

        {mediaImages.length > 0 ? (
          <div className="mt-10">
            <ProjectMediaCarousel
              images={mediaImages}
              title={project.title}
              aspectClass="aspect-video"
              showThumbnails
              autoPlay={false}
            />
          </div>
        ) : null}

        {architectureSections.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {architectureSections.map((section) => (
              <ArchitectureSectionCard
                key={section.key}
                title={section.title}
                icon={section.icon}
                liveLabel={section.liveLabel}
                data={section.data}
              />
            ))}
          </div>
        ) : null}

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <div
            className={`space-y-6 ${
              hasSidebar ? "md:col-span-2" : "md:col-span-3"
            }`}
          >
            {project.description ? (
              <section className="bento-card rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-6 shadow-xs">
                <h2 className="text-lg font-semibold text-[#0F172A]">Overview</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {project.description}
                </p>
              </section>
            ) : null}

            {project.problem || project.solution || project.impact ? (
              <section className="bento-card rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-6 shadow-xs space-y-3 text-sm leading-relaxed text-[#475569]">
                <h2 className="text-lg font-semibold text-[#0F172A]">
                  Problem &amp; Approach
                </h2>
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
              </section>
            ) : null}

            {Array.isArray(project.features) && project.features.length > 0 ? (
              <section className="bento-card rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-6 shadow-xs">
                <h2 className="text-lg font-semibold text-[#0F172A]">
                  Key Features
                </h2>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#475569]">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {project.challenges ? (
              <section className="bento-card rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-6 shadow-xs">
                <h2 className="text-lg font-semibold text-[#0F172A]">
                  Challenges
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {project.challenges}
                </p>
              </section>
            ) : null}

            {project.futurePlans ? (
              <section className="bento-card rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-6 shadow-xs">
                <h2 className="text-lg font-semibold text-[#0F172A]">
                  Next Steps
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {project.futurePlans}
                </p>
              </section>
            ) : null}
          </div>

          {hasSidebar ? (
            <aside className="bento-card h-fit space-y-5 rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-6 shadow-xs">
              {project.role ? (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                    Role
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0F172A]">
                    {project.role}
                  </p>
                </div>
              ) : null}

              {project.timeline ? (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                    Timeline
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0F172A]">
                    {project.timeline}
                  </p>
                </div>
              ) : null}

              {Array.isArray(project.metrics) && project.metrics.length > 0 ? (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                    Metrics
                  </p>
                  <dl className="mt-2 space-y-2">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex items-center justify-between text-sm"
                      >
                        <dt className="text-[#475569]">{metric.label}</dt>
                        <dd className="font-semibold text-[#0F172A]">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}
            </aside>
          ) : null}
        </div>
      </div>
    </div>
  );
}
