"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

/**
 * Back-to-top button (bottom-right). Only appears once the About section has
 * scrolled into view (i.e. we're at About or lower) — in the hero the page
 * already shows its own "About me" down cue.
 */
export function ScrollButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const about = document.getElementById("about");
      const trigger = about
        ? about.getBoundingClientRect().top <= window.innerHeight * 0.5
        : window.scrollY > window.innerHeight * 0.85;
      setShow(trigger);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          whileHover={{ y: -2 }}
          className="fixed bottom-5 right-5 z-50 grid h-11 w-11 place-items-center rounded-full border border-border bg-panel/80 text-emerald shadow-glow-green backdrop-blur-sm transition-colors hover:border-emerald hover:text-mint"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
