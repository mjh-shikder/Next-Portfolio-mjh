import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  Facebook,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { profile } from "@/data/profile";

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FiverrIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M22.25 0H1.75C.78 0 0 .78 0 1.75v20.5C0 23.22.78 24 1.75 24h20.5c.97 0 1.75-.78 1.75-1.75V1.75C24 .78 23.22 0 22.25 0zM19.14 16.59h-2.18v-5.26c0-1.63-1.09-2.03-1.84-2.03-.7 0-1.57.43-1.57 2.03v5.26h-2.18v-5.26c0-1.63-1.09-2.03-1.84-2.03-.73 0-1.57.43-1.57 2.03v5.26H5.78V7.54h2.18v1.36c.64-.93 1.83-1.63 3.19-1.63 2.15 0 3.32 1.43 3.32 3.65v5.67h2.18v-5.67c0-2.22 1.17-3.65 3.33-3.65 1.36 0 2.54.7 3.19 1.63V7.54h2.14v9.05z" />
    </svg>
  );
}

const heroSocialButtons = [
  { name: "GitHub", href: "https://github.com/mjh-shikder", icon: Github },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/mjh-shikder/",
    icon: Linkedin,
  },
  { name: "Email", href: `mailto:${profile.email}`, icon: Mail },
  { name: "X", href: "https://x.com/mjh_shikder", icon: XIcon },
  {
    name: "Facebook",
    href: "https://www.facebook.com/mjhshikder/",
    icon: Facebook,
  },
  {
    name: "Fiverr",
    href: "https://www.fiverr.com/mjh_shikder",
    icon: FiverrIcon,
  },
];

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
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-medium text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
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
                  React &amp; Next.js Developer
                </strong>{" "}
                building fast, scalable web applications with{" "}
                <strong className="font-semibold text-[#0F172A]">
                  Node.js
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-[#0F172A]">
                  PostgreSQL
                </strong>{" "}
                | Delivered{" "}
                <strong className="font-semibold text-[#0F172A]">
                  20+ production apps
                </strong>{" "}
                with up to{" "}
                <strong className="font-semibold text-[#0F172A]">
                  40% performance gains
                </strong>
                .
              </p>

              <div className="h-px w-16 bg-slate-200" />

              <p className="text-[14.5px] sm:text-[15.5px]">
                Former{" "}
                <strong className="font-semibold text-[#0F172A]">
                  3D &amp; Creative Specialist
                </strong>{" "}
                (350+ Fiverr projects · 4.9★) ·{" "}
                <strong className="font-semibold text-[#0F172A]">
                  Cybersecurity &amp; Web Penetration Testing
                </strong>{" "}
                background.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              {heroSocialButtons.map((item) => {
                const Icon = item.icon;
                const isEmail = item.href.startsWith("mailto:");
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={isEmail ? undefined : "_blank"}
                    rel={isEmail ? undefined : "noreferrer"}
                    aria-label={item.name}
                    title={item.name}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-[#475569] shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:text-[#0F172A]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-800"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-5 py-2.5 text-sm font-medium text-[#0F172A] shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-colors hover:border-slate-300 hover:bg-[#F3F5F8]"
              >
                <span>Contact Me</span>
              </Link>

              {hasResume ? (
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-5 py-2.5 text-sm font-medium text-[#475569] shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-colors hover:border-slate-300 hover:text-[#0F172A]"
                >
                  <Download className="h-4 w-4" />
                  <span>Resume</span>
                </a>
              ) : null}
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="bento-card w-full max-w-85 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.14)]">
              <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl bg-[#F3F5F8]">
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
