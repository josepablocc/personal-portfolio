"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** STYLE.md §6 card/panel — optional hover lift + amber glow. */
export function Card({
  children,
  className,
  hover = true,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  as?: "div" | "article" | "li";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={cn(
        "rounded-card border border-border bg-panel p-6 shadow-card",
        className
      )}
      whileHover={
        hover
          ? { y: -3, boxShadow: "0 0 28px rgba(76,181,135,0.30), 0 10px 26px rgba(0,0,0,0.4)" }
          : undefined
      }
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
    >
      {children}
    </MotionTag>
  );
}
