"use client";

import { useState } from "react";
import Image from "next/image";
import { Database, Gauge, Layers, Palette, Wrench } from "lucide-react";
import { skillGroups } from "@/data/profile";

const groupIcons = {
  "Frontend Systems": Layers,
  "Backend & Data": Database,
  "Performance & Security": Gauge,
  Tools: Wrench,
  Creative: Palette,
};

function SkillPill({ skill }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-[#0F172A]/10 bg-[#e7e5e0]/75 px-3 py-1.5 text-[13px] font-medium text-[#0F172A]">
      {skill.badge ? (
        <span
          aria-hidden="true"
          className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] bg-[#555555] text-[9px] font-bold leading-none tracking-tight text-[#f2f1ef]"
        >
          {skill.badge}
        </span>
      ) : !failed && skill.slug ? (
        <Image
          src={`https://simpleskill.icons.workers.dev/svg?i=${encodeURIComponent(skill.slug)}&theme=light`}
          alt=""
          width={16}
          height={16}
          unoptimized
          onError={() => setFailed(true)}
          className="h-4 w-4 shrink-0"
        />
      ) : (
        <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
      )}
      <span>{skill.name}</span>
    </span>
  );
}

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
                className={`bento-card rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-6 shadow-xs ${
                  group.fullWidth ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0F172A]/10 bg-[#e7e5e0]/75 text-[#0F172A]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-base font-semibold text-[#0F172A]">
                    {group.title}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <SkillPill key={skill.name} skill={skill} />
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
