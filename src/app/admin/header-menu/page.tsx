import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { readDB } from "@/lib/db";
import { NAV, hiddenNav } from "@/lib/nav";
import { NavSwitch } from "@/components/admin/NavSwitch";
import { Box, PageTitle } from "@/components/admin/Bits";

export const metadata = { title: "Header Menu" };

export default async function AdminHeaderMenu() {
  const hidden = new Set(hiddenNav(await readDB()));
  return (
    <>
      <PageTitle title="Header Menu" sub="Turn pages on or off in the website's top menu. A page that is off is only removed from the menu – its link still works. Already-open website tabs update after a refresh." />
      <Box className="divide-y divide-line py-1">
        {NAV.map((n) => {
          const locked = n.href === "/";
          const on = locked || !hidden.has(n.href);
          return (
            <div key={n.href} className="flex items-center justify-between gap-4 py-4">
              <div className="min-w-0">
                <p className="text-[15.5px] font-semibold text-ink">{n.label}</p>
                <Link href={n.href} target="_blank" className="mt-0.5 inline-flex items-center gap-1 text-[13px] text-muted hover:text-brand">
                  {n.href} <ExternalLink className="h-3 w-3" />
                </Link>
                {locked && <p className="text-[12px] text-muted">Home always stays on.</p>}
              </div>
              <NavSwitch href={n.href} label={n.label} on={on} locked={locked} />
            </div>
          );
        })}
      </Box>
    </>
  );
}
