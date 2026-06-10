/**
 * Single source of truth for all portfolio content & links.
 * Edit copy here without touching component JSX.
 */

export const site = {
  name: "Jose Pablo Camacho Cerdas",
  shortName: "Jose Pablo Camacho",
  initials: "JP",
  // Broad headline role (covers platform + backend audiences).
  role: "Platform & Backend Engineer",
  roleLine: "Software Platform Engineer · Backend · Cloud & DevOps",
  tagline: "cloud-native platforms, built for developers",
  location: "San José, Costa Rica",
  availability: "Open to opportunities",

  // Primary contact lives on the .dev domain (set up after deploy).
  // Gmail kept as a secondary/fallback.
  email: "contactme@josecamacho.dev",
  emailFallback: "josepablocc543@gmail.com",

  links: {
    linkedin: "https://linkedin.com/in/josepablocamacho",
    github: "https://github.com/josepablocc",
    // Optional: drop a PDF in /public and point here, or leave "" to hide the button.
    resume: "",
  },

  // Hero rotating sub-roles (mono ticker)
  roles: [
    "Backend Software Engineer",
    "Cloud Platform Engineer",
    "DevOps Engineer",
  ],

  metrics: [
    { value: "5+", label: "Years building platforms" },
    { value: "1,000+", label: "Internal apps supported" },
    { value: "4", label: "Public clouds" },
  ],
} as const;

export const about = {
  paragraphs: [
    "I'm a Software Platform & Backend Engineer with 5+ years building and operating cloud-native, self-service platforms across AWS, Azure, GCP, and OCI — platforms that have served 1,000+ customers and supported 1,000+ internal applications. The backend services I've built are engineered to handle up to ~100,000 onboarding records per customer.",
    "At Sysdig I build cloud-native microservices on Kubernetes — resilient inter-service communication over REST, gRPC, and NATS in event-driven architectures — programming in Go and Python with SOLID design and GitOps/CI/CD delivery. Before that, at Cargill, I helped build an internal developer platform that let 1,000+ applications deploy themselves on automated cloud infrastructure.",
    "I own incident response end to end (triage → root-cause analysis), instrument systems with Datadog, Prometheus, and Grafana, and lead cross-team initiatives with a product mindset focused on developer experience and secure-by-default patterns.",
  ],
  facts: [
    {
      label: "Experience",
      value: "5+ years · Platform, Backend & Cloud — Sysdig, Cargill",
    },
    { label: "Location", value: "San José, Costa Rica" },
    {
      label: "Education",
      value: "B.Sc. Electrical Engineering — Computer Engineering emphasis · UCR",
    },
    {
      label: "Languages",
      value: "Spanish (native) · English (fluent) · Portuguese (conversational)",
    },
  ],
};

export type SkillGroup = {
  title: string;
  icon: "server" | "cloud" | "activity";
  blurb: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Backend & Languages",
    icon: "server",
    blurb: "Resilient, well-tested services with clean APIs and event-driven communication.",
    items: [
      "Python",
      "Go",
      "SQL",
      "TypeScript",
      "Bash",
      "REST APIs",
      "gRPC",
      "NATS",
      "Event-driven architecture",
      "MongoDB",
      "Relational DBs",
    ],
  },
  {
    title: "Cloud & Platform",
    icon: "cloud",
    blurb: "Self-service platforms and infrastructure-as-code across four major clouds.",
    items: [
      "AWS",
      "Azure",
      "GCP",
      "OCI",
      "Kubernetes (EKS)",
      "Helm",
      "Terraform",
      "Custom providers",
      "Ansible",
    ],
  },
  {
    title: "DevOps & Observability",
    icon: "activity",
    blurb: "Delivery pipelines, monitoring, and incident response that keep systems healthy.",
    items: [
      "GitHub Actions",
      "Jenkins",
      "GitOps",
      "Datadog",
      "Prometheus",
      "Grafana",
      "HashiCorp Vault",
      "AWS SSM",
      "Docker",
      "Incident response / RCA",
    ],
  },
];

// Featured technologies shown as a monochrome logo grid (icon keys map in TechStack.tsx).
export type Tech = { name: string; icon: string };

export const techStack: Tech[] = [
  // languages
  { name: "Go", icon: "go" },
  { name: "Python", icon: "python" },
  { name: "TypeScript", icon: "typescript" },
  { name: "SQL", icon: "sql" },
  { name: "Bash", icon: "bash" },
  // clouds
  { name: "AWS", icon: "aws" },
  { name: "Azure", icon: "azure" },
  { name: "GCP", icon: "gcp" },
  { name: "OCI", icon: "oci" },
  // orchestration & IaC
  { name: "Kubernetes", icon: "kubernetes" },
  { name: "Helm", icon: "helm" },
  { name: "Terraform", icon: "terraform" },
  { name: "Ansible", icon: "ansible" },
  { name: "Docker", icon: "docker" },
  // delivery
  { name: "GitHub Actions", icon: "githubactions" },
  { name: "Jenkins", icon: "jenkins" },
  { name: "Git", icon: "git" },
  // observability
  { name: "Datadog", icon: "datadog" },
  { name: "Prometheus", icon: "prometheus" },
  { name: "Grafana", icon: "grafana" },
  // data & messaging
  { name: "NATS", icon: "nats" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "Vault", icon: "vault" },
  { name: "Linux", icon: "linux" },
  { name: "React", icon: "react" },
];

export type Project = {
  name: string;
  org?: string;
  kind: "Work" | "Personal";
  year: string;
  description: string;
  stack: string[];
  link?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    name: "Internal Onboarding Platform",
    org: "Sysdig",
    kind: "Work",
    year: "2024 — 2026",
    description:
      "A self-service platform that automates customer & account onboarding across AWS, Azure, GCP, and OCI. Built cloud-native microservices on Kubernetes communicating over REST/gRPC and NATS in an event-driven architecture supporting 100,000+ accounts, with observability through Datadog, Prometheus, and Grafana.",
    stack: ["Go", "Python", "Kubernetes", "gRPC", "NATS", "Terraform", "Datadog"],
    link: "https://sysdig.com",
    linkLabel: "sysdig.com",
  },
  {
    name: "Internal Cloud Platform",
    org: "Cargill",
    kind: "Work",
    year: "2021 — 2024",
    description:
      "A platform written in Go that supported self-service deployment for 1,000+ applications — both web apps and static websites. It provisioned automated infrastructure (S3, RDS, Lambda, cache, Elasticsearch) for quick, easy deployments using Terraform, AWS, and Kubernetes. I also built the UI that surfaced the platform's impact across the organization.",
    stack: ["Go", "Terraform", "AWS", "Kubernetes", "Lambda", "RDS", "Elasticsearch", "React"],
    link: "https://www.cargill.com",
    linkLabel: "cargill.com",
  },
  {
    name: "UCR PAA Web Application",
    kind: "Personal",
    year: "2021",
    description:
      "A web app helping high-school students prepare for the University of Costa Rica PAA admissions test, built on the MERN stack.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    name: "This Portfolio",
    kind: "Personal",
    year: "2026",
    description:
      "The site you're looking at — a single-page portfolio with a green-black, terminal-inspired design system, scroll animations, and a live Costa Rica timezone widget.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    link: "https://josecamacho.dev",
    linkLabel: "josecamacho.dev",
  },
];

export type Learning = { name: string; why: string };

export const learning: Learning[] = [
  {
    name: "System Design",
    why: "Designing for scale, resilience, and clean trade-offs — the backbone of great platforms.",
  },
  {
    name: "Rust",
    why: "Memory-safe systems programming for high-performance platform and infrastructure tooling.",
  },
  {
    name: "Observability & Monitoring",
    why: "Going deeper on metrics, tracing, and SLOs to detect and resolve issues before users feel them.",
  },
  {
    name: "In-depth Cloud Services",
    why: "Mastering advanced AWS, Azure, GCP & OCI services — networking, security, and cost — to build better cloud-native systems.",
  },
];

// Costa Rica is CST (UTC−6) year-round — no daylight saving.
export const timezones = [
  { city: "Costa Rica", tz: "America/Costa_Rica", note: "My time (CST, no DST)" },
  { city: "US Central", tz: "America/Chicago", note: "Same hours (½ year)" },
  { city: "US Eastern", tz: "America/New_York", note: "+1 / +2 hours" },
  { city: "US Mountain", tz: "America/Denver", note: "−1 / 0 hours" },
  { city: "US Pacific", tz: "America/Los_Angeles", note: "−2 / −1 hours" },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
