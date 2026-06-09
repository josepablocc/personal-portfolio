"use client";

import { useEffect, useState } from "react";
import { Globe } from "lucide-react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/ui/Reveal";
import { timezones } from "@/lib/site";

function timeIn(tz: string, now: Date) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(now);
}

export function Timezone() {
  // Start null to avoid SSR/client hydration mismatch on time text.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000 * 30);
    return () => clearInterval(t);
  }, []);

  return (
    <Section
      id="timezone"
      index="05"
      eyebrow="Timezone Advantage"
      title="Working hours that line up with the US"
      intro="Costa Rica runs on Central Time (UTC−6) year-round — no daylight saving — so my day overlaps cleanly with US teams for real-time collaboration."
    >
      <Reveal>
        <div className="rounded-card border border-border bg-panel p-5 shadow-card md:p-8">
          <div className="mb-7 flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-chip bg-emerald text-cream shadow-glow-green">
              <Globe className="h-5 w-5" />
            </span>
            <span className="font-mono text-sm text-muted">~/timezone --now</span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {timezones.map((z, i) => (
              <div
                key={z.city}
                className={`rounded-card border p-4 ${
                  i === 0 ? "border-emerald/50 bg-emerald/10" : "border-border bg-panel-2/50"
                }`}
              >
                <div className="text-[0.8rem] font-semibold text-cream">{z.city}</div>
                <div className="mt-1 font-mono text-xl font-bold tabular-nums text-mint">
                  {now ? timeIn(z.tz, now) : "--:--"}
                </div>
                <div className="mt-1 text-[0.72rem] leading-snug text-muted">{z.note}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
