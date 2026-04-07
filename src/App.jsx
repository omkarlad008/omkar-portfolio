import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";

const skills = {
  Frontend: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
  Backend: ["Python", "FastAPI", "Node.js", "REST APIs", "WebSockets"],
  Mobile: ["Swift", "SwiftUI", "SwiftData", "WidgetKit"],
  Cloud: ["AWS", "GCP", "PostgreSQL", "Firebase", "Supabase", "Docker"],
};

const projects = [
  {
    title: "AI Mily Health",
    category: "Healthcare AI · Case Study",
    description:
      "Worked on a case study and redevelopment-focused portfolio piece around a real-time AI medical interpreter platform designed for multilingual healthcare communication.",
    impact:
      "Focused on real-time communication flow, backend thinking, and product reliability for a sensitive healthcare use case.",
    tech: ["Python", "FastAPI", "WebSockets", "Docker", "Next.js", "GCP"],
    href: "https://github.com/omkarlad008/ai-mily-case-study",
    cta: "View GitHub",
  },
  {
    title: "Pathmate",
    category: "iOS App · Product Prototype",
    description:
      "Built an iOS app prototype that helps international students navigate life in Australia through guided stages, checklists, planner tools, and widgets.",
    impact:
      "Designed to improve clarity, structure, and day-to-day planning through a clean mobile-first user experience.",
    tech: ["SwiftUI", "SwiftData", "WidgetKit", "App Intents"],
    href: "https://github.com/omkarlad008/pathmate-ios",
    cta: "View GitHub",
  },
  {
    title: "Secure FastAPI Library System",
    category: "Backend Security · Web App",
    description:
      "Developed a security-focused web application demonstrating authentication, OTP verification, password reset flows, role-based access control, and protected resource handling.",
    impact:
      "Built to showcase practical secure-system concepts with clear backend structure and implementation depth.",
    tech: ["FastAPI", "Python", "HTML", "CSS", "SQLite"],
    href: "https://github.com/omkarlad008/secure-fastapi-library-system",
    cta: "View GitHub",
  },
  {
    title: "Cactus Projects Showcase",
    category: "Professional Work · Showcase",
    description:
      "A curated showcase of project-based and professional work highlighting product thinking, engineering experience, and software delivery across different domains.",
    impact:
      "Helps present breadth of engineering work in a recruiter-friendly, easy-to-browse format.",
    tech: ["Case Studies", "Portfolio", "Software Projects"],
    href: "https://github.com/omkarlad008/cactus-projects-showcase",
    cta: "View GitHub",
  },
];

const highlights = ["React", "TypeScript", "Python", "FastAPI", "SwiftUI", "AWS"];

const floatingTags = [
  "Frontend Systems",
  "Backend APIs",
  "Mobile UI",
  "Cloud Ready",
  "User-Focused",
  "Clean Architecture",
];

const heroStats = [
  { value: "6.5+", label: "Years in software development" },
  { value: "4", label: "Core focus areas" },
  { value: "RMIT", label: "Master of IT" },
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
    period: "2017 — 2023",
    title: "Software Developer",
    text: "Built and contributed to production-grade software solutions across professional delivery environments, strengthening foundations in collaboration, clean implementation, and real-world problem solving.",
  },
  {
    period: "2024 — 2025",
    title: "Master of Information Technology · RMIT University",
    text: "Expanded skills across modern software engineering, iOS development, backend systems, AI-related applications, and user-centered product design.",
  },
  {
    period: "Now",
    title: "Open to Software Engineering Opportunities",
    text: "Looking for roles where I can contribute across frontend, full stack, backend, or mobile development and continue growing through impactful engineering work.",
  },
];

const valuePoints = [
  "Strong foundation in software engineering from both industry and academic work",
  "Ability to contribute across frontend, backend, and mobile stacks",
  "Focus on clean architecture, usability, and maintainable code",
  "Experience building practical, user-focused applications",
  "Adaptability to new tools, frameworks, and product domains",
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6 },
};

const siteMeta = {
  title: "Omkar Lad | Software Engineer",
  description:
    "Portfolio of Omkar Lad — Software Engineer and Full Stack Developer building clean, scalable, and user-focused digital products across frontend, backend, and mobile.",
  url: "https://your-domain.com",
  image: "https://your-domain.com/og-image.jpg",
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
    ? "w-full justify-start rounded-2xl bg-white px-5 text-slate-950 hover:bg-zinc-200"
    : "w-full justify-start rounded-2xl border-white/15 bg-white/5 px-5 text-white hover:bg-white/10";

  const external = !href.startsWith("mailto:") && !href.startsWith("#");

  return (
    <Button asChild variant={primary ? "default" : "outline"} className={classes}>
      <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
        {icon}
        {label}
      </a>
    </Button>
  );
}

function MobileNav({ activeSection, onNavigate }) {
  return (
    <div className="border-t border-white/10 px-4 pb-3 pt-3 md:hidden">
      <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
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
    </div>
  );
}

function FloatingTag({ text, className, delay = 0 }) {
  return (
    <motion.div
      className={`absolute hidden rounded-full border border-white/10 bg-white/[0.08] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-200 backdrop-blur-xl xl:block ${className}`}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {text}
    </motion.div>
  );
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.15 }}
      className="relative mx-auto w-full max-w-[560px]"
    >
      <div className="absolute inset-0 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_30%,rgba(34,211,238,0.18),transparent_48%)] blur-2xl" />
      <div className="absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/10" />
      <div className="absolute left-1/2 top-1/2 h-[16rem] w-[16rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />

      <FloatingTag text={floatingTags[0]} className="left-0 top-10" delay={0.2} />
      <FloatingTag text={floatingTags[1]} className="right-0 top-16" delay={0.8} />
      <FloatingTag text={floatingTags[2]} className="left-4 bottom-24" delay={1.2} />
      <FloatingTag text={floatingTags[3]} className="right-4 bottom-28" delay={1.6} />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 shadow-[0_35px_100px_-25px_rgba(8,47,73,0.9)] backdrop-blur-2xl sm:p-5 md:p-6">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),transparent_28%,transparent_70%,rgba(34,211,238,0.05))]" />

        <div className="relative space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-zinc-400">Engineering Snapshot</p>
              <p className="mt-1 text-sm text-zinc-200">Frontend, backend, mobile, and cloud-ready product work.</p>
            </div>
            <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              Available Now
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[1.7rem] border border-white/10 bg-[#07111f]/85 p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 text-xs text-zinc-500">engineering-overview</span>
              </div>

              <div className="mt-5 grid gap-4">
                <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-cyan-200">System Flow</p>
                    <div className="h-2 w-2 rounded-full bg-emerald-300" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-zinc-200">UI</div>
                    <div className="h-px flex-1 bg-gradient-to-r from-cyan-300/50 to-transparent" />
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-zinc-200">API</div>
                    <div className="h-px flex-1 bg-gradient-to-r from-cyan-300/50 to-transparent" />
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-zinc-200">Cloud</div>
                  </div>
                </div>

                <div className="grid grid-cols-6 gap-2">
                  {Array.from({ length: 18 }).map((_, index) => (
                    <div
                      key={index}
                      className={`h-8 rounded-xl border sm:h-9 ${index % 5 === 0 ? "border-cyan-400/20 bg-cyan-400/10" : "border-white/10 bg-white/[0.03]"}`}
                    />
                  ))}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">Product Quality</p>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-cyan-300 to-blue-400" />
                    </div>
                    <p className="mt-3 text-sm text-zinc-300">Clean architecture and polished UX focus</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">Delivery Mode</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-zinc-300">Frontend</span>
                      <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-zinc-300">Backend</span>
                      <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-zinc-300">Mobile</span>
                    </div>
                  </div>
                </div>

                <div className="mt-1 flex flex-wrap gap-2">
                  {highlights.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="rounded-[1.7rem] border border-white/10 bg-gradient-to-br from-cyan-400/16 via-cyan-300/5 to-blue-500/12 p-4 sm:p-5"
              >
                <p className="text-[11px] uppercase tracking-[0.24em] text-cyan-200">Current Focus</p>
                <p className="mt-3 text-xl font-semibold leading-tight text-white sm:text-2xl">Polished, practical products with dependable engineering behind them.</p>
                <p className="mt-3 text-sm leading-7 text-zinc-300">
                  Strong across implementation, product thinking, and delivery with experience spanning professional software development and modern project work.
                </p>
              </motion.div>

              <div className="grid grid-cols-2 gap-4">
                {heroStats.map((item, index) => (
                  <Card key={item.label} className={`rounded-[1.4rem] border-white/10 bg-white/[0.04] text-white ${index === 0 ? "col-span-2 md:col-span-1" : ""}`}>
                    <CardContent className="p-4">
                      <p className="text-2xl font-semibold text-white">{item.value}</p>
                      <p className="mt-2 text-xs leading-5 text-zinc-400">{item.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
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

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target?.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-28% 0px -52% 0px",
        threshold: [0.2, 0.35, 0.5, 0.7],
      }
    );

    sections.forEach((section) => observer.observe(section));

    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0;
      setScrollProgress(progress);
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateScrollProgress);
    };

    updateScrollProgress();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleNavClick = (id) => {
    if (typeof document === "undefined") return;
    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white selection:bg-cyan-300 selection:text-slate-950">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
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
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-left transition hover:opacity-90"
            >
              <p className="text-sm font-semibold tracking-[0.24em] text-zinc-200">OMKAR LAD</p>
              <p className="text-xs text-zinc-400">Software Engineer</p>
            </button>

            <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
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

      <main className="relative z-10">
        <section className="mx-auto flex min-h-[calc(100vh-73px)] max-w-7xl items-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8 xl:py-20">
          <div className="grid w-full gap-10 xl:grid-cols-[0.98fr_1.02fr] xl:items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6 sm:space-y-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                <MapPinIcon className="h-4 w-4" /> Melbourne, Australia · Open to full-time roles
              </div>

              <div className="space-y-5">
                <p className="text-sm font-medium uppercase tracking-[0.25em] text-zinc-400">Software Engineer · Full Stack Developer</p>
                <h1 className="max-w-3xl text-[2.9rem] font-semibold leading-[0.95] tracking-[-0.05em] text-white sm:text-6xl xl:text-[5.2rem]">
                  Building clean, scalable, and user-focused digital products.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl">
                  I build modern software across frontend, backend, and mobile with a focus on clarity, reliability, and polished user experience.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <Button asChild size="lg" className="w-full rounded-2xl bg-white px-6 text-slate-950 hover:bg-zinc-200 sm:w-auto">
                  <a href="#projects">
                    View Projects <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full rounded-2xl border-white/15 bg-white/5 px-6 text-white hover:bg-white/10 sm:w-auto">
                  <a href="https://drive.google.com/file/d/1a5ZOaXGHU-CUDo7NmJe2WIu1KK1N-RRc/view?usp=sharing" target="_blank" rel="noreferrer">
                    <DownloadIcon className="mr-2 h-4 w-4" /> Download Resume
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full rounded-2xl border-white/15 bg-white/5 px-6 text-white hover:bg-white/10 sm:w-auto">
                  <a href="https://github.com/omkarlad008/" target="_blank" rel="noreferrer">
                    <GithubIcon className="mr-2 h-4 w-4" /> GitHub
                  </a>
                </Button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 xl:hidden">
                {heroStats.map((item) => (
                  <div key={item.label} className="rounded-[1.3rem] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl">
                    <p className="text-2xl font-semibold text-white">{item.value}</p>
                    <p className="mt-1 text-sm text-zinc-400">{item.label}</p>
                  </div>
                ))}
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
              title="A software engineer with industry depth and modern product focus."
              description="I combine real-world engineering experience with current tools and product thinking to build software that feels clean, useful, and dependable."
            />
            <div className="space-y-6 text-base leading-8 text-zinc-400 md:text-lg">
              <p>
                I’m a software engineer with 6.5 years of professional development experience and a Master of Information Technology from RMIT University, Melbourne.
              </p>
              <p>
                My background spans frontend, backend, cloud, and mobile development. I enjoy building products that are not only functional, but also thoughtfully designed, reliable, and easy to use.
              </p>
              <p>
                I’m currently focused on opportunities where I can contribute as a Software Engineer, Full Stack Developer, Frontend Developer, or Backend Developer while continuing to grow in product thinking, system design, and modern engineering practices.
              </p>
            </div>
          </motion.div>
        </section>

        <SectionDivider />

        <section id="skills" className="mx-auto max-w-7xl scroll-mt-36 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <motion.div {...fadeUp} className="space-y-12">
            <SectionHeading
              eyebrow="Skills"
              title="Tech stack across web, backend, mobile, and cloud."
              description="I build end-to-end products using modern development tools, with a focus on strong foundations and practical delivery."
            />

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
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
              title="Selected work that reflects how I build."
              description="A few projects that represent my focus on reliability, usability, and modern engineering across different product areas."
            />

            <div className="grid gap-6 xl:grid-cols-2">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                >
                  <Card className="group h-full overflow-hidden rounded-[1.85rem] border-white/10 bg-white/[0.03] text-white transition duration-300 hover:-translate-y-1 hover:bg-white/[0.05]">
                    <CardContent className="flex h-full flex-col p-0">
                      <div className="border-b border-white/10 bg-[linear-gradient(135deg,rgba(34,211,238,0.12),rgba(255,255,255,0.03),rgba(59,130,246,0.08))] p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="mb-4 inline-flex w-fit rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-cyan-200">
                              {project.category}
                            </div>
                            <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
                          </div>
                          <div className="hidden h-12 w-12 rounded-2xl border border-white/10 bg-white/[0.05] md:block" />
                        </div>
                      </div>

                      <div className="flex h-full flex-col p-6">
                        <p className="text-base leading-7 text-zinc-300">{project.description}</p>

                        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                          <p className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">Project Outcome</p>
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
                            <a href={project.href} target="_blank" rel="noreferrer">
                              {project.cta} <ArrowRightIcon className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                            </a>
                          </Button>
                          <Button asChild variant="outline" className="w-full rounded-2xl border-white/15 bg-white/5 text-white hover:bg-white/10 sm:w-auto">
                            <a href="#contact">Discuss Project</a>
                          </Button>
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
              title="Professional background shaped by both industry and recent product work."
              description="I bring strong implementation discipline from professional software development, combined with modern academic and product-focused project experience."
            />

            <div className="space-y-5">
              {timeline.map((item) => (
                <Card key={item.title} className="rounded-[1.5rem] border-white/10 bg-white/[0.03] text-white">
                  <CardContent className="p-6">
                    <p className="text-sm uppercase tracking-[0.22em] text-cyan-200">{item.period}</p>
                    <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 text-base leading-7 text-zinc-400">{item.text}</p>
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
              <CardContent className="p-8 md:p-10">
                <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-200">What I Bring</p>
                    <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                      Strong foundations, practical execution, and a product mindset.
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
              <CardContent className="p-8 md:p-10">
                <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-200">Contact</p>
                    <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">Let’s build something great.</h2>
                    <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400 md:text-lg">
                      I’m currently open to software engineering opportunities in frontend, full stack, backend, and mobile development. If you’re hiring or would like to connect, I’d love to hear from you.
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <Button asChild variant="outline" className="w-full rounded-2xl border-white/15 bg-white/5 text-white hover:bg-white/10 sm:w-auto">
                        <a href="https://omkar-lad-dev-8nmvxp0.gamma.site/" target="_blank" rel="noreferrer">
                          Previous Portfolio <ArrowRightIcon className="ml-2 h-4 w-4" />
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
          <div className="mx-auto mb-5 flex max-w-7xl flex-wrap gap-3 text-xs text-zinc-500">
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">SEO ready</span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">Mobile polished</span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">Deploy on Vercel</span>
          </div>

          <div className="mx-auto max-w-7xl rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-zinc-400 sm:p-5">
            Replace <span className="text-zinc-200">your-domain.com</span> and <span className="text-zinc-200">og-image.jpg</span> in the site metadata before deployment.
          </div>

          <div className="mx-auto mt-6 flex max-w-7xl flex-col gap-3 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© Omkar Lad · Software Engineer</p>
            <div className="flex flex-wrap gap-4">
              <a href="mailto:omkar.lad.08@gmail.com" className="transition hover:text-white">Email</a>
              <a href="https://github.com/omkarlad008/" target="_blank" rel="noreferrer" className="transition hover:text-white">GitHub</a>
              <a href="https://www.linkedin.com/in/omkarlad008/" target="_blank" rel="noreferrer" className="transition hover:text-white">LinkedIn</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
