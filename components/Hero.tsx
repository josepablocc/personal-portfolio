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
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pt-20"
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

      <motion.div
        className="mx-auto w-full max-w-5xl"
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
          className="mt-6 max-w-3xl text-[2.75rem] font-extrabold leading-[1.05] tracking-[-0.02em] text-cream sm:text-[3.5rem] md:text-[4.25rem]"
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
          and OCI — serving 10,000+ customers and 1,000+ internal apps. I care about
          developer experience, observability, and secure-by-default systems.
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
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

        <motion.div variants={item} className="mt-7 flex items-center gap-4">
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

      {/* Soft scroll-down cue to the About section (hidden on small screens to
          avoid overlapping the stacked CTAs/socials on phones) */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted transition-colors hover:text-mint sm:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <motion.span
          className="flex flex-col items-center gap-1"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="font-mono text-[0.7rem] uppercase tracking-widest">About me</span>
          <ArrowDown className="h-5 w-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
