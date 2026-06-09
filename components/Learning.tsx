"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Section } from "@/components/Section";
import { RevealGroup, itemVariants } from "@/components/ui/Reveal";
import { learning } from "@/lib/site";

export function Learning() {
  return (
    <Section
      id="learning"
      index="04"
      eyebrow="Currently Learning"
      title="What I'm growing into"
      intro="Always leveling up. Here's what I'm digging into right now."
    >
      <RevealGroup className="grid gap-4 sm:grid-cols-2">
        {learning.map((l) => (
          <motion.div
            key={l.name}
            variants={itemVariants}
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="flex gap-4 rounded-card border border-border bg-panel/70 p-5 shadow-card"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-chip bg-mint/15 text-mint ring-1 ring-mint/30">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-mono text-base font-bold text-cream">{l.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{l.why}</p>
            </div>
          </motion.div>
        ))}
      </RevealGroup>
    </Section>
  );
}
