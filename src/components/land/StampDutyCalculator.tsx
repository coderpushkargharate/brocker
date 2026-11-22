"use client";

import { useState } from "react";
import { inr } from "@/lib/format";

// Maharashtra stamp duty incl. cess (approximate, for guidance only)
const AREAS = [
  { key: "rural", label: "Rural / Gram Panchayat", rate: 6 },
  { key: "council", label: "Municipal Council / Cantonment", rate: 7 },
  { key: "metro", label: "Pune / PCMC / Thane / Nagpur (Corporation)", rate: 7 },
  { key: "mumbai", label: "Mumbai (BMC)", rate: 6 },
] as const;

const BUYERS = [
  { key: "male", label: "Male", concession: 0 },
  { key: "female", label: "Female", concession: 1 },
  { key: "joint", label: "Joint (Male + Female)", concession: 0 },
] as const;

const REG_RATE = 1; // %
const REG_CAP = 30_000;

export function StampDutyCalculator({ price, district }: { price: number; district: string }) {
  const [value, setValue] = useState(String(Math.round(price)));
  const [area, setArea] = useState<(typeof AREAS)[number]["key"]>(district === "Mumbai" ? "mumbai" : "rural");
  const [buyer, setBuyer] = useState<(typeof BUYERS)[number]["key"]>("male");

  const v = Math.max(0, Number(value.replace(/[^\d]/g, "")) || 0);
  const dutyRate = AREAS.find((a) => a.key === area)!.rate - BUYERS.find((b) => b.key === buyer)!.concession;
  const duty = (v * dutyRate) / 100;
  const reg = Math.min((v * REG_RATE) / 100, REG_CAP);
  const regRate = v ? (reg / v) * 100 : REG_RATE;
  const total = duty + reg;

  const pct = (n: number) => `${+n.toFixed(3)}%`;

  return (
    <div className="mt-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-ink">Property / Land value (₹)</span>
          <input
            className="input"
            inputMode="numeric"
            value={v ? v.toLocaleString("en-IN") : ""}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter amount"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-ink">Area / Location type</span>
          <select className="input" value={area} onChange={(e) => setArea(e.target.value as typeof area)}>
            {AREAS.map((a) => (
              <option key={a.key} value={a.key}>
                {a.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-ink">Buyer</span>
          <select className="input" value={buyer} onChange={(e) => setBuyer(e.target.value as typeof buyer)}>
            {BUYERS.map((b) => (
              <option key={b.key} value={b.key}>
                {b.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-line">
        <table className="w-full text-[14.5px]">
          <thead className="bg-[#f8faf9] text-left text-[12.5px] uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-2.5 font-medium">Charge</th>
              <th className="px-4 py-2.5 text-right font-medium">Rate</th>
              <th className="px-4 py-2.5 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-body">
            <tr>
              <td className="px-4 py-3">Stamp duty</td>
              <td className="px-4 py-3 text-right">{pct(dutyRate)}</td>
              <td className="px-4 py-3 text-right font-medium text-ink">{inr(duty)}</td>
            </tr>
            <tr>
              <td className="px-4 py-3">
                Registration fee <span className="text-[12px] text-muted">(1%, max ₹30,000)</span>
              </td>
              <td className="px-4 py-3 text-right">{pct(regRate)}</td>
              <td className="px-4 py-3 text-right font-medium text-ink">{inr(reg)}</td>
            </tr>
            <tr className="bg-mint-50">
              <td className="px-4 py-3.5 font-semibold text-ink" colSpan={2}>
                Total payable to govt
              </td>
              <td className="px-4 py-3.5 text-right text-[18px] font-bold text-brand">{inr(total)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-[12px] leading-relaxed text-muted">
        Approximate estimate for Maharashtra. Stamp duty is charged on the higher of the deal value and the government ready reckoner value. The 1%
        concession for women buyers may not apply to every property. Please confirm the final amount with your advocate or the sub-registrar office.
      </p>
    </div>
  );
}
