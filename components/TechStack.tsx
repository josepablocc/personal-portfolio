"use client";

import { useRef, useState } from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiGo,
  SiPython,
  SiTypescript,
  SiGnubash,
  SiGooglecloud,
  SiKubernetes,
  SiHelm,
  SiReact,
  SiTerraform,
  SiAnsible,
  SiGrafana,
  SiPrometheus,
  SiDocker,
  SiGithubactions,
  SiJenkins,
  SiGit,
  SiDatadog,
  SiNatsdotio,
  SiMongodb,
  SiVault,
  SiLinux,
} from "react-icons/si";
import { FaAws, FaDatabase } from "react-icons/fa6";
import { VscAzure } from "react-icons/vsc";
import { GrOracle } from "react-icons/gr";
import { techStack } from "@/lib/site";

// Brand logos are rendered monochrome (currentColor) to stay on the warm
// STYLE.md palette — no blue/cyan brand colors.
const iconMap: Record<string, IconType> = {
  go: SiGo,
  python: SiPython,
  typescript: SiTypescript,
  sql: FaDatabase,
  bash: SiGnubash,
  aws: FaAws,
  azure: VscAzure,
  gcp: SiGooglecloud,
  oci: GrOracle,
  kubernetes: SiKubernetes,
  helm: SiHelm,
  terraform: SiTerraform,
  ansible: SiAnsible,
  docker: SiDocker,
  githubactions: SiGithubactions,
  jenkins: SiJenkins,
  git: SiGit,
  datadog: SiDatadog,
  prometheus: SiPrometheus,
  grafana: SiGrafana,
  nats: SiNatsdotio,
  mongodb: SiMongodb,
  vault: SiVault,
  linux: SiLinux,
  react: SiReact,
};

function TechBadge({ name, icon }: { name: string; icon: string }) {
  const Icon = iconMap[icon];
  return (
    <div className="group flex shrink-0 items-center gap-2.5 rounded-card border border-border bg-panel/60 px-4 py-3 text-muted transition-colors hover:border-emerald/50">
      {Icon ? (
        <Icon className="h-6 w-6 text-cream transition-colors group-hover:text-emerald" />
      ) : null}
      <span className="whitespace-nowrap font-mono text-[0.8rem] text-muted group-hover:text-cream">
        {name}
      </span>
    </div>
  );
}

/**
 * Continuous auto-scrolling carousel of tech logos.
 * Driven by a JS animation frame (not a CSS keyframe) so it keeps moving
 * even when the OS "reduce motion" setting is on. Pauses on hover.
 */
const SPEED = 45; // pixels per second

export function TechStack() {
  const x = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const halfWidth = useRef(0);
  const [paused, setPaused] = useState(false);

  useAnimationFrame((_, delta) => {
    if (paused) return;
    if (!halfWidth.current && trackRef.current) {
      // Track holds two copies; one copy is exactly half its scroll width.
      halfWidth.current = trackRef.current.scrollWidth / 2;
    }
    let next = x.get() - (SPEED * delta) / 1000;
    if (halfWidth.current && next <= -halfWidth.current) {
      next += halfWidth.current; // wrap seamlessly
    }
    x.set(next);
  });

  return (
    <div
      className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div ref={trackRef} className="flex w-max gap-3" style={{ x }}>
        {/* duplicated track for a seamless loop */}
        {[...techStack, ...techStack].map((t, i) => (
          <TechBadge key={`${t.name}-${i}`} name={t.name} icon={t.icon} />
        ))}
      </motion.div>
    </div>
  );
}
