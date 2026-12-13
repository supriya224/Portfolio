import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import CobotShowcaseVisual from "../components/shared/CobotShowcaseVisual";
import Footer from "../components/shared/Footer/Footer";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const CAT_ENTERPRISE = "Enterprise & AI" as const;
const CAT_LANDING = "Landing & Commerce" as const;

type FilterCategory = "All" | typeof CAT_ENTERPRISE | typeof CAT_LANDING;

interface ArchiveProject {
  id: string;
  number: string;
  title: string;
  category: string;
  filterCategory: typeof CAT_ENTERPRISE | typeof CAT_LANDING;
  hoverSummary: string;
  image?: string;
  customThumb?: () => JSX.Element;
  link: string;
  isExternal?: boolean;
}

const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: "ai-inspect-cobot",
    number: "01",
    title: "AI Inspect Cobot 5.2.9",
    category: "Enterprise Industrial AI · Advitiix Technovate",
    filterCategory: CAT_ENTERPRISE,
    hoverSummary:
      "Dual-role visual-inspection platform separating Admin model training & 35 ms SLA analytics from a distraction-free Operator floor mode.",
    customThumb: () => <CobotShowcaseVisual compact />,
    link: "/model-pipeline"
  },
  {
    id: "leave-ops",
    number: "02",
    title: "Leave & Operations Management Platform",
    category: "Enterprise Web App · 0 to 1 Product Design",
    filterCategory: CAT_ENTERPRISE,
    hoverSummary:
      "Unified management system for Admin, Project Manager, Employee, and Food Kiosk workflows designed and built from the ground up.",
    image: "/Leave.png",
    link: "/advitiix"
  },
  {
    id: "bareskin",
    number: "03",
    title: "Bareskin Dermatological Care",
    category: "Skincare Website · Landing Page & Brand System",
    filterCategory: CAT_LANDING,
    hoverSummary:
      "Minimalist skincare landing page highlighting ingredient transparency, skin diagnostic quiz, and regimen builder.",
    image: "/Skincare.png",
    link: "https://www.figma.com/design/uCCI3aLXDFuIWuUTV77e2k/portolfio?node-id=12-10337",
    isExternal: true
  },
  {
    id: "lumera",
    number: "04",
    title: "Lumera Fine Jewelry",
    category: "Luxury Landing & Mobile Experience · E-Commerce",
    filterCategory: CAT_LANDING,
    hoverSummary:
      "Tactile luxury shopping experience with high-resolution gemstone zoom, metal customizer, and streamlined checkout.",
    image: "/Lumera.png",
    link: "https://www.figma.com/design/uCCI3aLXDFuIWuUTV77e2k/portolfio?node-id=1-8932",
    isExternal: true
  }
];

const CATEGORIES: FilterCategory[] = ["All", CAT_ENTERPRISE, CAT_LANDING];

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return ARCHIVE_PROJECTS;
    return ARCHIVE_PROJECTS.filter((p) => p.filterCategory === activeCategory);
  }, [activeCategory]);

  return (
    <main className="min-h-screen editorial-page-bg text-[#0d0d0d] transition-colors duration-300 dark:text-[#f0eeea] font-sans">
      <section
        data-cursor="Work Archive"
        className="px-6 pt-10 pb-16 sm:px-10 sm:pt-14 sm:pb-24 lg:px-14">
        <div className="mx-auto max-w-[1160px]">
          <Link
            to="/#works"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#787876] hover:text-[#0d0d0d] dark:hover:text-white transition-colors mb-8">
            <ArrowLeft
              size={14}
              className="transition-transform duration-200 group-hover:-translate-x-1"
            />
            <span>Back to Selected Works</span>
          </Link>

          {/* Editorial Section Header matching SelectedWorks */}
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end pb-10 border-b border-black/[0.08] dark:border-[#1e1e21]">
            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#787876] block">
                WORK ARCHIVE · CLIENT &amp; CONCEPTUAL
              </span>
              <h1 className="font-serif italic text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#0d0d0d] dark:text-[#f0eeea]">
                Work Archive
                <sup className="ml-1.5 font-mono text-xs not-italic text-[#787876]">
                  (0{filteredProjects.length})
                </sup>
              </h1>
            </div>

            <div className="flex flex-col sm:items-end gap-4">
              <p className="max-w-sm text-sm sm:text-base text-[#525252] dark:text-[#a6a5a2] sm:text-right leading-relaxed">
                Enterprise AI inspection, multi-role management systems, skincare web design, and luxury commerce.
              </p>

              {/* Minimal Editorial Filter Pills */}
              <div className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-black/[0.08] dark:border-[#242426] bg-white dark:bg-[#141416] p-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider transition-all ${
                      activeCategory === cat
                        ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-semibold"
                        : "text-[#686868] dark:text-[#8c8c8a] hover:text-[#0d0d0d] dark:hover:text-white"
                    }`}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Clean 2x2 Editorial Card Grid matching SelectedWorks */}
          <div className="mt-10 grid gap-6 sm:gap-8 md:grid-cols-2">
            {filteredProjects.map((project, index) => {
              const cardInner = (
                <div className="block rounded-2xl border border-black/[0.08] dark:border-[#242426] bg-white dark:bg-gradient-to-b dark:from-[#171920] dark:to-[#111216] p-3.5 sm:p-4 transition-all duration-300 hover:-translate-y-1 hover:border-black/20 dark:hover:border-white/20 active:scale-[0.985]">
                  <div className="relative aspect-[16/11] overflow-hidden rounded-xl bg-[#0e0e10]">
                    {project.customThumb ? (
                      <div className="h-full w-full transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:blur-sm group-hover:brightness-[0.35]">
                        {project.customThumb()}
                      </div>
                    ) : (
                      <img
                        src={project.image}
                        alt={`${project.title} Preview`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:blur-sm group-hover:brightness-[0.35]"
                      />
                    )}

                    <div className="pointer-events-none absolute right-3.5 top-3.5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-neutral-950 shadow-xl opacity-0 scale-75 translate-y-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0">
                      <ArrowUpRight
                        size={16}
                        strokeWidth={2.2}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>

                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <p className="max-w-sm font-sans text-sm sm:text-base font-medium leading-relaxed text-white">
                        {project.hoverSummary}
                      </p>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white backdrop-blur-md translate-y-2 transition-all duration-300 delay-75 group-hover:translate-y-0">
                        <span>{project.isExternal ? "Open Figma" : "View Case Study"}</span>
                        <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 px-1 pb-1 flex items-end justify-between gap-3">
                    <div>
                      <h2 className="font-sans text-lg sm:text-xl font-medium tracking-tight text-[#0d0d0d] dark:text-[#f0eeea]">
                        {project.title}
                      </h2>
                      <p className="mt-0.5 font-sans text-xs sm:text-sm text-[#787876] dark:text-[#8c8c8a]">
                        {project.category}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-[#787876] shrink-0">
                      {project.isExternal ? "Figma ↗" : "Case Study →"}
                    </span>
                  </div>
                </div>
              );

              return (
                <motion.article
                  key={project.id}
                  data-cursor={project.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.65, delay: (index % 2) * 0.1, ease: EASE_EDITORIAL }}
                  className="group">
                  {project.isExternal ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block">
                      {cardInner}
                    </a>
                  ) : (
                    <Link to={project.link} className="block">
                      {cardInner}
                    </Link>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
