import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import HeroSocials from "@/components/HeroSocials";
import { profile } from "@/data/profile";

export default function Hero({ hasResume = false }) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="pt-28 pb-16 sm:pt-36 sm:pb-20"
    >
      <div className="mx-auto max-w-300 px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0F172A]/12 bg-[#f2f1ef] px-3.5 py-1 text-xs font-medium text-[#475569] shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#475569]" />
              {profile.availability}
            </span>

            <h1
              id="hero-heading"
              className="mt-5 text-[2.2rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#0F172A] sm:text-5xl lg:text-[3.35rem]"
            >
              Hi, I&apos;m {profile.name}
            </h1>

            <div className="mt-5 max-w-2xl space-y-3.5 text-[15.5px] leading-relaxed text-[#475569] sm:text-[17px]">
              <p>
                <strong className="font-semibold text-[#0F172A]">
                  Full-Stack Developer
                </strong>{" "}
                building web applications using{" "}
                <strong className="font-semibold text-[#0F172A]">
                  Next.js
                </strong>
                ,{" "}
                <strong className="font-semibold text-[#0F172A]">
                  TypeScript
                </strong>
                ,{" "}
                <strong className="font-semibold text-[#0F172A]">
                  Node.js
                </strong>
                ,{" "}
                <strong className="font-semibold text-[#0F172A]">
                  PostgreSQL
                </strong>
                , and modern web technologies.
              </p>

              <div className="h-px w-16 bg-[#0F172A]/15" />

              <p className="text-[14.5px] sm:text-[15.5px]">
                Former{" "}
                <strong className="font-semibold text-[#0F172A]">
                  3D &amp; Creative Specialist
                </strong>{" "}
                (300+ Fiverr projects · 4.9★) ·{" "}
                <strong className="font-semibold text-[#0F172A]">
                  Cybersecurity &amp; Web Penetration Testing
                </strong>{" "}
                background.
              </p>
            </div>

            <HeroSocials />

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-[#f2f1ef] shadow-sm transition-colors hover:bg-slate-800"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#0F172A]/12 bg-[#f2f1ef] px-5 py-2.5 text-sm font-medium text-[#0F172A] shadow-[0_2px_8px_rgba(15,23,42,0.05)] transition-colors hover:border-[#0F172A]/25 hover:bg-[#e7e5e0]/70"
              >
                <span>Contact Me</span>
              </Link>

              {hasResume ? (
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0F172A]/12 bg-[#f2f1ef] px-5 py-2.5 text-sm font-medium text-[#475569] shadow-[0_2px_8px_rgba(15,23,42,0.05)] transition-colors hover:border-[#0F172A]/25 hover:text-[#0F172A]"
                >
                  <Download className="h-4 w-4" />
                  <span>Resume</span>
                </a>
              ) : null}
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="bento-card w-full max-w-85 rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-2 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.16)]">
              <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl bg-[#e7e5e0]">
                <Image
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 90vw, 340px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
