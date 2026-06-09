"use client";

import { motion } from "framer-motion";
import { Server, Cloud, Activity, type LucideIcon } from "lucide-react";
import { Section } from "@/components/Section";
import { IconChip, TechChip } from "@/components/ui/Chip";
import { RevealGroup, itemVariants, Reveal } from "@/components/ui/Reveal";
import { TechStack } from "@/components/TechStack";
import { skills } from "@/lib/site";

const icons: Record<string, LucideIcon> = {
  server: Server,
  cloud: Cloud,
  activity: Activity,
};

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Skills"
      title="What I work with"
      intro="The stack I use to design, ship, and operate platforms — grouped by where it lives in the system."
    >
      {/* Featured tech logos */}
      <Reveal className="mb-12">
        <p className="eyebrow mb-4" style={{ letterSpacing: "0.12em" }}>
          ~/tech
        </p>
        <TechStack />
      </Reveal>

      <RevealGroup className="grid gap-6 md:grid-cols-3">
        {skills.map((group) => (
          <motion.div
            key={group.title}
            variants={itemVariants}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="rounded-card border border-border bg-panel p-6 shadow-card"
          >
            <IconChip icon={icons[group.icon]} />
            <h3 className="mt-4 font-mono text-base font-bold text-cream">{group.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{group.blurb}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <TechChip key={item} label={item} />
              ))}
            </div>
          </motion.div>
        ))}
      </RevealGroup>
    </Section>
  );
}
