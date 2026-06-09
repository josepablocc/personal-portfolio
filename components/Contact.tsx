import { Mail, Linkedin, Github, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl scroll-mt-24 px-5 py-20 md:py-28">
      <Reveal>
        <p className="eyebrow mb-3">06 / Contact</p>
        <h2 className="font-mono text-[1.75rem] font-bold leading-[1.2] tracking-[-0.02em] text-cream md:text-[2.1rem]">
          Let&apos;s build something
        </h2>
        <p className="mt-4 max-w-2xl text-[1.0625rem] text-muted">
          Open to platform, backend, cloud, and DevOps opportunities.
          The fastest way to reach me is below.
        </p>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <ContactLink
            icon={<Mail className="h-5 w-5" />}
            label="Email"
            value={site.email}
            href={`mailto:${site.email}`}
          />
          <ContactLink
            icon={<Linkedin className="h-5 w-5" />}
            label="LinkedIn"
            value="/in/josepablocamacho"
            href={site.links.linkedin}
            external
          />
          <ContactLink
            icon={<Github className="h-5 w-5" />}
            label="GitHub"
            value={site.links.github.replace("https://github.com/", "@")}
            href={site.links.github}
            external
          />
          <div className="flex items-center gap-4 rounded-card border border-border bg-panel/50 p-5 text-muted">
            <span className="grid h-11 w-11 place-items-center rounded-chip bg-panel-2 text-emerald ring-1 ring-border">
              <MapPin className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-[0.72rem] uppercase tracking-wider text-mint">
                Location
              </span>
              <span className="block text-[0.95rem] text-cream">{site.location}</span>
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function ContactLink({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group flex items-center gap-4 rounded-card border border-border bg-panel p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-emerald/60"
    >
      <span className="grid h-11 w-11 place-items-center rounded-chip bg-emerald text-cream shadow-glow-green">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[0.72rem] uppercase tracking-wider text-mint">
          {label}
        </span>
        <span className="block truncate text-[0.95rem] text-cream group-hover:text-mint">
          {value}
        </span>
      </span>
    </a>
  );
}
