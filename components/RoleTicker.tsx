"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/site";

/** Large mono hero role line: a terracotta prompt, emerald rotating roles, blinking cursor. */
export function RoleTicker() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % site.roles.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <span
      className="inline-flex items-center font-mono text-xl font-semibold text-emerald sm:text-2xl md:text-[1.9rem]"
      aria-live="polite"
    >
      <span className="mr-2 text-emerald">&gt;</span>
      <span className="relative inline-block">
        <AnimatePresence mode="wait">
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="inline-block"
          >
            {site.roles[i]}
          </motion.span>
        </AnimatePresence>
        <motion.span
          aria-hidden
          className="ml-1 inline-block w-[3px] self-stretch bg-emerald align-middle"
          style={{ height: "1.05em" }}
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      </span>
    </span>
  );
}
