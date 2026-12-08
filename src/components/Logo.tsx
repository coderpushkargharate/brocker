import Link from "next/link";
import { site } from "@/lib/config";

/** Seloland mark: an "S" shaped field path under a rising sun. Same artwork as src/app/icon.svg. */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <rect width="64" height="64" rx="14" fill="#0f6e5c" />
      <circle cx="47" cy="16" r="6" fill="#fbbf24" />
      <path
        d="M41 22.5c-3-3-9.5-4-14-1.5-5 2.8-5 9 0 11.5l10 4.5c5 2.5 5 8.7 0 11.5-4.5 2.5-11 1.5-14-1.5"
        fill="none"
        stroke="#fff"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8 58c8-3 16-4 24-4s16 1 24 4" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" opacity=".9" />
    </svg>
  );
}

/** The "Seloland" word mark; `dark` is for use on dark backgrounds. */
export function Wordmark({ dark = false, className = "text-[22px]" }: { dark?: boolean; className?: string }) {
  return (
    <span className={`block font-bold tracking-tight ${className} ${dark ? "text-white" : "text-ink"}`}>
      Selo<span className={dark ? "text-[#fbbf24]" : "text-brand"}>land</span>
    </span>
  );
}

export function Logo({ href = "/", dark = false }: { href?: string; dark?: boolean }) {
  return (
    <Link href={href} className="flex items-center gap-3" aria-label={`${site.name} home`}>
      <LogoMark />
      <span className="leading-tight">
        <Wordmark dark={dark} />
      </span>
    </Link>
  );
}
