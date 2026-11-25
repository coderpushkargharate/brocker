import type { Metadata } from "next";
import Link from "next/link";
import { Calculator } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ReadyBanner } from "@/components/home/Sections";
import { StampDutyCalculator } from "@/components/land/StampDutyCalculator";

export const metadata: Metadata = {
  title: "Stamp Duty Calculator – Maharashtra",
  description:
    "Calculate stamp duty and registration charges for agricultural land and property in Maharashtra. Includes rural, municipal and corporation rates and the women-buyer concession.",
  alternates: { canonical: "/stamp-duty-calculator" },
};

const NOTES = [
  { t: "Higher of two values", d: "Stamp duty is charged on the deal value or the government ready reckoner value, whichever is higher." },
  { t: "Registration fee", d: "Registration is 1% of the property value, capped at ₹30,000 per document." },
  { t: "Women buyers", d: "Women buying in their own name may get a 1% concession on stamp duty, subject to conditions." },
];

export default function StampDutyCalculatorPage() {
  return (
    <>
      <PageHero
        title="Stamp Duty Calculator"
        sub="Estimate the stamp duty and registration charges payable on agricultural land or property in Maharashtra before you buy."
        crumb={{ name: "Stamp Duty Calculator", href: "/stamp-duty-calculator" }}
      />
      <div className="container-x max-w-[900px] space-y-10 py-16">
        <section className="card p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-[19px] font-semibold text-ink">
            <Calculator className="h-5 w-5 text-brand" /> Stamp Duty &amp; Registration Calculator
          </h2>
          <StampDutyCalculator price={1_000_000} district="" />
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {NOTES.map((n) => (
            <div key={n.t} className="card p-5">
              <h3 className="text-[15.5px] font-semibold text-ink">{n.t}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-body">{n.d}</p>
            </div>
          ))}
        </section>

        <p className="text-center text-[15px] text-body">
          Looking for land?{" "}
          <Link href="/buy-land" className="link">
            Browse verified agricultural land
          </Link>
        </p>
      </div>
      <div className="container-x pb-16">
        <ReadyBanner />
      </div>
    </>
  );
}
