"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

// SELO service banners, shown as an auto-scrolling slider (land detail page).
const BANNERS = [
  { src: "/images/banners/mojani.jpg", href: "/services#land-survey", alt: "SELO land Mojani service – accurate land measurement, boundary marking and survey map" },
  { src: "/images/banners/borewell.jpg", href: "/services#borewell-setup", alt: "SELO borewell service – water search survey, drilling and pump setup" },
  { src: "/images/banners/registration.jpg", href: "/services#title-search", alt: "SELO land purchase and registration – title search, sale deed registration and document check" },
];

export function ServiceBanners({ interval = 4000 }: { interval?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = BANNERS.length;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), interval);
    return () => clearInterval(t);
  }, [paused, interval, n]);

  const go = (d: number) => setI((v) => (v + d + n) % n);

  return (
    <section
      aria-label="SELO services"
      aria-roledescription="carousel"
      className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-sm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
        {BANNERS.map((b, k) => (
          <Link key={b.src} href={b.href} className="relative block aspect-square w-full shrink-0" aria-hidden={k !== i} tabIndex={k === i ? 0 : -1}>
            <Image src={b.src} alt={b.alt} fill sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
          </Link>
        ))}
      </div>

      <button type="button" onClick={() => go(-1)} aria-label="Previous banner" className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-ink shadow hover:bg-white">
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button type="button" onClick={() => go(1)} aria-label="Next banner" className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-ink shadow hover:bg-white">
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
        {BANNERS.map((b, k) => (
          <button
            key={b.src}
            type="button"
            onClick={() => setI(k)}
            aria-label={`Show banner ${k + 1}`}
            aria-current={k === i}
            className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-white" : "w-2 bg-white/60"}`}
          />
        ))}
      </div>
    </section>
  );
}
