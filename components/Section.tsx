import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";

/** Section wrapper with a STYLE.md eyebrow (NN / TITLE) and reveal-on-scroll header. */
export function Section({
  id,
  index,
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  id: string;
  index: string; // "01"
  eyebrow: string; // "ABOUT"
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("mx-auto max-w-5xl scroll-mt-24 px-5 py-20 md:py-28", className)}>
      <Reveal>
        <p className="eyebrow mb-3">
          {index} / {eyebrow}
        </p>
        <h2 className="font-mono text-[1.75rem] font-bold leading-[1.2] tracking-[-0.02em] text-cream md:text-[2.1rem]">
          {title}
        </h2>
        {intro ? <p className="mt-4 max-w-2xl text-[1.0625rem] text-muted">{intro}</p> : null}
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}
