import type { Metadata } from "next";
import Link from "next/link";
import {
  Archive, Bell, BookOpen, Building2, ExternalLink, FileText, Gavel, IndianRupee, Keyboard, Landmark, Map, PenLine,
  Receipt, Route, Ruler, Scale, Search, Smartphone, Sprout, Stamp, Users, type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ReadyBanner } from "@/components/home/Sections";
import { GOV_CATEGORIES, GOV_PORTALS } from "@/lib/govPortals";

export const metadata: Metadata = {
  title: "Government Land Portals – Maharashtra",
  description:
    "Official Maharashtra government websites for 7/12, 8A, ferfar, e-Mojani, Bhunakasha, IGR registration, ready reckoner rates, e-Search, eCourts and farmer services – all in one place.",
  alternates: { canonical: "/government-portals" },
};

const ICONS: Record<string, LucideIcon> = {
  file: FileText, book: BookOpen, bell: Bell, edit: PenLine, archive: Archive, building: Building2, ruler: Ruler, map: Map,
  landmark: Landmark, route: Route, stamp: Stamp, keyboard: Keyboard, rupee: IndianRupee, search: Search, gavel: Gavel,
  scale: Scale, receipt: Receipt, sprout: Sprout, phone: Smartphone, users: Users,
};

export default function GovernmentPortalsPage() {
  return (
    <>
      <PageHero
        title="Government Land Portals"
        sub="Official Maharashtra government websites for land records, survey maps, registration, valuation and farmer services – all in one place."
        crumb={{ name: "Government Portals", href: "/government-portals" }}
      />
      <div className="container-x max-w-[1100px] space-y-12 py-16">
        {GOV_CATEGORIES.map((cat) => (
          <section key={cat}>
            <h2 className="text-[20px] font-semibold text-ink">{cat}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {GOV_PORTALS.filter((p) => p.category === cat).map((p) => {
                const Icon = ICONS[p.icon] ?? Landmark;
                return (
                  <a
                    key={p.name}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="flex items-start gap-4">
                      {p.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.image} alt="" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                      ) : (
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                          <Icon className="h-6 w-6" />
                        </span>
                      )}
                      <div className="min-w-0">
                        <h3 className="text-[15.5px] font-semibold leading-snug text-ink group-hover:text-brand">{p.name}</h3>
                        <p className="mt-0.5 text-[14px] text-muted">{p.mr}</p>
                      </div>
                    </div>
                    <p className="mt-3 flex-1 text-[14px] leading-relaxed text-body">{p.desc}</p>
                    <span className="mt-4 flex items-center gap-1.5 truncate text-[13px] font-medium text-brand">
                      {p.site} <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </span>
                  </a>
                );
              })}
            </div>
          </section>
        ))}

        <p className="rounded-lg bg-brand/5 p-4 text-[13.5px] leading-relaxed text-body">
          These are official government websites, not run by SELO. Links and services may change from time to time. Need help
          getting a 7/12, mojani or registration done?{" "}
          <Link href="/services" className="link">
            See our land services
          </Link>
          .
        </p>
      </div>
      <div className="container-x pb-16">
        <ReadyBanner />
      </div>
    </>
  );
}
