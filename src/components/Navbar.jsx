"use client";

// import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  ChevronDown,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  Layers,
  Mail,
  Menu,
  Wrench,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";

const primaryLinks = [
  { name: "Skills", hash: "#skills", icon: Wrench },
  { name: "Projects", hash: "#projects", icon: FolderKanban },
  { name: "Experience", hash: "#experience", icon: Briefcase },
  {
    name: "Education",
    hash: "#education",
    icon: GraduationCap,
    hideOnTablet: true,
  },
  { name: "Contact", hash: "#contact", icon: Mail },
];

const moreExternalLinks = [
  { name: "GitHub", href: profile.githubUrl },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mjh-shikder/" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    function handlePointerDown(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handleSectionClick(event, hash) {
    setMoreOpen(false);
    setMobileOpen(false);
    if (pathname === "/") {
      event.preventDefault();
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  function handleLogoClick(event) {
    setMoreOpen(false);
    setMobileOpen(false);
    if (pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <header ref={navRef} className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <div className="mx-auto max-w-300">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between rounded-full border border-[#0F172A]/12 bg-[#f2f1ef]/85 px-4 py-2.5 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-md sm:px-6"
        >
          <Link
            href="/"
            onClick={handleLogoClick}
            aria-label="Jubair — Home"
            className="flex items-center gap-2.5 text-[#0F172A] transition-opacity hover:opacity-80"
          >
            {/* <Image
              src={profile.logoLight}
              alt={`${profile.handle} logo`}
              width={28}
              height={28}
              priority
              className="rounded-md"
            /> */}
            <span className="font-signature select-none text-[30px] leading-none tracking-[0.01em] sm:text-[34px]">
              Jubair
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {primaryLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={`/${item.hash}`}
                  onClick={(event) => handleSectionClick(event, item.hash)}
                  className={`${
                    item.hideOnTablet ? "hidden lg:inline-flex" : "inline-flex"
                  } items-center gap-1.5 rounded-full px-3 py-1.5 text-[13.5px] font-medium text-[#475569] transition-colors hover:bg-[#e7e5e0]/70 hover:text-[#0F172A]`}
                >
                  <Icon className="h-3.5 w-3.5 text-[#64748B]" />
                  <span>{item.name}</span>
                </Link>
              );
            })}

            <div className="relative">
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                onClick={() => setMoreOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13.5px] font-medium text-[#475569] transition-colors hover:bg-[#e7e5e0]/70 hover:text-[#0F172A]"
              >
                <span>More</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#64748B] transition-transform duration-150 ${
                    moreOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {moreOpen ? (
                <div
                  role="menu"
                  className="absolute right-0 mt-3 w-52 rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-1.5 shadow-[0_16px_40px_rgba(15,23,42,0.12)]"
                >
                  <Link
                    href="/projects"
                    role="menuitem"
                    onClick={() => setMoreOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#e7e5e0]/70"
                  >
                    <Layers className="h-4 w-4 text-[#64748B]" />
                    <span>All Projects</span>
                  </Link>
                  <Link
                    href="/#education"
                    role="menuitem"
                    onClick={(event) => handleSectionClick(event, "#education")}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-[#e7e5e0]/70 hover:text-[#0F172A] lg:hidden"
                  >
                    <GraduationCap className="h-4 w-4 text-[#64748B]" />
                    <span>Education</span>
                  </Link>
                  <div className="my-1 h-px bg-[#0F172A]/10" />
                  {moreExternalLinks.map((ext) => (
                    <a
                      key={ext.name}
                      href={ext.href}
                      target="_blank"
                      rel="noreferrer"
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[#475569] transition-colors hover:bg-[#e7e5e0]/70 hover:text-[#0F172A]"
                    >
                      <span>{ext.name}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#64748B]" />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0F172A]/12 bg-[#f2f1ef] text-[#0F172A] transition-colors hover:bg-[#e7e5e0]/70 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </nav>

        {mobileOpen ? (
          <div className="mt-2.5 rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef]/95 p-3 shadow-[0_18px_42px_rgba(15,23,42,0.14)] backdrop-blur-md md:hidden">
            <div className="space-y-1">
              {primaryLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={`/${item.hash}`}
                    onClick={(event) => handleSectionClick(event, item.hash)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#475569] transition-colors hover:bg-[#e7e5e0]/70 hover:text-[#0F172A]"
                  >
                    <Icon className="h-4 w-4 text-[#64748B]" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              <Link
                href="/projects"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#e7e5e0]/70"
              >
                <Layers className="h-4 w-4 text-[#64748B]" />
                <span>All Projects</span>
              </Link>
            </div>
            <div className="my-2 h-px bg-[#0F172A]/10" />
            <div className="space-y-1">
              {moreExternalLinks.map((ext) => (
                <a
                  key={ext.name}
                  href={ext.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[#475569] transition-colors hover:bg-[#e7e5e0]/70 hover:text-[#0F172A]"
                >
                  <span>{ext.name}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#64748B]" />
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
