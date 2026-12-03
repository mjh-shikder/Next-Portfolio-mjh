"use client";

import { useState } from "react";
import { BadgeCheck, ChevronDown, GraduationCap } from "lucide-react";
import {
  certificationItems,
  currentlyExploring,
  educationItems,
} from "@/data/profile";

export default function EducationSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-300 px-5 sm:px-8">
        <div className="mb-10">
          <h2
            id="education-heading"
            className="text-2xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-3xl"
          >
            Education &amp; Certifications
          </h2>
          <p className="mt-2 text-sm text-[#64748B] sm:text-base">
            Academic foundation paired with focused web engineering and security training.
          </p>
        </div>

        <div className="bento-card overflow-hidden rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] shadow-xs divide-y divide-[#0F172A]/10">
          {educationItems.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `coursework-panel-${index}`;
            return (
              <div key={`${item.degree}-${item.year}`} className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0F172A]/10 bg-[#e7e5e0]/75 text-[#0F172A]">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold text-[#0F172A] sm:text-lg">
                          {item.degree}
                        </h3>
                        <span className="rounded-md border border-[#0F172A]/10 bg-[#e7e5e0]/75 px-2 py-0.5 text-[11px] font-semibold text-[#475569]">
                          {item.badge}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-[#475569]">
                        {item.institution}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-[#0F172A]/10 bg-[#e7e5e0]/75 px-3 py-1 text-xs font-medium text-[#475569]">
                    {item.year}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                  {item.detail}
                </p>

                <div className="mt-3.5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] hover:underline"
                  >
                    <span>Key coursework</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen ? (
                    <div
                      id={panelId}
                      className="mt-3 flex flex-wrap gap-2"
                    >
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-lg border border-[#0F172A]/10 bg-[#e7e5e0]/75 px-2.5 py-1 text-xs font-medium text-[#475569]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {certificationItems.map((cert) => (
            <article
              key={`${cert.title}-${cert.issuer}`}
              className="bento-card flex flex-col justify-between rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-5 shadow-xs sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold text-[#0F172A]">
                    {cert.title}
                  </h3>
                  <span className="shrink-0 rounded-full border border-[#0F172A]/10 bg-[#e7e5e0]/75 px-2.5 py-0.5 text-[11px] font-medium text-[#475569]">
                    {cert.year}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-[#64748B]">
                  {cert.issuer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {cert.focus}
                </p>
              </div>

              <div className="mt-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  <span>{cert.verified ? "Verified" : "Pending"}</span>
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="bento-card mt-6 rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-5 shadow-xs sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
            Currently Exploring
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {currentlyExploring.map((topic) => (
              <span
                key={topic}
                className="rounded-lg border border-[#0F172A]/10 bg-[#e7e5e0]/75 px-3 py-1.5 text-xs font-medium text-[#0F172A]"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
