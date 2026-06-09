import { Section } from "@/components/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { about, site } from "@/lib/site";

export function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title="A bit about me">
      <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="space-y-4 text-[1.0625rem] leading-relaxed text-muted">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Metrics row */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {site.metrics.map((m) => (
              <div key={m.label} className="rounded-card border border-border bg-panel/60 p-4">
                <div className="font-mono text-2xl font-bold text-emerald">{m.value}</div>
                <div className="mt-1 text-[0.8rem] leading-snug text-muted">{m.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Card hover={false} className="h-full">
            <div className="mb-4 flex items-center gap-3">
              <span className="win-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="font-mono text-sm text-muted">~/about</span>
            </div>
            <dl className="space-y-4">
              {about.facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-mono text-[0.72rem] uppercase tracking-wider text-mint">
                    {f.label}
                  </dt>
                  <dd className="mt-1 text-[0.95rem] text-cream">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
