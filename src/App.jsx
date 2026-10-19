import React, { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import "./App.css";

const skills = {
  Frontend: ["React", "TypeScript", "JavaScript", "Next.js", "Angular", "HTML", "CSS"],
  Backend: ["Node.js", "Python", "FastAPI", "PHP", "Drupal", "REST APIs"],
  Mobile: ["React Native", "Swift", "SwiftUI", "SwiftData", "WidgetKit"],
  Databases: ["PostgreSQL", "MySQL", "SQLite", "Redis"],
  "Cloud & Delivery": ["AWS", "GCP", "Docker", "Git", "GitHub Actions", "CI/CD"],
  "Quality & AI": ["Jest", "React Testing Library", "Pytest", "Lighthouse", "Accessibility", "SEO", "GitHub Copilot", "Cursor", "AI integration"],
};

const projects = [
  {
    title: "Cactus Production Platforms",
    category: "Commercial Experience · Case Study",
    role: "Frontend development · Full-stack contributions · Mentoring",
    description:
      "Contributed to six production web platforms and three mobile applications, including Researcher.life, R Discovery, Editage Insights, R Upskill and Paperpal.",
    impact:
      "Built interfaces and API-connected features, improved performance, accessibility and SEO, and supported releases and ongoing maintenance.",
    tech: ["React", "Angular", "TypeScript", "React Native", "Drupal", "PHP"],
    href: "https://github.com/omkarlad008/cactus-projects-showcase",
    cta: "View case study",
  },
  {
    title: "AI Mily Health",
    category: "Healthcare AI · RMIT Industry Project",
    role: "Frontend lead · Scrum Master for Sprint 4",
    description:
      "Led frontend UI delivery for a healthcare AI interpreter platform, translating designs and client feedback into responsive interfaces for clinicians and patients.",
    impact:
      "Implemented translation and transcription UI states, API-connected flows and loading feedback, with browser validation and Agile team delivery.",
    tech: ["React", "JavaScript", "WebSockets", "Vertex AI", "Gemini API"],
    href: "https://github.com/omkarlad008/ai-mily-case-study",
    cta: "View case study",
  },
  {
    title: "Pathmate",
    category: "iOS App · Product Prototype",
    role: "iOS development",
    description:
      "Built an iOS student journey planner with guided stages, checklists and planning tools to help international students organise life in Australia.",
    impact:
      "Connected university search to the OpenAlex API, used SwiftData for local persistence, and explored widget support for everyday planning.",
    tech: ["SwiftUI", "SwiftData", "REST APIs", "WidgetKit"],
    href: "https://github.com/omkarlad008/pathmate-ios",
    cta: "View source",
  },
  {
    title: "Secure FastAPI Library System",
    category: "Backend Development · Academic Project",
    role: "Backend development · Authentication flows",
    description:
      "Built a Python/FastAPI web application demonstrating authentication, OTP verification, password reset and role-based access to library resources.",
    impact:
      "Connected browser-based forms to backend routes and SQLite, with protected workflows and tests for application behaviour.",
    tech: ["Python", "FastAPI", "JavaScript", "HTML/CSS", "SQLite", "JWT"],
    href: "https://github.com/omkarlad008/secure-fastapi-library-system",
    cta: "View source",
  },
  {
    title: "PerfPulse AI",
    category: "Web Performance · Ongoing Project",
    status: "Work in progress",
    role: "Full-stack development",
    description:
      "Developing a web performance monitoring tool to help teams investigate Core Web Vitals, JavaScript errors and user experience issues.",
    impactLabel: "Project scope",
    impact:
      "JavaScript SDK, ingestion API, performance dashboard and AI-assisted diagnostics for investigating loading issues and frontend errors.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "PostgreSQL", "Redis", "LLM APIs"],
    href: "#contact",
    cta: "Discuss PerfPulse AI",
  },
];

const highlights = ["React", "TypeScript", "Node.js", "Python", "React Native"];

const heroStats = [
  { value: "6+", label: "Years of commercial experience" },
  { value: "6", label: "Production web platforms" },
  { value: "3", label: "Mobile applications" },
  { value: "2×", label: "Technology Champion of the Quarter" },
  { value: "3.4/4", label: "RMIT Master of IT · GPA", wide: true },
];

const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const timeline = [
  {
    period: "Sep 2017 — Jan 2024",
    title: "Software Developer · Cactus Communications",
    text: "Developed and maintained customer-facing web and mobile applications, with a strong frontend focus and practical backend contributions.",
    details: [
      "Delivered features across six production web platforms and three mobile applications, from implementation and API integration to testing, releases and production support.",
      "Improved performance, accessibility and SEO; investigated cross-browser issues and supported Docker, CI/CD and deployment workflows.",
      "Mentored three junior developers, conducted code reviews and collaborated with design, product, QA and backend teams.",
    ],
    recognition: "2× Technology Champion of the Quarter",
  },
  {
    period: "2024 — 2025",
    title: "Master of Information Technology · RMIT University",
    text: "GPA: 3.4/4. Applied software engineering, cloud, AI and mobile development through team projects including AI Mily, Pathmate and the FastAPI Library System.",
  },
  {
    period: "2013 — 2017",
    title: "Bachelor of Technology in IT · Mumbai University",
    text: "K. J. Somaiya College of Engineering. Built foundations in programming, software engineering, databases, web development and computer networks.",
  },
];

const valuePoints = [
  "Performance & SEO: investigate Core Web Vitals with Lighthouse, PageSpeed Insights and GTmetrix, then improve loading, images and frontend assets.",
  "Debugging: traced an iPhone/Safari navigation issue to Drupal, researched a community patch and adapted it to resolve the production bug.",
  "AI-assisted development: use Copilot and Cursor for planning, implementation, debugging, tests and documentation, reviewing outputs for quality and security.",
  "End-to-end delivery: connect interfaces, APIs and databases, and contribute through testing, CI/CD, deployment and ongoing maintenance.",
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6 },
};

const siteMeta = {
  title: "Omkar Lad | Full Stack Developer · React & TypeScript",
  description:
    "Full Stack Developer with 6+ years of commercial experience. Strong React and TypeScript frontend skills, practical backend experience and AI-assisted delivery.",
  url: "https://omkarlad008.vercel.app",
  image: "https://omkarlad008.vercel.app/og-image.png",
  themeColor: "#050816",
};

function upsertMetaByName(name, content) {
  if (typeof document === "undefined") return;
  let meta = document.querySelector(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", name);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

function upsertMetaByProperty(property, content) {
  if (typeof document === "undefined") return;
  let meta = document.querySelector(`meta[property="${property}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("property", property);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

function upsertLink(rel, href) {
  if (typeof document === "undefined") return;
  let link = document.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", rel);
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function IconBase({ children, className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function MailIcon({ className }) {
  return (
    <IconBase className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 8l9 6 9-6" />
    </IconBase>
  );
}

function DownloadIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M12 4v10" />
      <path d="M8.5 10.5L12 14l3.5-3.5" />
      <path d="M5 19h14" />
    </IconBase>
  );
}

function ArrowRightIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </IconBase>
  );
}

function BriefcaseIcon({ className }) {
  return (
    <IconBase className={className}>
      <rect x="3" y="7" width="18" height="12" rx="2" />
      <path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2" />
      <path d="M3 11h18" />
    </IconBase>
  );
}

function GraduationCapIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M3 10l9-4 9 4-9 4-9-4z" />
      <path d="M7 12.5V16c0 1.2 2.2 2.5 5 2.5s5-1.3 5-2.5v-3.5" />
    </IconBase>
  );
}

function LayersIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M12 4l8 4-8 4-8-4 8-4z" />
      <path d="M4 12l8 4 8-4" />
      <path d="M4 16l8 4 8-4" />
    </IconBase>
  );
}

function MapPinIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M12 21s6-5.7 6-11a6 6 0 10-12 0c0 5.3 6 11 6 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </IconBase>
  );
}

function GithubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.49-1.11-1.49-.9-.63.07-.62.07-.62 1 .07 1.52 1.05 1.52 1.05.88 1.55 2.32 1.1 2.88.84.09-.66.35-1.1.63-1.35-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.32.1-2.74 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0112 6.84c.85 0 1.71.12 2.51.37 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.48.1 2.74.64.72 1.03 1.63 1.03 2.75 0 3.93-2.35 4.79-4.58 5.05.36.32.68.95.68 1.92 0 1.38-.01 2.49-.01 2.83 0 .27.18.59.69.49A10.23 10.23 0 0022 12.23C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M6.94 8.5H3.56V20h3.38V8.5zM5.25 3A1.97 1.97 0 003.28 5c0 1.09.88 1.97 1.95 1.97h.02c1.09 0 1.97-.88 1.97-1.97A1.96 1.96 0 005.27 3h-.02zM20.44 13.06c0-3.06-1.63-4.49-3.8-4.49-1.75 0-2.53.97-2.97 1.65V8.5h-3.38c.04 1.14 0 11.5 0 11.5h3.38v-6.42c0-.34.03-.68.13-.92.27-.68.87-1.38 1.88-1.38 1.33 0 1.86 1.04 1.86 2.57V20H20.44l-.01-6.94z" />
    </svg>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-300/80">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">{title}</h2>
      {description ? <p className="text-base leading-7 text-zinc-400 md:text-lg">{description}</p> : null}
    </div>
  );
}

function GlowOrb({ className }) {
  return <div className={`absolute rounded-full blur-3xl ${className}`} />;
}

function SectionDivider() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}

function SocialButton({ href = "#", label, icon, primary = false }) {
  const classes = primary
    ? "social-link w-full justify-start rounded-2xl bg-white px-5 text-slate-950 hover:bg-zinc-200"
    : "social-link w-full justify-start rounded-2xl border-white/15 bg-white/5 px-5 text-white hover:bg-white/10";

  const external = !href.startsWith("mailto:") && !href.startsWith("#");

  return (
    <Button asChild variant={primary ? "default" : "outline"} className={classes}>
      <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
        {icon}
        <span className="min-w-0 whitespace-normal break-words">{label}</span>
      </a>
    </Button>
  );
}

function MobileNav({ activeSection, onNavigate }) {
  return (
    <nav aria-label="Mobile navigation" className="border-t border-white/10 px-4 pb-3 pt-3 md:hidden">
      <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? "location" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${
                isActive
                  ? "bg-white text-slate-950 shadow-lg shadow-white/10"
                  : "border border-white/10 bg-white/[0.04] text-zinc-300"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function HeroVisual() {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className="relative mx-auto w-full max-w-[560px]"
      aria-labelledby="snapshot-heading"
    >
      <div className="absolute inset-0 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_30%,rgba(34,211,238,0.18),transparent_65%)] blur-2xl" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-[0_35px_100px_-25px_rgba(8,47,73,0.9)] backdrop-blur-2xl sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
          <div>
            <p id="snapshot-heading" className="text-[11px] uppercase tracking-[0.24em] text-cyan-200">Experience at a glance</p>
            <p className="mt-2 text-sm text-zinc-300">Production software. Team delivery. Continuous improvement.</p>
          </div>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-3">
          {heroStats.map((item) => (
            <div key={item.label} className={`rounded-2xl border border-white/10 p-4 sm:p-5 ${item.wide ? "col-span-2 bg-cyan-400/[0.07]" : "bg-white/[0.04]"}`}>
              <dt className="text-xs leading-5 text-zinc-300">{item.label}</dt>
              <dd className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{item.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex flex-wrap gap-2" aria-label="Core technologies">
          {highlights.map((item) => (
            <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-300">{item}</span>
          ))}
        </div>
      </div>
    </motion.aside>
  );
}

export default function OmkarPortfolioV1() {
  const [activeSection, setActiveSection] = useState("about");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (typeof document === "undefined") return;

    document.title = siteMeta.title;
    upsertMetaByName("description", siteMeta.description);
    upsertMetaByName("theme-color", siteMeta.themeColor);
    upsertMetaByProperty("og:type", "website");
    upsertMetaByProperty("og:title", siteMeta.title);
    upsertMetaByProperty("og:description", siteMeta.description);
    upsertMetaByProperty("og:url", siteMeta.url);
    upsertMetaByProperty("og:image", siteMeta.image);
    upsertMetaByName("twitter:card", "summary_large_image");
    upsertMetaByName("twitter:title", siteMeta.title);
    upsertMetaByName("twitter:description", siteMeta.description);
    upsertMetaByName("twitter:image", siteMeta.image);
    upsertLink("canonical", siteMeta.url);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined" || typeof window === "undefined") return;

    const sections = navItems.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return;

    let ticking = false;
    let frameId;

    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0;
      setScrollProgress(progress);
      const headerHeight = document.querySelector("header")?.getBoundingClientRect().height || 0;
      const marker = headerHeight + 48;
      const current = sections.filter((section) => section.getBoundingClientRect().top <= marker).at(-1);
      const atBottom = scrollTop > 0 && scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActiveSection(atBottom ? "contact" : current?.id || "about");
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      frameId = window.requestAnimationFrame(updateScrollProgress);
    };

    updateScrollProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleNavClick = (id) => {
    if (typeof document === "undefined") return;
    const section = document.getElementById(id);
    if (!section) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="portfolio min-h-screen bg-[#050816] text-white selection:bg-cyan-300 selection:text-slate-950">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <GlowOrb className="left-[-5rem] top-20 h-72 w-72 bg-cyan-500/15" />
        <GlowOrb className="right-[-4rem] top-[28rem] h-80 w-80 bg-blue-500/10" />
        <GlowOrb className="left-1/3 bottom-0 h-96 w-96 bg-violet-500/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_30%),linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent_20%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.08]" />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050816]/70 backdrop-blur-2xl">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 transition-[width] duration-200"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
              className="text-left transition hover:opacity-90"
            >
              <p className="text-sm font-semibold tracking-[0.24em] text-zinc-200">OMKAR LAD</p>
              <p className="text-xs text-zinc-400">Software Engineer</p>
            </button>

            <nav aria-label="Main navigation" className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`rounded-full px-4 py-2 text-sm transition ${
                      isActive
                        ? "bg-white text-slate-950 shadow-lg shadow-white/10"
                        : "text-zinc-300 hover:bg-white/[0.08] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <MobileNav activeSection={activeSection} onNavigate={handleNavClick} />
      </header>

      <main id="main-content" className="relative z-10">
        <section className="mx-auto flex min-h-[calc(100vh-73px)] max-w-7xl items-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8 xl:py-20">
          <div className="grid w-full gap-10 xl:grid-cols-[0.98fr_1.02fr] xl:items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6 sm:space-y-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                <MapPinIcon className="h-4 w-4 shrink-0" /> Australia · India · Remote opportunities
              </div>

              <div className="space-y-5">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-200">6+ years of commercial software development</p>
                <h1 className="max-w-3xl text-[2.65rem] font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-6xl xl:text-[3.6rem]">
                  Full-stack developer.<br />Strong frontend skills.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl">
                  I design, build, deploy, maintain and improve production applications. Strong React and TypeScript expertise, practical backend experience, and AI-assisted development across the full software lifecycle.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <Button asChild size="lg" className="w-full rounded-2xl bg-white px-6 text-slate-950 hover:bg-zinc-200 sm:w-auto">
                  <a href="#projects">
                    View Projects <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full rounded-2xl border-white/15 bg-white/5 px-6 text-white hover:bg-white/10 sm:w-auto">
                  <a href="https://drive.google.com/file/d/1yJJBxZ4oA8p6Z__pVrnL_mdlUygm48fw/view?usp=sharing" target="_blank" rel="noreferrer">
                    <DownloadIcon className="mr-2 h-4 w-4" /> Download Resume
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full rounded-2xl border-white/15 bg-white/5 px-6 text-white hover:bg-white/10 sm:w-auto">
                  <a href="https://github.com/omkarlad008/" target="_blank" rel="noreferrer">
                    <GithubIcon className="mr-2 h-4 w-4" /> GitHub
                  </a>
                </Button>
              </div>

            </motion.div>

            <HeroVisual />
          </div>
        </section>

        <SectionDivider />

        <section id="about" className="mx-auto max-w-7xl scroll-mt-36 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <motion.div {...fadeUp} className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <SectionHeading
              eyebrow="About"
              title="Frontend expertise. Full-stack capability."
              description="Software engineering experience built through production delivery, continuous learning and hands-on problem solving."
            />
            <div className="space-y-6 text-base leading-8 text-zinc-400 md:text-lg">
              <p>
                I’m a full-stack software engineer with 6+ years of commercial experience at Cactus Communications and a Master of Information Technology from RMIT University, Melbourne.
              </p>
              <p>
                My core strength is frontend development with React, TypeScript, JavaScript, Next.js and Angular. I also work across backend services, APIs, authentication, databases, testing, CI/CD and deployment, with mobile experience in React Native and SwiftUI.
              </p>
              <p>
                I enjoy investigating difficult bugs and improving performance, accessibility and SEO. I use AI as an engineering assistant and have project experience integrating AI services, while reviewing outputs for correctness, security and maintainability.
              </p>
            </div>
          </motion.div>
        </section>

        <SectionDivider />

        <section id="skills" className="mx-auto max-w-7xl scroll-mt-36 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <motion.div {...fadeUp} className="space-y-12">
            <SectionHeading
              eyebrow="Skills"
              title="Tools I use to build and deliver."
              description="Deep frontend experience, supported by practical backend, mobile, cloud and testing skills."
            />

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {Object.entries(skills).map(([category, items]) => (
                <Card key={category} className="rounded-[1.5rem] border-white/10 bg-white/[0.03] text-white backdrop-blur-xl">
                  <CardContent className="p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-2">
                        <LayersIcon className="h-4 w-4 text-cyan-300" />
                      </div>
                      <h3 className="text-xl font-semibold">{category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {items.map((item) => (
                        <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-zinc-300">
                          {item}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </section>

        <SectionDivider />

        <section id="projects" className="mx-auto max-w-7xl scroll-mt-36 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <motion.div {...fadeUp} className="space-y-12">
            <SectionHeading
              eyebrow="Projects"
              title="Production experience and hands-on projects."
              description="Commercial delivery, university projects and ongoing development, with my contribution explained for each."
            />

            <div className="grid gap-6 xl:grid-cols-2">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  className={project.status ? "xl:col-span-2" : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                >
                  <Card className="group h-full overflow-hidden rounded-[1.85rem] border-white/10 bg-white/[0.03] text-white transition duration-300 hover:-translate-y-1 hover:bg-white/[0.05]">
                    <CardContent className="flex h-full flex-col p-0">
                      <div className="border-b border-white/10 bg-[linear-gradient(135deg,rgba(34,211,238,0.12),rgba(255,255,255,0.03),rgba(59,130,246,0.08))] p-6">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <div className="mb-4 inline-flex w-fit rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-cyan-200">
                              {project.category}
                            </div>
                            <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
                            <p className="mt-3 text-sm leading-6 text-zinc-300">{project.role}</p>
                          </div>
                          {project.status ? <span className="shrink-0 rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1.5 text-xs text-amber-200">{project.status}</span> : null}
                        </div>
                      </div>

                      <div className="flex h-full flex-col p-6">
                        <p className="text-base leading-7 text-zinc-300">{project.description}</p>

                        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                          <p className="text-[11px] uppercase tracking-[0.22em] text-cyan-200">{project.impactLabel || "My contribution"}</p>
                          <p className="mt-2 text-sm leading-7 text-zinc-300">{project.impact}</p>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.tech.map((tech) => (
                            <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-zinc-300">
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                          <Button asChild className="w-full rounded-2xl bg-white text-slate-950 hover:bg-zinc-200 sm:w-auto">
                            <a href={project.href} target={project.href.startsWith("#") ? undefined : "_blank"} rel={project.href.startsWith("#") ? undefined : "noreferrer"} aria-label={`${project.cta}: ${project.title}`}>
                              {project.cta} <ArrowRightIcon className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                            </a>
                          </Button>
                          {!project.href.startsWith("#") ? <Button asChild variant="outline" className="w-full rounded-2xl border-white/15 bg-white/5 text-white hover:bg-white/10 sm:w-auto">
                            <a href="#contact">Discuss Project</a>
                          </Button> : null}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <SectionDivider />

        <section id="experience" className="mx-auto max-w-7xl scroll-mt-36 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <motion.div {...fadeUp} className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="Experience"
              title="Experience backed by delivery."
              description="Six years of commercial software development, followed by postgraduate study and applied projects at RMIT."
            />

            <div className="space-y-5">
              {timeline.map((item) => (
                <Card key={item.title} className="rounded-[1.5rem] border-white/10 bg-white/[0.03] text-white">
                  <CardContent className="p-6">
                    <p className="text-sm uppercase tracking-[0.22em] text-cyan-200">{item.period}</p>
                    <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 text-base leading-7 text-zinc-400">{item.text}</p>
                    {item.details ? <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-zinc-300">{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul> : null}
                    {item.recognition ? <p className="mt-5 rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-4 py-3 text-sm text-cyan-200">{item.recognition}</p> : null}
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </section>

        <SectionDivider />

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <motion.div {...fadeUp}>
            <Card className="overflow-hidden rounded-[2rem] border-white/10 bg-gradient-to-br from-cyan-400/10 via-white/[0.03] to-violet-500/10 text-white">
              <CardContent className="p-6 sm:p-8 md:p-10">
                <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-200">What I Bring</p>
                    <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                      Performance, debugging and end-to-end delivery.
                    </h2>
                  </div>
                  <div className="grid gap-3 text-sm leading-7 text-zinc-300 md:text-base">
                    {valuePoints.map((point) => (
                      <p key={point}>• {point}</p>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        <SectionDivider />

        <section id="contact" className="mx-auto max-w-7xl scroll-mt-36 px-4 pb-20 pt-8 sm:px-6 sm:pb-24 sm:pt-10 lg:px-8">
          <motion.div {...fadeUp}>
            <Card className="rounded-[2rem] border-white/10 bg-white/[0.03] text-white backdrop-blur-xl">
              <CardContent className="p-6 sm:p-8 md:p-10">
                <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-200">Contact</p>
                    <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">Let’s work together.</h2>
                    <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400 md:text-lg">
                      Open to full-stack, frontend and software engineering roles across Australia and India, including remote opportunities. Available for full-time and contract work. Get in touch to discuss a role or a project.
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <Button asChild variant="outline" className="w-full rounded-2xl border-white/15 bg-white/5 text-white hover:bg-white/10 sm:w-auto">
                        <a href="https://omkar-lad-dev-8nmvxp0.gamma.site/" target="_blank" rel="noreferrer">
                          Earlier Portfolio <ArrowRightIcon className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <SocialButton
                      primary
                      href="mailto:omkar.lad.08@gmail.com"
                      label="omkar.lad.08@gmail.com"
                      icon={<MailIcon className="mr-3 h-4 w-4" />}
                    />
                    <SocialButton
                      href="https://www.linkedin.com/in/omkarlad008/"
                      label="LinkedIn"
                      icon={<LinkedinIcon className="mr-3 h-4 w-4" />}
                    />
                    <SocialButton
                      href="https://github.com/omkarlad008/"
                      label="GitHub"
                      icon={<GithubIcon className="mr-3 h-4 w-4" />}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        <footer className="border-t border-white/10 px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto mt-6 flex max-w-7xl flex-col gap-3 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Omkar Lad · Full Stack Developer</p>
            <div className="flex flex-wrap gap-4">
              <a href="mailto:omkar.lad.08@gmail.com" className="transition hover:text-white">Email</a>
              <a href="https://github.com/omkarlad008/" target="_blank" rel="noreferrer" className="transition hover:text-white">GitHub</a>
              <a href="https://www.linkedin.com/in/omkarlad008/" target="_blank" rel="noreferrer" className="transition hover:text-white">LinkedIn</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
    </MotionConfig>
  );
}
