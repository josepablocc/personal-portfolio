"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Building2, FolderGit2 } from "lucide-react";
import { Section } from "@/components/Section";
import { TechChip } from "@/components/ui/Chip";
import { RevealGroup, itemVariants } from "@/components/ui/Reveal";
import { projects } from "@/lib/site";

export function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Experience & Projects"
      title="What I've built"
      intro="Cloud-native platforms I've shipped at work, plus personal projects on the side."
    >
      <RevealGroup className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => {
          const isWork = p.kind === "Work";
          const Icon = isWork ? Building2 : FolderGit2;
          const inner = (
            <>
              <div className="flex items-start justify-between gap-4">
                <span
                  className={`grid h-12 w-12 place-items-center rounded-chip ring-1 ${
                    isWork
                      ? "bg-emerald/15 text-emerald ring-emerald/30"
                      : "bg-mint/15 text-mint ring-mint/30"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <div className="flex flex-col items-end gap-1.5">
                  <span
                    className={`rounded-chip px-2.5 py-0.5 font-mono text-[0.66rem] uppercase tracking-wider ${
                      isWork
                        ? "bg-emerald/15 text-emerald"
                        : "bg-panel-2 text-muted"
                    }`}
                  >
                    {p.kind}
                  </span>
                  <span className="font-mono text-xs text-mint">{p.year}</span>
                </div>
              </div>

              <h3 className="mt-4 flex items-center gap-1.5 font-mono text-base font-bold text-cream">
                {p.name}
                {p.link ? (
                  <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-mint" />
                ) : null}
              </h3>
              {p.org ? (
                <p className="mt-0.5 font-mono text-[0.8rem] text-emerald">@ {p.org}</p>
              ) : null}

              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{p.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <TechChip key={s} label={s} />
                ))}
              </div>

              {p.link ? (
                <p className="mt-4 font-mono text-xs text-muted">
                  <span className="text-emerald">↗</span>{" "}
                  {p.linkLabel ?? p.link.replace(/^https?:\/\//, "")}
                </p>
              ) : null}
            </>
          );

          return (
            <motion.div
              key={p.name}
              variants={itemVariants}
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="group flex flex-col rounded-card border border-border bg-panel p-6 shadow-card"
            >
              {p.link ? (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 flex-col"
                >
                  {inner}
                </a>
              ) : (
                inner
              )}
            </motion.div>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
