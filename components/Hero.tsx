"use client";

import { motion } from "framer-motion";
import { ArrowDown, MessageCircle, FileText, Linkedin, Github } from "lucide-react";
import { site } from "@/lib/site";
import { RoleTicker } from "@/components/RoleTicker";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-6 pt-20 sm:pb-8 sm:pt-24"
    >
      {/* Hero-specific stronger glows (STYLE.md §5), slowly drifting */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 animate-glow-drift"
        style={{
          backgroundImage:
            "radial-gradient(circle at 14% 22%, rgba(40,160,86,0.22), transparent 42%), radial-gradient(circle at 92% 90%, rgba(76,181,135,0.15), transparent 40%)",
        }}
      />

      <div className="mx-auto flex w-full max-w-5xl flex-1 items-center">
      <motion.div
        className="w-full"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p variants={item} className="eyebrow mb-5">
          Based in {site.location}
        </motion.p>

        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2 rounded-chip border border-border bg-panel/70 px-3 py-1.5 font-mono text-xs text-muted backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
            </span>
            <span className="text-emerald">{site.availability}</span>
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-5 max-w-3xl text-[2.35rem] font-extrabold leading-[1.05] tracking-[-0.02em] text-cream sm:mt-6 sm:text-[3.5rem] md:text-[4.25rem]"
        >
          Hi, I&apos;m <span className="text-emerald">Jose Pablo</span>.
        </motion.h1>

        <motion.div variants={item} className="mt-5">
          <RoleTicker />
        </motion.div>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-muted md:text-lg"
        >
          I build and operate cloud-native, self-service platforms across AWS, Azure, GCP,
          and OCI. I care about developer experience, observability, and secure-by-default
          systems.
        </motion.p>

        <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-[10px] bg-emerald px-5 py-3 font-mono text-sm font-semibold text-cream shadow-glow-green transition-transform hover:-translate-y-0.5"
          >
            View my work <ArrowDown className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-[10px] border border-border px-5 py-3 font-mono text-sm font-semibold text-cream transition-colors hover:border-emerald hover:text-emerald"
          >
            <MessageCircle className="h-4 w-4" /> Get in touch
          </a>
          {site.links.resume ? (
            <a
              href={site.links.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-[10px] border border-border px-5 py-3 font-semibold text-cream transition-colors hover:border-emerald hover:text-mint"
            >
              <FileText className="h-4 w-4" /> Résumé
            </a>
          ) : null}
        </motion.div>

        <motion.div variants={item} className="mt-5 flex items-center gap-4 sm:mt-7">
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-muted transition-colors hover:text-mint"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-muted transition-colors hover:text-mint"
          >
            <Github className="h-5 w-5" />
          </a>
        </motion.div>
      </motion.div>
      </div>

      {/* About me scroll cue — in normal flow (below the content) so it stays
          responsive and never overlaps the CTAs/socials on phones. */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="mx-auto mt-4 flex shrink-0 flex-col items-center gap-1 text-muted transition-colors hover:text-mint sm:mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <motion.span
          className="flex flex-col items-center gap-1"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="font-mono text-[0.65rem] uppercase tracking-widest sm:text-[0.7rem]">
            About me
          </span>
          <ArrowDown className="h-5 w-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
