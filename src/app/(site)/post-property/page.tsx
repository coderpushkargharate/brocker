import type { Metadata } from "next";
import { BadgeIndianRupee, Headphones, PhoneCall, ShieldCheck, Upload } from "lucide-react";
import { readDB } from "@/lib/db";
import { publicLands } from "@/lib/lands";
import { areaShort, timeAgo } from "@/lib/format";
import { site } from "@/lib/config";
import { PostPropertyForm } from "@/components/PostPropertyForm";
import { WhatsAppIcon } from "@/components/services/Actions";

export const metadata: Metadata = {
  title: "Free Post Property – Sell Your Land Faster",
  description: `Post your agricultural land, plot or farmhouse for free on ${site.name}. Share the details, our team uploads your listing and connects you with genuine buyers.`,
  alternates: { canonical: "/post-property" },
};

const STEPS = [
  { icon: Upload, t: "Share your land details", d: "Fill the short form below – it takes 1 minute." },
  { icon: PhoneCall, t: "Our team calls you", d: "We confirm the details, photos and documents with you." },
  { icon: ShieldCheck, t: "We upload your listing", d: "Your land goes live and buyers start contacting you." },
];

// opens a WhatsApp chat with our number, pre-filled with the details we need from the seller
const WA_TEXT = `Hello ${site.name}, I want to sell my land. Here are the details:

Name:
Mobile:
Village / Taluka / District:
Land Type (Agriculture / Plot / Farmhouse):
Area (Acres / Guntha):
Expected Price:
7/12 available (Yes/No):

I will also share photos and location.`;
const WA_LINK = `${site.whatsapp}${site.whatsapp.includes("?") ? "&" : "?"}text=${encodeURIComponent(WA_TEXT)}`;

// first letter + stars, so other sellers stay private
const mask = (n: string) => (n ? `${n[0]}${"*".repeat(Math.min(Math.max(n.length - 1, 3), 6))}` : "Seller");

export default async function PostPropertyPage() {
  const db = await readDB();
  const recent = [...publicLands(db)]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 3)
    .map((l) => ({ ...l, ownerName: db.users.find((u) => u.id === l.ownerId)?.name ?? "" }));

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f3faf8] to-white">
        <div className="container-x py-14 text-center sm:py-20">
          <h1 className="font-display text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[52px]">
            Sell Your Land <br className="hidden sm:block" />
            <span className="text-gradient-green">Faster Through {site.name}</span>
          </h1>
          <p className="mt-4 text-[17px] text-body sm:text-[19px]">Connect directly with genuine buyers – 100% free</p>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-8 h-12 rounded-full px-10 text-[16px] shadow-[0_6px_14px_rgba(22,114,8,0.25)]"
          >
            <WhatsAppIcon className="h-5 w-5" /> List your Land Now
          </a>
          <p className="mt-3 text-[13.5px] text-muted">
            Send your land details on WhatsApp, or{" "}
            <a href="#post-form" className="font-medium text-brand underline">
              fill the form below
            </a>
          </p>

          {recent.length > 0 && (
            <>
              <p className="mt-12 text-[13px] font-medium uppercase tracking-[0.12em] text-muted">
                Join <b className="text-ink">5000+</b> sellers who use our platform
              </p>
              <ul className="mx-auto mt-5 grid max-w-[900px] gap-3 sm:grid-cols-3">
                {recent.map((l) => (
                  <li key={l.id} className="flex items-center gap-3 rounded-xl border border-line bg-white/80 p-3 text-left">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mint-50 text-[16px] font-bold text-brand">{(l.ownerName || "S")[0]}</span>
                    <span className="min-w-0 leading-tight">
                      <span className="block text-[13px] font-semibold text-ink">
                        {mask(l.ownerName)} <span className="ml-1 rounded bg-[#fef3c7] px-1.5 py-0.5 text-[10.5px] font-medium text-[#92400e]">Owner</span>
                      </span>
                      <span className="mt-1 block text-[13px] text-brand">Listed land {timeAgo(l.createdAt)}</span>
                      <span className="block truncate text-[12px] text-muted">
                        {areaShort(l.area, l.areaUnit)} • {l.district}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      <div className="container-x grid gap-10 pb-20 pt-6 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="eyebrow mb-1.5">How it works</p>
          <h2 className="h2">We post your property for you</h2>
          <ol className="mt-8 space-y-6">
            {STEPS.map((s, i) => (
              <li key={s.t} className="flex gap-4">
                <span className="icon-tile h-12 w-12 shrink-0">
                  <s.icon className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-[17px] font-semibold text-ink">
                    {i + 1}. {s.t}
                  </span>
                  <span className="mt-0.5 block text-[14.5px] text-body">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-8 space-y-3 rounded-2xl border border-[#c6ecd6] bg-[#f0fbf4] p-5 text-[14.5px] text-[#166534]">
            <p className="flex items-center gap-2">
              <BadgeIndianRupee className="h-5 w-5" /> No listing fees, no hidden charges.
            </p>
            <p className="flex items-center gap-2">
              <Headphones className="h-5 w-5" /> Need help? Call us on{" "}
              <a href={site.supportPhoneHref} className="font-semibold underline">
                {site.supportPhone}
              </a>
            </p>
          </div>
        </div>

        <div id="post-form" className="scroll-mt-28 rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8">
          <h2 className="text-[22px] font-bold text-ink">Free Post Property</h2>
          <p className="mb-6 mt-1 text-[14.5px] text-muted">Share your land details. Our office will upload the listing for you.</p>
          <PostPropertyForm />
        </div>
      </div>
    </>
  );
}
