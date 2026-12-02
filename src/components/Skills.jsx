import { Database, Gauge, Layers, Sparkles } from "lucide-react";
import { skillGroups } from "@/data/profile";

const groupIcons = {
  "Frontend Systems": Layers,
  "Backend & Data": Database,
  "Performance & Security": Gauge,
  "Tools & Creative": Sparkles,
};

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-300 px-5 sm:px-8">
        <div className="mb-10">
          <h2
            id="skills-heading"
            className="text-2xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-3xl"
          >
            Skills
          </h2>
          <p className="mt-2 text-sm text-[#64748B] sm:text-base">
            Core technologies and engineering practices I use to ship fast,
            reliable web products.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = groupIcons[group.title] || Layers;
            return (
              <article
                key={group.title}
                className="bento-card rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-[#F3F5F8] text-[#0F172A]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-base font-semibold text-[#0F172A]">
                    {group.title}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200/75 bg-[#F3F5F8] px-3 py-1.5 text-[13px] font-medium text-[#0F172A]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
