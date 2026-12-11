// All the text on the site lives here. Edit this file to update your portfolio.
import type { IconName } from "@/components/Icons";

export type Profile = {
  /** Short name, used in the nav, footer and photo card. */
  name: string;
  /** Full name, shown as the big heading at the top of the page. */
  fullName: string;
  /** The line under your name: your role and what you build. */
  headline: string;
  /** The paragraph under the headline. */
  intro: string;
  location: string;
  github: string;
  linkedin: string;
  email: string;
  /** Phone number with country code, e.g. "+60 12-345 6789". Also used for the WhatsApp link. Leave empty to hide. */
  phone?: string;
  availability: string;
  /** Put a photo in /public (e.g. /public/me.jpg) and set this to "/me.jpg". */
  photo?: string;
  /** The two floating labels on the photo card. */
  heroTags: [string, string];
};

export type Project = {
  category: string;
  title: string;
  description: string;
  tags: string[];
  link: { label: string; href: string };
  /** Optional live website URL, shown as a second button after the GitHub link. */
  live?: string;
  preview: "rates" | "agent";
  /** Optional screenshot in /public (e.g. "/projects/po-tracker.webp"). Shown instead of the built-in preview. */
  image?: string;
  /** Text in the preview window's title bar. Defaults to one based on `preview`. */
  previewTitle?: string;
  previewCaption: string;
  details: string[];
  /** Set to true to keep a project in this file without showing it on the site. */
  hidden?: boolean;
};

export type Cert = {
  /** Which tab the cert appears under; must match a name in certIssuers. */
  issuer: string;
  badge: string;
  done: boolean;
  title: string;
  text: string;
  /** Link to the credential (e.g. your freeCodeCamp certificate page). Leave empty to hide the link. */
  credential?: string;
  /** Issuer logo in /public, e.g. "/logos/freecodecamp.svg". */
  logo?: string;
  /** Show the logo on a dark tile (for light-coloured logos). */
  logoDark?: boolean;
};

export type Job = {
  initial: string;
  /** Company logo in /public, e.g. "/logos/carsem.png". Falls back to the initial. */
  logo?: string;
  title: string;
  date: string;
  company: string;
  summary: string;
  points: string[];
};

export type School = {
  name: string;
  /** Short text shown in the logo tile when there is no logo, e.g. "KMPP". */
  initial: string;
  /** Logo in /public, e.g. "/logos/uitm.png". */
  logo?: string;
  date: string;
  program: string;
  note: string;
};

export type Skill = {
  name: string;
  /** Logo in /public, e.g. "/logos/skills/react.svg". */
  logo?: string;
  /** A built-in icon, for skills without a brand logo. */
  icon?: IconName;
  /** Show the logo on a dark tile (for light-coloured logos). */
  logoDark?: boolean;
};

export type SkillGroup = { icon: IconName; title: string; blurb: string; items: Skill[] };

export const profile: Profile = {
  name: "Wafiy",
  fullName: "Ahmad Wafiy",
  headline: "Web developer and AI agent developer building internal tools, web apps and LLM agents.",
  intro:
    "Computer Science (Multimedia Computing) student at UiTM. During my internship at Carsem I turned two manual processes into shipped software: a shipping-rate portal and a purchase-order tracker for its shipping and purchasing teams.",
  location: "Malaysia",
  github: "https://github.com/ahmdwfiyyy",
  linkedin: "https://www.linkedin.com/in/ahmadwafiykholed/",
  email: "ahmadwafa041025@gmail.com",
  phone: "+60 13-542 6640",
  availability: "Open to web developer and AI engineer roles from 1 February 2027.",
  photo: "/me.webp",
  heroTags: ["Web development", "AI agents"],
};

export type About = {
  /** The big statement at the top of the section. */
  heading: string;
  paragraph: string;
  /** "At a glance" rows on the left. */
  glance: { icon: IconName; label: string; value: string }[];
  /** The three cards under the paragraph. */
  focus: { icon: IconName; title: string; text: string }[];
};

export const about: About = {
  heading: "I build software for the people who run the work, not just the people who see it.",
  paragraph:
    "I'm a Computer Science (Multimedia Computing) student at UiTM, on the Dean's List. During my internship at Carsem I built two tools for its shipping and purchasing teams: a portal that compares courier rates from DHL, FedEx and UPS, and a tracker that follows every purchase order from issue to delivery. Now I'm learning to build LLM agents that plan and call tools, and I'm looking for a web or AI engineering role from February 2027.",
  glance: [
    { icon: "pin", label: "Based in", value: "Malaysia" },
    { icon: "cap", label: "Degree", value: "UiTM, BSc (Hons.) Computer Science, Multimedia Computing" },
    { icon: "briefcase", label: "Internship", value: "Carsem, Software Development Intern" },
    { icon: "code", label: "Focus", value: "Full-stack web and AI agents" },
  ],
  focus: [
    {
      icon: "box",
      title: "Internal tools",
      text: "Dashboards and workflows for real teams, built with React, FastAPI and PostgreSQL, with access rules for each role.",
    },
    {
      icon: "spark",
      title: "AI agents",
      text: "LLM agents that reason and call tools, through the Hugging Face AI Agents Course and the Model Context Protocol.",
    },
    {
      icon: "api",
      title: "Shipping it",
      text: "Docker for company servers, plus live demos on Vercel and Neon that reset daily so anyone can try them.",
    },
  ],
};

export const projects: Project[] = [
  {
    category: "Web application / Internship",
    title: "Reindeers PO Tracker",
    description:
      "Tracks purchase orders from issue to delivery between Purchasing, Receiving and vendors, flagging overdue orders and damaged or missing goods along the way.",
    tags: ["React", "TypeScript", "Tailwind", "FastAPI", "PostgreSQL", "Docker"],
    link: { label: "GitHub", href: "https://github.com/ahmdwfiyyy/REINDEERS_PO_TRACKER" },
    live: "https://reindeers-po-tracking.vercel.app/",
    preview: "rates",
    image: "/projects/po-tracker.webp",
    previewTitle: "po-tracker · dashboard",
    previewCaption: "Rebuilt with demo data. The original is internal to Carsem.",
    details: [
      "FastAPI, SQLAlchemy and Alembic backend on PostgreSQL, with a React, TypeScript and Tailwind frontend, run together with Docker Compose.",
      "Three roles (Purchasing, Receiving and Vendor), each seeing only their own data, with access enforced on the backend.",
      "PO status worked out automatically from what was shipped and received: Issued, Preparing, On the way, Partially delivered, Delivered.",
      "Tablet-friendly receiving form that flags short, extra, wrong or damaged goods, with photos sent to Purchasing as discrepancies.",
      "In-app notifications and a background check that alerts on overdue POs and shipments.",
      "Live demo on Vercel with a Neon Postgres database, reset daily so visitors can try each role.",
    ],
  },
  {
    category: "Web application / Internship",
    title: "Reindeers Shipping Portal",
    description:
      "Compares international courier rates from DHL, FedEx and UPS in one place, so office staff can choose the cheapest option for every shipment.",
    tags: ["React", "Vite", "FastAPI", "Python", "Docker"],
    link: { label: "GitHub", href: "https://github.com/ahmdwfiyyy/REINDEERS_SHIPPING_PORTAL" },
    live: "https://reindeers-shipping-portal.vercel.app/",
    preview: "rates",
    image: "/projects/shipping-portal.webp",
    previewCaption: "Rebuilt with demo data. The original is internal to Carsem.",
    details: [
      "FastAPI backend and React (Vite) frontend, run together with Docker Compose.",
      "Courier rate cards stored in an Excel workbook so staff can update prices without code.",
      "Password-protected admin page for uploading new rate cards.",
      "Built for a small team of daily users at Carsem.",
    ],
  },
  {
    hidden: true, // Hidden until the agent project is built.
    category: "AI / Learning project",
    title: "AI Agents with Hugging Face",
    description:
      "Building LLM agents that plan, call tools and answer questions, as part of the Hugging Face AI Agents Course.",
    tags: ["Python", "LLM agents", "Tool calling", "Hugging Face"],
    link: { label: "GitHub", href: "https://github.com/ahmdwfiyyy" },
    preview: "agent",
    previewCaption: "Concept preview · in progress",
    details: [
      "Working toward the course certificate with 2–3 hours of practice a day.",
      "Replace this with your own agent project once it's built.",
    ],
  },
];

export const certs: Cert[] = [
  {
    issuer: "freeCodeCamp",
    badge: "Completed · Nov 2026",
    done: true,
    title: "freeCodeCamp Frontend Development Libraries Certification",
    logo: "/logos/freecodecamp.svg",
    text: "React, Redux, Sass and Bootstrap for building interactive UIs, the base for my React frontends.",
    credential: "https://www.freecodecamp.org/certification/ahmdwfiyyy/front-end-development-libraries-v9",
  },
  {
    issuer: "freeCodeCamp",
    badge: "Completed · Nov 2026",
    done: true,
    title: "freeCodeCamp Python Certification",
    logo: "/logos/freecodecamp.svg",
    text: "Python fundamentals and problem solving, the base for my FastAPI work.",
    credential: "https://www.freecodecamp.org/certification/ahmdwfiyyy/python-v9",
  },
  {
    issuer: "freeCodeCamp",
    badge: "Completed · Dec 2026",
    done: true,
    title: "freeCodeCamp JavaScript Certification",
    logo: "/logos/freecodecamp.svg",
    text: "JavaScript fundamentals, data structures and algorithms, the core language behind my web work.",
    credential: "https://www.freecodecamp.org/certification/ahmdwfiyyy/javascript-v9",
  },
  {
    issuer: "Claude Academy",
    badge: "Completed · Nov 2026",
    done: true,
    title: "Claude Academy: Model Context Protocol: Advanced Topics",
    logo: "/logos/claude.svg",
    text: "Building MCP servers and clients beyond the basics: sampling, notifications, roots and transports for connecting LLMs to tools.",
    credential: "https://academy.claude.com/verify/21c8a454073f925de7538acc7dcd8656",
  },
  {
    issuer: "Hugging Face",
    badge: "In progress",
    done: false,
    title: "Hugging Face AI Agents Course",
    logo: "/logos/huggingface.svg",
    logoDark: true,
    text: "How LLM agents reason, use tools and act.",
    credential: "", // TODO: paste your credential URL
  },
];

/** Tabs in the Certifications section, in order. */
export const certIssuers: { name: string; logo: string; logoDark?: boolean; blurb: string }[] = [
  { name: "freeCodeCamp", logo: "/logos/freecodecamp.svg", blurb: "Project-based certifications in Python, JavaScript and frontend libraries." },
  { name: "Claude Academy", logo: "/logos/claude.svg", blurb: "Anthropic's courses on building with Claude and the Model Context Protocol." },
  { name: "Hugging Face", logo: "/logos/huggingface.svg", logoDark: true, blurb: "The AI Agents Course: how LLM agents reason, use tools and act." },
];

export const experience: Job[] = [
  {
    initial: "C",
    logo: "/logos/carsem.png",
    title: "Software Development Intern",
    date: "Sep–Dec 2026 · Internship",
    company: "Carsem (M) Sdn. Bhd.",
    summary: "Built two internal web tools for the shipping and purchasing teams.",
    points: [
      "Designed and built a shipping portal end to end, turning DHL, FedEx and UPS quotations into one comparable rate format.",
      "Built a PO tracker used by Purchasing, Receiving and vendors, with role-based access, automatic PO status and discrepancy reports.",
      "Built both with React and FastAPI, containerised with Docker so they can run on company servers.",
    ],
  },
];

export const education: School[] = [
  {
    name: "Universiti Teknologi MARA (UiTM)",
    initial: "UiTM",
    logo: "/logos/uitm.png",
    date: "2023 – 2026",
    program: "Bachelor of Computer Science (Hons.) Multimedia Computing",
    note: "CGPA 3.54 · Dean's List, Semesters 2–5",
  },
  {
    name: "Penang Matriculation College (KMPP)",
    initial: "KMPP",
    logo: "/logos/kmpp.png",
    date: "2022 - 2023",
    program: "Physical Science",
    note: "CGPA 3.50",
  },
];

export const skills: SkillGroup[] = [
  {
    icon: "code",
    title: "Frontend",
    blurb: "Typed React interfaces, from internal dashboards to this site.",
    items: [
      { name: "React", logo: "/logos/skills/react.svg" },
      { name: "Next.js", logo: "/logos/skills/nextdotjs.svg" },
      { name: "TypeScript", logo: "/logos/skills/typescript.svg" },
      { name: "JavaScript", logo: "/logos/skills/javascript.svg" },
      { name: "Tailwind CSS", logo: "/logos/skills/tailwindcss.svg" },
      { name: "HTML & CSS", logo: "/logos/skills/html5.svg" },
    ],
  },
  {
    icon: "box",
    title: "Backend & delivery",
    blurb: "APIs, databases and containers that keep the tools running.",
    items: [
      { name: "Python", logo: "/logos/skills/python.svg" },
      { name: "FastAPI", logo: "/logos/skills/fastapi.svg" },
      { name: "SQLAlchemy", logo: "/logos/skills/sqlalchemy.svg" },
      { name: "PostgreSQL", logo: "/logos/skills/postgresql.svg" },
      { name: "Node.js", logo: "/logos/skills/nodedotjs.svg" },
      { name: "Docker", logo: "/logos/skills/docker.svg" },
      { name: "Git / GitHub", logo: "/logos/skills/git.svg" },
      { name: "REST APIs", icon: "api" },
    ],
  },
  {
    icon: "spark",
    title: "AI & tools",
    blurb: "LLM agents that plan, call tools and connect to real systems.",
    items: [
      { name: "LLM agents", icon: "bot" },
      { name: "Tool calling", icon: "tool" },
      { name: "Model Context Protocol", logo: "/logos/skills/modelcontextprotocol.svg" },
      { name: "Hugging Face", logo: "/logos/skills/huggingface.svg", logoDark: true },
    ],
  },
];
