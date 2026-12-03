import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#0F172A]/12 bg-[#f2f1ef]/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-300 flex-col gap-4 px-5 py-8 text-sm text-[#64748B] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-3.5">
          <Link href="/" aria-label={`${profile.handle} — Home`} className="shrink-0">
            <Image
              src={profile.logoLight}
              alt={`${profile.handle} logo`}
              width={36}
              height={36}
              className="rounded-lg"
            />
          </Link>
          <div>
            <p className="font-medium text-[#0F172A]">
              © {year} {profile.name} ({profile.handle})
            </p>
            <p className="mt-1 text-xs text-[#64748B]">{profile.tagline}</p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-xs font-medium sm:pr-14">
          <Link href="/#skills" className="transition-colors hover:text-[#0F172A]">
            Skills
          </Link>
          <Link href="/#projects" className="transition-colors hover:text-[#0F172A]">
            Projects
          </Link>
          <Link href="/#experience" className="transition-colors hover:text-[#0F172A]">
            Experience
          </Link>
          <Link href="/#education" className="transition-colors hover:text-[#0F172A]">
            Education
          </Link>
          <Link href="/projects" className="transition-colors hover:text-[#0F172A]">
            All Projects
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-[#0F172A]">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
