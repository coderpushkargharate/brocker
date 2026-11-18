"use client";

import { useActionState, useState } from "react";
import { Loader2, Send } from "lucide-react";
import { keepValues } from "@/lib/forms";
import { postPropertyAction } from "@/app/actions/lands";
import { AREA_UNITS, DISTRICTS, PROPERTY_TYPES, SUB_DISTRICTS } from "@/lib/config";
import { Alert } from "./auth/AuthForms";
import { Honeypot, PrivacyNote } from "./FormGuard";
import { useLeadTracked } from "./Consent";

export function PostPropertyForm() {
  const [state, action, pending] = useActionState(postPropertyAction, undefined);
  const [district, setDistrict] = useState("Pune");
  useLeadTracked(state?.ok, "post-property");
  if (state?.ok) return <Alert ok={state.ok} />;
  const talukas = SUB_DISTRICTS[district] ?? [];

  return (
    <form onSubmit={keepValues(action)} className="space-y-4">
      <Alert error={state?.error} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="pp-name">Full name *</label>
          <input id="pp-name" name="name" required maxLength={80} className="input" autoComplete="name" />
        </div>
        <div>
          <label className="label" htmlFor="pp-phone">Mobile number *</label>
          <input id="pp-phone" name="phone" type="tel" required className="input" autoComplete="tel" placeholder="10-digit mobile" />
        </div>
        <div>
          <label className="label" htmlFor="pp-role">I am</label>
          <select id="pp-role" name="role" className="input" defaultValue="Owner">
            <option>Owner</option>
            <option>Agent</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="pp-type">Property type</label>
          <select id="pp-type" name="type" className="input" defaultValue={PROPERTY_TYPES[0]}>
            {PROPERTY_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="pp-district">District *</label>
          <select id="pp-district" name="district" required className="input" value={district} onChange={(e) => setDistrict(e.target.value)}>
            {DISTRICTS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="pp-taluka">Taluka</label>
          <input id="pp-taluka" name="taluka" list="pp-talukas" maxLength={80} className="input" placeholder="e.g. Shirur" />
          <datalist id="pp-talukas">
            {talukas.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </div>
        <div>
          <label className="label" htmlFor="pp-village">Village *</label>
          <input id="pp-village" name="village" required maxLength={80} className="input" />
        </div>
        <div>
          <label className="label" htmlFor="pp-area">Land area</label>
          <div className="flex gap-2">
            <input id="pp-area" name="area" inputMode="decimal" maxLength={20} className="input min-w-0 flex-1" placeholder="e.g. 5" />
            <select name="unit" aria-label="Area unit" className="input w-[120px]" defaultValue={AREA_UNITS[0]}>
              {AREA_UNITS.map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="pp-price">Expected price</label>
          <input id="pp-price" name="price" maxLength={60} className="input" placeholder="e.g. ₹25 Lakh total or ₹5 Lakh per acre" />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="pp-msg">Other details</label>
        <textarea id="pp-msg" name="message" rows={4} maxLength={1500} className="input" placeholder="Water, road, electricity, 7/12 details, best time to call…" />
      </div>
      <Honeypot />
      <PrivacyNote />
      <button type="submit" disabled={pending} className="btn btn-primary h-12 w-full text-[15px]">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Submit Property – Free
      </button>
    </form>
  );
}
