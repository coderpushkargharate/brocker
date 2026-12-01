import Link from "next/link";
import { CalendarDays, CheckCircle2, Droplet, Eye, MapPin, Route, Sprout, Zap } from "lucide-react";
import { Img, FALLBACK_LAND_IMAGE } from "../Img";
import { Avatar } from "../Avatar";
import { InterestButton, SaveButton } from "../LandActions";
import { shortPlace } from "../LandCard";
import { areaLabel, formatDate, inr, perAcre } from "@/lib/format";
import { normalizeLandType } from "@/lib/config";
import type { Land, PublicUser } from "@/lib/types";

export function ListLandCard({ land, owner, saved, interested }: { land: Land; owner?: PublicUser; saved: boolean; interested: boolean }) {
  const features = [
    { icon: Route, v: /no direct/i.test(land.roadAccess) ? "No" : "Yes", l: "Road Access" },
    { icon: Sprout, v: land.currentCrop || "—", l: "Current Crop" },
    { icon: Zap, v: land.electricity === "Available" ? "Yes" : land.electricity === "Nearby" ? "Nearby" : "No", l: "Electricity" },
    { icon: Droplet, v: land.waterSource.replace(/\s*\(\d+\)/, "") || "—", l: "Water Source" },
  ];
  return (
    <article className="grid gap-4 rounded-2xl border border-line bg-white p-4 shadow-card md:grid-cols-[320px_1fr_auto]">
      <Link href={`/lands/${land.slug}`} className="relative block aspect-[320/220] overflow-hidden rounded-md" tabIndex={-1} aria-hidden>
        <Img src={land.images[0] || FALLBACK_LAND_IMAGE} alt="" fill sizes="(max-width:768px) 100vw, 320px" className="object-cover" />
        {land.verified && (
          <span className="chip absolute left-3 top-3 bg-[#0f6e5c] font-medium text-white">
            <CheckCircle2 className="h-3.5 w-3.5 fill-white text-[#0f6e5c]" /> Verified Land
          </span>
        )}
      </Link>

      <div className="min-w-0 md:pl-2">
        <div className="flex items-start justify-between gap-3">
          <h2 className="leading-tight">
            {/* total area is the headline instead of the land name; the name stays for screen readers */}
            <Link href={`/lands/${land.slug}`} className="group flex flex-wrap items-baseline gap-x-2">
              <span className="text-[26px] font-bold text-brand group-hover:underline">{areaLabel(land.area, land.areaUnit)}</span>
              <span className="text-[17px] font-semibold text-ink">{normalizeLandType(land.landType)}</span>
              <span className="sr-only"> – {land.title}</span>
            </Link>
          </h2>
          <SaveButton landId={land.id} saved={saved} variant="plain" />
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[17px] font-medium text-ink">
          <MapPin className="h-5 w-5 shrink-0 text-leaf" /> {shortPlace(land)}
        </p>
        <dl className="mt-3 flex flex-wrap gap-x-9 gap-y-2 border-b border-line pb-4">
          <div className="-my-1 rounded-lg bg-mint-50 px-3 py-1 ring-1 ring-[#cfe9d6]">
            <dt className="sr-only">Asking Price</dt>
            <dd className="text-[21px] font-bold leading-tight text-brand">{inr(land.price)}</dd>
            <dd className="text-[12px] font-medium text-leaf">Asking Price</dd>
          </div>
          <div>
            <dt className="sr-only">Price per Acre</dt>
            <dd className="text-[15.5px] font-bold text-ink">{inr(perAcre(land.price, land.area))}</dd>
            <dd className="text-[12px] text-muted">Price per Acre</dd>
          </div>
        </dl>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {features.map((f) => (
            <li key={f.l} className="flex items-start gap-2">
              <f.icon className="mt-1 h-4 w-4 shrink-0 text-[#94a3b8]" />
              <span>
                <span className="block text-[14.5px] text-ink">{f.v}</span>
                <span className="block text-[12px] text-muted">{f.l}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          {owner && (
            <div className="flex items-center gap-3">
              <Avatar src={owner.avatar} name={owner.name} size={40} />
              <span className="leading-tight">
                <span className="block text-[14.5px] font-semibold text-ink">{owner.name}</span>
                <span className="block text-[12px] text-muted">Land Owner</span>
              </span>
            </div>
          )}
          <span className="flex items-center gap-2 text-[14px] text-muted">
            <CalendarDays className="h-4 w-4" /> Posted on {formatDate(land.createdAt)}
          </span>
        </div>
      </div>

      <div className="flex flex-col justify-end gap-3 border-line md:w-[160px] md:border-l md:pl-4">
        <Link href={`/lands/${land.slug}`} className="btn btn-ghost h-10 w-full text-[15px] font-medium">
          <Eye className="h-4 w-4" /> View Details
        </Link>
        <InterestButton landId={land.id} interested={interested} variant="list" />
      </div>
    </article>
  );
}
