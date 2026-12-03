import { Box, Calendar, Code2, MapPin, ShieldCheck } from "lucide-react";
import { deliveryStats, experienceItems } from "@/data/profile";

const iconMap = {
  "web-dev": Code2,
  cybersecurity: ShieldCheck,
  "creative-3d": Box,
};

export default function ExperienceJourney() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-300 px-5 sm:px-8">
        <div className="mb-10">
          <h2
            id="experience-heading"
            className="text-2xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-3xl"
          >
            Experience &amp; Journey
          </h2>
          <p className="mt-2 text-sm text-[#64748B] sm:text-base">
            From 3D creative production and cybersecurity fundamentals to full-stack web engineering.
          </p>
        </div>

        <div className="space-y-5">
          {experienceItems.map((item) => {
            const Icon = iconMap[item.id] || Code2;
            return (
              <article
                key={item.id}
                className="bento-card rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-6 shadow-xs sm:p-8"
              >
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-4 lg:border-r lg:border-[#0F172A]/10 lg:pr-6">
                    <div className="flex items-start gap-3.5">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0F172A]/10 bg-[#e7e5e0]/75 text-[#0F172A]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-[#0F172A]">
                          {item.organization}
                        </h3>
                        <span className="mt-1 inline-block rounded-md bg-[#e7e5e0]/75 px-2 py-0.5 text-[11px] font-medium text-[#475569]">
                          {item.badge}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-1.5 text-xs text-[#64748B]">
                      <p className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 shrink-0" />
                        <span>{item.period}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span>{item.location}</span>
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-lg font-semibold text-[#0F172A]">
                        {item.role}
                      </h4>
                      <span className="text-xs font-medium text-[#64748B]">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 inline-block rounded-lg bg-[#e7e5e0]/75 px-2.5 py-1 text-xs font-medium text-[#475569]">
                      {item.subtitle}
                    </p>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#475569]">
                      {item.bullets.map((bullet) => (
                        <li key={bullet.lead} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                          <span>
                            <strong className="font-semibold text-[#0F172A]">
                              {bullet.lead}
                            </strong>{" "}
                            {bullet.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {deliveryStats.map((stat) => (
            <div
              key={stat.label}
              className="bento-card rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] px-5 py-4 shadow-xs"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                {stat.label}
              </p>
              <p className="mt-1 text-lg font-semibold text-[#0F172A]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
