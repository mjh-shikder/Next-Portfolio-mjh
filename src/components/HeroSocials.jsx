"use client";

import { useState } from "react";
import { Check, Facebook, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FiverrIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5" aria-hidden="true">
      <path d="M13.2 4.2c-2.5 0-4 1.6-4 4.3v1.7H7v2.6h2.2V20h2.9v-7.2h2.7V20h2.9v-9.8h-5.6V8.6c0-1 .5-1.6 1.5-1.6h.6V4.2h-1z" />
      <circle cx="16.25" cy="6.1" r="1.65" />
    </svg>
  );
}

function DiscordIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375a9.92 9.92 0 0 0 4.75 1.219h.004c5.516 0 9.969-4.453 9.969-9.969C22 6.453 17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.5.266-.297.594-.375.797-.375.203 0 .391 0 .563.016.188.016.438-.078.672.5.25.609.859 2.094.938 2.25.078.156.125.328.031.531-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.328-.141.641.172.313.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

const socialItems = [
  { name: "WhatsApp", handle: "@mjhShikder", icon: WhatsAppIcon },
  { name: "Telegram", href: "https://t.me/mjh_shikder", icon: TelegramIcon },
  { name: "Discord", handle: "@mjh.shikder", icon: DiscordIcon },
  { name: "Fiverr", href: "https://www.fiverr.com/mjh_shikder", icon: FiverrIcon },
  { name: "GitHub", href: "https://github.com/mjh-shikder", icon: Github },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mjh-shikder/", icon: Linkedin },
  // { name: "Email", href: `mailto:${profile.email}`, icon: Mail },
  // { name: "X", href: "https://x.com/mjh_shikder", icon: XIcon },
  { name: "Facebook", href: "https://www.facebook.com/mjhshikder/", icon: Facebook },
  { name: "Instagram", href: "https://www.instagram.com/mjh_shikder/", icon: Instagram },
];

const buttonClass =
  "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0F172A]/12 bg-[#f2f1ef] text-[#475569] shadow-[0_2px_8px_rgba(15,23,42,0.05)] transition-all hover:-translate-y-0.5 hover:border-[#0F172A]/25 hover:text-[#0F172A]";

export default function HeroSocials() {
  const [copiedNotice, setCopiedNotice] = useState("");

  async function handleCopyHandle(name, handle) {
    try {
      await navigator.clipboard?.writeText(handle);
      setCopiedNotice(`${name}: ${handle} copied`);
      setTimeout(() => setCopiedNotice(""), 2400);
    } catch {
      setCopiedNotice(`${name}: ${handle}`);
      setTimeout(() => setCopiedNotice(""), 3000);
    }
  }

  return (
    <div className="mt-7">
      <div className="flex flex-wrap items-center gap-2.5">
        {socialItems.map((item) => {
          const Icon = item.icon;
          if (item.handle) {
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => handleCopyHandle(item.name, item.handle)}
                aria-label={`${item.name}: ${item.handle} (click to copy)`}
                title={`${item.name}: ${item.handle} (click to copy)`}
                className={buttonClass}
              >
                <Icon className="h-4 w-4" />
              </button>
            );
          }

          const isEmail = item.href.startsWith("mailto:");
          return (
            <a
              key={item.name}
              href={item.href}
              target={isEmail ? undefined : "_blank"}
              rel={isEmail ? undefined : "noreferrer"}
              aria-label={item.name}
              title={item.name}
              className={buttonClass}
            >
              <Icon className="h-4 w-4" />
            </a>
          );
        })}
      </div>

      {copiedNotice ? (
        <p
          role="status"
          aria-live="polite"
          className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-[#0F172A]/12 bg-[#f2f1ef] px-2.5 py-1 text-xs font-medium text-[#475569] shadow-2xs"
        >
          <Check className="h-3.5 w-3.5" />
          <span>{copiedNotice}</span>
        </p>
      ) : null}
    </div>
  );
}
