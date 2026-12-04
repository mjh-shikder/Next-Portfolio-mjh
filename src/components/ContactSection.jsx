"use client";

import { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { profile, projectTypes, socialLinks } from "@/data/profile";

const initialValues = {
  name: "",
  email: "",
  projectType: "",
  message: "",
  website: "",
};

const gridLinks = socialLinks.filter((item) => item.name !== "Email");

export default function ContactSection() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSending, setIsSending] = useState(false);

  function validate() {
    const nextErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!values.name.trim()) nextErrors.name = "Name is required.";
    if (!values.email.trim()) nextErrors.email = "Email is required.";
    else if (!emailRegex.test(values.email.trim()))
      nextErrors.email = "Enter a valid email address.";
    if (!values.projectType.trim())
      nextErrors.projectType = "Select a project type.";
    if (!values.message.trim()) nextErrors.message = "Message is required.";
    else if (values.message.trim().length < 20)
      nextErrors.message = "Share at least 20 characters.";

    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError("");
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length !== 0) return;

    try {
      setIsSending(true);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const result = await response.json();
      if (!response.ok || !result?.success) {
        setSubmitError(
          result?.error || "Failed to send message. Please try again."
        );
        return;
      }

      setSubmitted(true);
      setValues(initialValues);
      setTimeout(() => setSubmitted(false), 4500);
    } catch {
      setSubmitError("Network error. Please try again.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-300 px-5 sm:px-8">
        <div className="mb-10">
          <h2
            id="contact-heading"
            className="text-2xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-3xl"
          >
            Contact Me
          </h2>
          <p className="mt-2 text-sm text-[#64748B] sm:text-base">
            Have a project, role, or performance problem in mind? I usually respond within 24 hours.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="bento-card rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-6 shadow-xs">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Direct Email
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 inline-flex items-center gap-1.5 text-lg font-semibold text-[#0F172A] underline decoration-[#0F172A]/30 underline-offset-4 transition-colors hover:text-[#2563EB] hover:decoration-[#2563EB]"
              >
                <span>{profile.email}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="bento-card rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-6 shadow-xs">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Elsewhere
              </p>
              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
                {gridLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-between border-b border-[#0F172A]/10 pb-2 text-sm font-medium text-[#475569] transition-colors hover:border-[#0F172A]/25 hover:text-[#0F172A]"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bento-card rounded-2xl border border-[#0F172A]/12 bg-[#f2f1ef] p-6 shadow-xs sm:p-8">
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
                className="space-y-4"
              >
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, website: e.target.value }))
                    }
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#475569]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={values.name}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, name: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#0F172A]/15 bg-[#e7e5e0] px-3.5 text-sm text-[#0F172A] placeholder:text-[#64748B] outline-none transition-colors focus:border-blue-600 focus:bg-[#f2f1ef] focus:ring-2 focus:ring-blue-600/15"
                    />
                    {errors.name ? (
                      <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#475569]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#0F172A]/15 bg-[#e7e5e0] px-3.5 text-sm text-[#0F172A] placeholder:text-[#64748B] outline-none transition-colors focus:border-blue-600 focus:bg-[#f2f1ef] focus:ring-2 focus:ring-blue-600/15"
                    />
                    {errors.email ? (
                      <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="project-type"
                    className="block text-xs font-medium text-[#475569]"
                  >
                    Project Type
                  </label>
                  <select
                    id="project-type"
                    name="projectType"
                    value={values.projectType}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        projectType: e.target.value,
                      }))
                    }
                    aria-invalid={Boolean(errors.projectType)}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#0F172A]/15 bg-[#e7e5e0] px-3.5 text-sm text-[#0F172A] outline-none transition-colors focus:border-blue-600 focus:bg-[#f2f1ef] focus:ring-2 focus:ring-blue-600/15"
                  >
                    <option value="" disabled>
                      Select project type
                    </option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.projectType ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.projectType}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#475569]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me a little about your project or role..."
                    value={values.message}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-[#e7e5e0] p-3.5 text-sm text-[#0F172A] placeholder:text-[#64748B] outline-none transition-colors focus:border-blue-600 focus:bg-[#f2f1ef] focus:ring-2 focus:ring-blue-600/15"
                  />
                  {errors.message ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-[#f2f1ef] shadow-sm transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <span>{isSending ? "Sending..." : "Send Message"}</span>
                  <Send className="h-4 w-4" />
                </button>

                {submitted ? (
                  <p
                    role="status"
                    aria-live="polite"
                    className="rounded-xl border border-[#0F172A]/12 bg-[#e7e5e0]/75 px-3.5 py-2.5 text-sm text-[#0F172A]"
                  >
                    Message received. I will get back to you shortly.
                  </p>
                ) : null}

                {submitError ? (
                  <p
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700"
                  >
                    {submitError}
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
