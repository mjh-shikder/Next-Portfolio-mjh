"use client";

import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center px-5 pt-28 pb-16 sm:px-8">
      <div className="bento-card mx-auto max-w-lg rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-8 text-center shadow-xs sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
          404
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
          The page you are looking for doesn&apos;t exist or may have been moved.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-[#f2f1ef] transition-colors hover:bg-slate-800"
          >
            <Home className="h-4 w-4" />
            <span>Back to home</span>
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 rounded-xl border border-[#0F172A]/12 bg-[#f2f1ef] px-5 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]/25 hover:bg-[#e7e5e0]/70"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go back</span>
          </button>
        </div>
      </div>
    </section>
  );
}
