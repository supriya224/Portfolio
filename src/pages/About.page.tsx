import { type ReactNode, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import Footer from "../components/shared/Footer/Footer";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
const RESUME_URL =
  "https://drive.google.com/file/d/16aIW0JW7OLZT10-j0VBp9X_Y5WInYsvL/view?usp=sharing";
const RESUME_DOWNLOAD_URL =
  "https://drive.google.com/uc?export=download&id=16aIW0JW7OLZT10-j0VBp9X_Y5WInYsvL";
const COL_START_2 = "sm:col-start-2";

const STATS = [
  { value: "2+", label: "Years across design & code" },
  { value: "5+", label: "Clients worked with" },
  { value: "10+", label: "Projects delivered" }
];

const PHILOSOPHY = [
  {
    num: "01",
    title: "Clarity over complexity",
    description:
      "Enterprise tools fail when every metric screams for attention. I organize dense operational data into scannable hierarchies, clear tables, and focused workflows."
  },
  {
    num: "02",
    title: "Human-in-the-loop AI",
    description:
      "AI interfaces should explain confidence, surface real spatial context like floor maps, and keep operators in control instead of adding alert fatigue."
  },
  {
    num: "03",
    title: "Systems that ship cleanly",
    description:
      "Having built production React and TypeScript applications, I design with real component states, edge cases, and Auto Layout tokens that map 1:1 to code."
  }
];

const METHODS_LIST = [
  "User Research",
  "Information Architecture",
  "Prototyping",
  "Design Systems",
  "Accessibility"
];

interface StackTile {
  name: string;
  render: () => ReactNode;
}

const DESIGN_STACK_TILES: StackTile[] = [
  {
    name: "Figma",
    render: () => (
      <svg width="20" height="28" viewBox="0 0 38 57" fill="none">
        <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5z" fill="#1ABCFE" />
        <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0z" fill="#0ACF83" />
        <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
        <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
        <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
      </svg>
    )
  },
  {
    name: "Figma Make",
    render: () => (
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-[#A259FF] to-[#1ABCFE] text-[10px] font-bold text-white">
        FM
      </span>
    )
  },
  {
    name: "Claude",
    render: () => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"
          stroke="#D97757"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    name: "ChatGPT",
    render: () => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="8.5" stroke="#10A37F" strokeWidth="1.8" />
        <path
          d="M12 5.5v13M6.4 8.7l11.2 6.6M17.6 8.7L6.4 15.3"
          stroke="#10A37F"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    name: "AI Design",
    render: () => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"
          fill="#2DD4BF"
        />
      </svg>
    )
  },
  {
    name: "Lovable",
    render: () => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="lovableGrad" x1="0" y1="0" x2="24" y2="24">
            <stop offset="0%" stopColor="#FF5F6D" />
            <stop offset="55%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        <path
          d="M12 21s-7.5-4.7-9.2-9.4C1.5 8 4 4.5 7.5 4.5c2 0 3.6 1.1 4.5 2.6.9-1.5 2.5-2.6 4.5-2.6 3.5 0 6 3.5 4.7 7.1C19.5 16.3 12 21 12 21z"
          fill="url(#lovableGrad)"
        />
      </svg>
    )
  },
  {
    name: "v0",
    render: () => (
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[12px] font-mono font-bold tracking-tighter text-[#111]">
        v0
      </span>
    )
  },
  {
    name: "FigJam",
    render: () => (
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#A259FF] text-[11px] font-bold text-white">
        FJ
      </span>
    )
  },
  {
    name: "Illustrator",
    render: () => (
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#330000] border border-[#FF9A00]/60 text-[11px] font-bold text-[#FF9A00]">
        Ai
      </span>
    )
  },
  {
    name: "Framer Motion",
    render: () => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M4 2h16v7H12L4 2z" fill="#fff" />
        <path d="M4 9h8l8 7H4V9z" fill="#2DD4BF" />
        <path d="M4 16h8v6l-8-6z" fill="#0D9488" />
      </svg>
    )
  }
];

const DEV_STACK_TILES: StackTile[] = [
  {
    name: "React.js",
    render: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          transform="rotate(60 12 12)"
          stroke="#61DAFB"
          strokeWidth="1.4"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          transform="rotate(120 12 12)"
          stroke="#61DAFB"
          strokeWidth="1.4"
        />
      </svg>
    )
  },
  {
    name: "Next.js",
    render: () => (
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-black">
        N
      </span>
    )
  },
  {
    name: "TypeScript",
    render: () => (
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#3178C6] text-[11px] font-bold text-white">
        TS
      </span>
    )
  },
  {
    name: "Tailwind CSS",
    render: () => (
      <svg width="24" height="16" viewBox="0 0 24 16" fill="none">
        <path
          d="M6 4c1.5-2.5 3.5-3.5 6-3 2 .4 3 1.8 4 2.8 1 .9 2 1.2 3.5.2-1.5 2.5-3.5 3.5-6 3-2-.4-3-1.8-4-2.8-1-.9-2-1.2-3.5-.2zM2 10.5c1.5-2.5 3.5-3.5 6-3 2 .4 3 1.8 4 2.8 1 .9 2 1.2 3.5.2-1.5 2.5-3.5 3.5-6 3-2-.4-3-1.8-4-2.8-1-.9-2-1.2-3.5-.2z"
          fill="#38BDF8"
        />
      </svg>
    )
  },
  {
    name: "JavaScript",
    render: () => (
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#F7DF1E] text-[11px] font-bold text-black">
        JS
      </span>
    )
  },
  {
    name: "HTML5 & CSS3",
    render: () => (
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#E34F26] text-[10px] font-bold text-white">
        {"</>"}
      </span>
    )
  },
  {
    name: "MongoDB",
    render: () => (
      <svg width="20" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2C9 6.5 7 9.8 7 13.5c0 3.3 2.2 5.9 5 6.8 2.8-.9 5-3.5 5-6.8C17 9.8 15 6.5 12 2z"
          fill="#10B981"
        />
        <path d="M12 10v12" stroke="#065F46" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: "AWS S3",
    render: () => (
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#232F3E] border border-[#FF9900]/60 text-[10px] font-bold text-[#FF9900]">
        S3
      </span>
    )
  },
  {
    name: "GitHub",
    render: () => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
      </svg>
    )
  },
  {
    name: "Vercel",
    render: () => (
      <svg width="20" height="18" viewBox="0 0 24 22" fill="white">
        <path d="M12 2L22 20H2L12 2z" />
      </svg>
    )
  }
];

const EDUCATION = [
  {
    degree: "B.Tech",
    period: "2020 — 2023",
    subtitle: "Bachelor of Technology"
  },
  {
    degree: "Diploma",
    period: "2018 — 2020",
    subtitle: "Technical Diploma"
  }
];

const EXPERIENCE = [
  {
    role: "UX/UI & Product Designer",
    company: "Advitiix Technovate · Bangalore",
    period: "Oct 2025 – Present",
    summary:
      "Sole product designer leading enterprise B2B platforms (Volvo Partner Connect 2.0), spatial 2D floor maps for live fire detection, and reusable Figma-to-React design libraries."
  },
  {
    role: "UX/UI & Graphic Designer",
    company: "Central Data Storage · Bangalore",
    period: "Apr 2025 – Sep 2025",
    summary:
      "Simplified cloud storage workflows, quota visibility, and settings across desktop and mobile while maintaining brand and design system consistency."
  },
  {
    role: "Full Stack Developer",
    company: "Touch Cloud Computing Technologies · Bangalore",
    period: "Sep 2024 – Mar 2025",
    summary:
      "Built production React, Next.js, and TypeScript interfaces backed by MongoDB and AWS S3 — giving me practical engineering fluency during design handoff."
  }
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    label: "Discover",
    colStart: "sm:col-start-1",
    detail: "Sit with PMs, clients, and operators to unpack business goals, data sources, and real user friction."
  },
  {
    step: "02",
    label: "Structure",
    colStart: COL_START_2,
    detail: "Map information architecture, role permissions, and clear user flows before drawing screens."
  },
  {
    step: "03",
    label: "Ideate",
    colStart: COL_START_2,
    detail: "Explore fast wireframes and AI-assisted concepts in Figma Make, Lovable, and v0 to test direction."
  },
  {
    step: "04",
    label: "Design",
    colStart: "sm:col-start-3",
    detail: "Craft high-contrast interfaces, Auto Layout components, and scalable design tokens in Figma."
  },
  {
    step: "05",
    label: "Prototype",
    colStart: "sm:col-start-1",
    detail: "Connect interactive flows and real edge states—empty, loading, error, and permission views."
  },
  {
    step: "06",
    label: "Handoff",
    colStart: COL_START_2,
    detail: "Deliver clean specs, responsive rules, and React/Tailwind-ready components to engineering."
  },
  {
    step: "07",
    label: "Launch",
    colStart: "sm:col-start-3",
    detail: "Verify the live build in production, refine micro-interactions, and iterate from real usage."
  }
];

function IconTileGrid({
  tiles,
  reduceMotion,
  baseDelay
}: {
  tiles: StackTile[];
  reduceMotion: boolean;
  baseDelay: number;
}) {
  return (
    <div className="grid grid-cols-4 gap-3.5">
      {tiles.map((tile, idx) => (
        <motion.div
          key={tile.name}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: baseDelay + idx * 0.04, ease: EASE_EDITORIAL }}
          whileHover={reduceMotion ? undefined : { y: -3, scale: 1.05 }}
          className="group relative hover:z-30 aspect-square rounded-2xl bg-[#f3f1ed] dark:bg-[#1b1b1e] border border-black/[0.05] dark:border-white/[0.06] flex items-center justify-center shadow-[0_6px_16px_-8px_rgba(0,0,0,0.2)] cursor-default">
          {tile.render()}
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#111] dark:bg-[#26262a] border border-white/10 px-2.5 py-1 font-mono text-[10px] text-white shadow-lg opacity-0 transition-opacity duration-150 group-hover:opacity-100 z-40">
            {tile.name}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function ToolkitSection({ reduceMotion }: { reduceMotion: boolean }) {
  const toolkitRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: toolkitRef,
    offset: ["start end", "end start"]
  });
  const cardShift = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [16, -16]);

  return (
    <section ref={toolkitRef} className="px-6 py-16 sm:px-10 sm:py-24 lg:px-14 md:pl-24">
      <div className="mx-auto max-w-[1160px]">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end pb-12">
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="font-serif italic text-4xl sm:text-5xl font-light tracking-tight text-[#0d0d0d] dark:text-[#f0eeea]">
            Toolkit
          </motion.h2>

          <p className="max-w-sm text-sm sm:text-base text-[#525252] dark:text-[#a6a5a2] sm:text-right leading-relaxed">
            The methods, AI design tools, and engineering stack behind every project.
          </p>
        </div>

        <motion.div style={{ y: cardShift }} className="grid gap-6 md:grid-cols-3">
          {/* Card 1: METHODS */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="rounded-2xl bg-white dark:bg-[#131315] border border-black/[0.06] dark:border-white/[0.06] p-7 sm:p-8 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.08)] dark:shadow-[0_18px_45px_-18px_rgba(0,0,0,0.75)]">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#787876] block mb-6">
              METHODS
            </span>
            <ul className="space-y-3.5">
              {METHODS_LIST.map((method, idx) => (
                <motion.li
                  key={method}
                  initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                  className="text-base sm:text-lg text-[#171717] dark:text-[#f0eeea] font-normal">
                  {method}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Card 2: DESIGN & AI TOOLS */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
            className="rounded-2xl bg-white dark:bg-[#131315] border border-black/[0.06] dark:border-white/[0.06] p-7 sm:p-8 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.08)] dark:shadow-[0_18px_45px_-18px_rgba(0,0,0,0.75)]">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#787876] block mb-6">
              DESIGN &amp; AI TOOLS
            </span>
            <IconTileGrid tiles={DESIGN_STACK_TILES} reduceMotion={reduceMotion} baseDelay={0.08} />
          </motion.div>

          {/* Card 3: FRONTEND & BUILD */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE_EDITORIAL }}
            className="rounded-2xl bg-white dark:bg-[#131315] border border-black/[0.06] dark:border-white/[0.06] p-7 sm:p-8 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.08)] dark:shadow-[0_18px_45px_-18px_rgba(0,0,0,0.75)]">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#787876] block mb-6">
              FRONTEND &amp; BUILD
            </span>
            <IconTileGrid tiles={DEV_STACK_TILES} reduceMotion={reduceMotion} baseDelay={0.14} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function WorkflowSection({ reduceMotion }: { reduceMotion: boolean }) {
  const workflowRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: workflowRef,
    offset: ["start end", "end start"]
  });
  const workflowY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [20, -20]);

  useEffect(() => {
    if (reduceMotion || paused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [reduceMotion, paused]);

  const activeStep = WORKFLOW_STEPS[activeIndex];

  return (
    <section className="px-6 py-16 sm:px-10 sm:py-24 lg:px-14 md:pl-24">
      <div className="mx-auto max-w-[1160px] grid gap-12 lg:grid-cols-12 lg:items-start">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <h2 className="font-serif italic text-4xl sm:text-5xl font-light tracking-tight text-[#0d0d0d] dark:text-[#f0eeea]">
              Workflow
            </h2>
            <p className="max-w-xs text-sm text-[#525252] dark:text-[#a6a5a2] leading-relaxed">
              How a product moves from raw business requirements to shipped code. Hover or tap any stage to inspect.
            </p>
          </div>

          {/* Live Animated Stage Readout */}
          <motion.div
            key={activeStep.step}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="rounded-2xl bg-white dark:bg-[#131315] border border-black/[0.06] dark:border-white/[0.06] p-5 max-w-sm shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal-600 dark:text-teal-300">
                STAGE {activeStep.step} · {activeStep.label}
              </span>
              <span className="h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
            </div>
            <p className="text-sm text-[#3f3f46] dark:text-[#c8c7c4] leading-relaxed">
              {activeStep.detail}
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          ref={workflowRef}
          style={{ y: workflowY }}
          onMouseLeave={() => setPaused(false)}
          className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
          {WORKFLOW_STEPS.map((tile, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.button
                type="button"
                key={tile.label}
                onMouseEnter={() => {
                  setPaused(true);
                  setActiveIndex(idx);
                }}
                onClick={() => {
                  setPaused(true);
                  setActiveIndex(idx);
                }}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        scale: isActive ? 1.03 : 1,
                        y: isActive ? -4 : 0
                      }
                }
                transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                className={`${tile.colStart} relative aspect-square rounded-2xl flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-colors duration-300 ${
                  isActive
                    ? "bg-gradient-to-br from-[#2dd4bf] to-[#0d9488] text-[#051b18] shadow-[0_22px_48px_-12px_rgba(45,212,191,0.45)]"
                    : "bg-white dark:bg-[#141416] text-[#0d0d0d] dark:text-[#f0eeea] border border-black/[0.05] dark:border-white/[0.05] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_32px_-14px_rgba(0,0,0,0.65)]"
                }`}>
                <span
                  className={`font-mono text-[10px] tracking-[0.2em] mb-1.5 ${
                    isActive ? "text-[#051b18]/70" : "text-[#787876]"
                  }`}>
                  {tile.step}
                </span>
                <span
                  className={`font-serif italic text-xl sm:text-2xl ${
                    isActive ? "font-medium" : "font-light"
                  }`}>
                  {tile.label}
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <main className="min-h-screen editorial-page-bg text-[#0d0d0d] dark:text-[#f0eeea] transition-colors duration-300 font-sans">
      {/* =====================================================
          01. EDITORIAL HERO (NO IMAGE, SUBTLE GRADIENT ACCENT)
      ====================================================== */}
      <section className="relative overflow-hidden px-6 pt-24 pb-16 sm:px-10 sm:pt-32 sm:pb-24 lg:px-14 md:pl-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[680px] rounded-full opacity-45 dark:opacity-70 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(45, 212, 191, 0.18) 0%, rgba(16, 185, 129, 0.08) 45%, transparent 75%)"
          }}
        />
        <div className="relative mx-auto max-w-[1160px]">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              className="md:col-span-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#787876] block mb-4">
                About · Bangalore, India
              </span>
              <h1 className="font-sans text-5xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.03em] leading-[0.98] text-[#0d0d0d] dark:text-[#f0eeea]">
                Hi, I&apos;m
                <br />
                <span className="bg-gradient-to-r from-[#0d9488] via-[#10b981] to-[#2dd4bf] dark:from-[#2dd4bf] dark:via-[#34d399] dark:to-[#5eead4] bg-clip-text text-transparent">
                  Supriya
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_EDITORIAL }}
              className="md:col-span-6 md:pb-2">
              <p className="max-w-md md:ml-auto text-sm sm:text-base text-[#525252] dark:text-[#a6a5a2] leading-relaxed">
                A Product Designer with a frontend engineering background, helping teams turn dense enterprise SaaS, B2B platforms, and AI tools into clear, intuitive products.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================
          RESUME SECTION (NEAR TOP, RESPONSIVE)
      ====================================================== */}
      <section className="px-6 py-10 sm:px-10 sm:py-14 lg:px-14 border-y border-black/[0.08] dark:border-[#1e1e21]">
        <div className="mx-auto max-w-[1160px] grid gap-8 md:gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-2.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#787876] block">
              CURRICULUM VITAE
            </span>
            <h2 className="font-serif italic text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-[#0d0d0d] dark:text-[#f0eeea]">
              Resume
            </h2>
            <p className="max-w-sm text-sm text-[#525252] dark:text-[#a6a5a2] leading-relaxed">
              Full overview of my product design, enterprise UX, and frontend engineering experience.
            </p>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#131315] border border-black/[0.08] dark:border-white/[0.08] p-5 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="space-y-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-teal-600 dark:text-teal-300 block">
                SUPRIYA MAURYA · PDF
              </span>
              <h3 className="font-sans text-lg sm:text-xl font-medium text-[#0d0d0d] dark:text-[#f0eeea]">
                Product &amp; UI/UX Designer
              </h3>
              <p className="text-xs sm:text-sm text-[#686868] dark:text-[#8c8c8a]">
                2+ Years Experience · Enterprise SaaS, Industrial AI &amp; Mobile Apps
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={RESUME_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                download="Supriya_Maurya_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0d0d0d] dark:bg-[#f0eeea] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-white dark:text-[#0b0b0b] font-semibold transition-transform hover:scale-[1.03]">
                <Download size={14} />
                <span>Download PDF</span>
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-black/[0.12] dark:border-white/[0.14] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#0d0d0d] dark:text-[#f0eeea] transition-colors hover:border-black/30 dark:hover:border-white/30">
                <span>View</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          02. STATEMENT + KEY METRICS
      ====================================================== */}
      <section className="px-6 py-16 sm:px-10 sm:py-24 lg:px-14 md:pl-24">
        <div className="mx-auto max-w-[1160px] grid gap-12 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="lg:col-span-7">
            <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight leading-[1.28] text-[#0d0d0d] dark:text-[#f0eeea] max-w-xl">
              I design with intention, build with engineering clarity, and care deeply about the people who rely on what I ship.
            </h2>
          </motion.div>

          <div className="lg:col-span-5 divide-y divide-black/[0.08] dark:divide-[#242424]">
            {STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                className="flex items-baseline justify-between py-5 first:pt-0">
                <span className="font-sans text-3xl sm:text-4xl font-medium tracking-tight text-[#0d0d0d] dark:text-[#f0eeea]">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-[#686868] dark:text-[#8c8c8a] text-right">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          03. DESIGN PHILOSOPHY (SCROLL REVEAL ROWS)
      ====================================================== */}
      <section className="px-6 py-16 sm:px-10 sm:py-24 lg:px-14 md:pl-24">
        <div className="mx-auto max-w-[1160px]">
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="font-serif italic text-4xl sm:text-5xl font-light tracking-tight text-[#0d0d0d] dark:text-[#f0eeea] mb-10">
            Design Philosophy
          </motion.h2>

          <div className="border-t border-black/[0.08] dark:border-[#242424]">
            {PHILOSOPHY.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                className="grid gap-4 py-8 sm:py-10 md:grid-cols-12 md:items-baseline border-b border-black/[0.08] dark:border-[#242424]">
                <span className="md:col-span-2 font-mono text-xs text-[#787876]">{item.num}</span>
                <h3 className="md:col-span-4 font-sans text-lg sm:text-xl font-medium text-[#0d0d0d] dark:text-[#f0eeea]">
                  {item.title}
                </h3>
                <p className="md:col-span-6 text-sm sm:text-base text-[#525252] dark:text-[#a6a5a2] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          04. TOOLKIT (METHODS + DESIGN/AI + FRONTEND ICONS)
      ====================================================== */}
      <ToolkitSection reduceMotion={reduceMotion} />

      {/* =====================================================
          05. EXPERIENCE (TWO-COLUMN EDITORIAL TIMELINE)
      ====================================================== */}
      <section className="px-6 py-16 sm:px-10 sm:py-24 lg:px-14 md:pl-24">
        <div className="mx-auto max-w-[1160px] grid gap-12 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 space-y-4">
            <h2 className="font-serif italic text-4xl sm:text-5xl font-light tracking-tight text-[#0d0d0d] dark:text-[#f0eeea]">
              Experience
            </h2>
            <p className="max-w-xs text-sm text-[#525252] dark:text-[#a6a5a2] leading-relaxed">
              Where product design meets real production code across B2B, SaaS, and cloud tools.
            </p>
            <div className="pt-2">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-teal-600 dark:text-teal-300 hover:opacity-75 transition-opacity">
                <span>View Full Resume</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-7 divide-y divide-black/[0.08] dark:divide-[#242424] border-b border-black/[0.08] dark:border-[#242424]">
            {EXPERIENCE.map((item, idx) => (
              <motion.div
                key={item.company}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                className="py-7 first:pt-0 space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div>
                    <h3 className="font-sans text-lg font-medium text-[#0d0d0d] dark:text-[#f0eeea]">
                      {item.role}
                    </h3>
                    <p className="text-xs text-[#686868] dark:text-[#8c8c8a]">{item.company}</p>
                  </div>
                  <span className="font-mono text-xs text-[#787876] shrink-0">{item.period}</span>
                </div>
                <p className="text-sm text-[#525252] dark:text-[#a6a5a2] leading-relaxed">
                  {item.summary}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          06. EDUCATION (B.TECH & DIPLOMA)
      ====================================================== */}
      <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-14 md:pl-24">
        <div className="mx-auto max-w-[1160px] grid gap-12 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 space-y-3">
            <h2 className="font-serif italic text-4xl sm:text-5xl font-light tracking-tight text-[#0d0d0d] dark:text-[#f0eeea]">
              Education
            </h2>
            <p className="max-w-xs text-sm text-[#525252] dark:text-[#a6a5a2] leading-relaxed">
              Academic foundation in engineering and technology.
            </p>
          </motion.div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                className="rounded-2xl bg-white dark:bg-[#131315] border border-black/[0.06] dark:border-white/[0.06] p-7 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.08)] dark:shadow-[0_18px_45px_-18px_rgba(0,0,0,0.7)]">
                <span className="font-mono text-xs text-[#787876] block">{edu.period}</span>
                <h3 className="mt-4 font-serif italic text-3xl font-light tracking-tight text-[#0d0d0d] dark:text-[#f0eeea]">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 text-xs text-[#686868] dark:text-[#8c8c8a]">{edu.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          07. ANIMATED INTERACTIVE WORKFLOW
      ====================================================== */}
      <WorkflowSection reduceMotion={reduceMotion} />

      {/* =====================================================
          08. FOOTER
      ====================================================== */}
      <Footer />
    </main>
  );
}
