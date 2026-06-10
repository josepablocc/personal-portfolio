"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Copy, Check } from "lucide-react";
import { site } from "@/lib/site";

/**
 * Email contact card: the address is a mailto link (for people with a mail app)
 * plus a copy-to-clipboard button (for people without one).
 */
export function EmailCard() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      // Fallback for older browsers / non-secure contexts
      const ta = document.createElement("textarea");
      ta.value = site.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        /* no-op */
      }
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="group flex items-center gap-4 rounded-card border border-border bg-panel p-5 shadow-card transition-all hover:border-emerald/60">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-chip bg-emerald text-cream shadow-glow-green">
        <Mail className="h-5 w-5" />
      </span>

      <a href={`mailto:${site.email}`} className="min-w-0 flex-1">
        <span className="block font-mono text-[0.72rem] uppercase tracking-wider text-mint">
          Email
        </span>
        <span className="block truncate text-[0.95rem] text-cream transition-colors group-hover:text-mint">
          {site.email}
        </span>
      </a>

      <div className="relative shrink-0">
        <AnimatePresence>
          {copied && (
            <motion.span
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              className="pointer-events-none absolute -top-8 right-0 rounded-md border border-emerald/40 bg-panel-2 px-2 py-1 font-mono text-[0.65rem] text-emerald shadow-glow-green"
            >
              Copied!
            </motion.span>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={copy}
          aria-label="Copy email address"
          className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-emerald hover:text-emerald"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="check"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.15 }}
              >
                <Check className="h-4 w-4 text-emerald" />
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.15 }}
              >
                <Copy className="h-4 w-4" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
}
