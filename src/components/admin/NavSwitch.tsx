"use client";

import { useOptimistic, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { setNavVisibilityAction } from "@/app/actions/services-admin";

/** ON/OFF switch for one header menu link. Locked while saving so a double click can't flip it back. */
export function NavSwitch({ href, label, on, locked }: { href: string; label: string; on: boolean; locked?: boolean }) {
  const [pending, start] = useTransition();
  const [shown, setShown] = useOptimistic(on);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={shown}
      aria-label={`${label}: ${shown ? "on" : "off"}`}
      disabled={locked || pending}
      onClick={() =>
        start(async () => {
          const next = !shown;
          setShown(next);
          await setNavVisibilityAction(href, next);
        })
      }
      className="flex items-center gap-3 disabled:cursor-not-allowed"
    >
      {pending ? <Loader2 className="h-4 w-4 animate-spin text-muted" /> : <span className={`w-8 text-right text-[13px] font-semibold ${shown ? "text-brand" : "text-muted"}`}>{shown ? "ON" : "OFF"}</span>}
      <span className={`relative h-7 w-12 rounded-full transition ${shown ? "bg-brand" : "bg-[#cbd5e1]"} ${locked || pending ? "opacity-60" : ""}`}>
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${shown ? "left-6" : "left-1"}`} />
      </span>
    </button>
  );
}
