import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { FLAGSHIP_PROJECTS } from "../components/SelectedWorks";
import Footer from "../components/shared/Footer/Footer";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function SelectedWork() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main
      data-cursor="Selected Works"
      className="min-h-screen editorial-page-bg text-[#0d0d0d] transition-colors duration-300 dark:text-[#f0eeea] font-sans pb-20 md:pb-0">
      <div className="mx-auto max-w-[1160px] px-6 pt-16 pb-20 sm:px-10 sm:pt-20 lg:px-14">
        {/* Header matching Reference Selected Works */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end pb-12 border-b border-black/[0.08] dark:border-[#2d2d2d]">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#787876] block mb-2">
              Portfolio · Case Studies
            </span>
            <h1 className="font-serif italic text-4xl sm:text-6xl font-light tracking-tight text-[#0d0d0d] dark:text-[#f0eeea]">
              Selected Works
              <sup className="ml-1.5 font-mono text-xs not-italic text-[#787876]">
                (0{FLAGSHIP_PROJECTS.length})
              </sup>
            </h1>
          </div>

          <p className="max-w-sm text-sm sm:text-base text-[#525252] dark:text-[#a6a5a2] sm:text-right leading-relaxed">
            Click any project below to read the full product design case study—from problem framing to final UI.
          </p>
        </div>

        {/* Clean 2-Column Card Grid */}
        <div className="mt-12 grid gap-6 sm:gap-8 md:grid-cols-2">
          {FLAGSHIP_PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              data-cursor={project.title.split(" — ")[0]}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.06, ease: EASE_EDITORIAL }}
              className="group">
              <Link
                to={project.link}
                className="block rounded-2xl border border-black/[0.08] dark:border-[#242426] bg-white dark:bg-[#141416] p-3.5 sm:p-4 transition-all duration-300 hover:-translate-y-1 hover:border-black/20 dark:hover:border-white/20 active:scale-[0.985]">
                <div className="relative aspect-[16/11] overflow-hidden rounded-xl bg-[#0e0e10]">
                  <img
                    src={project.image}
                    alt={`${project.title} Preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:blur-sm group-hover:brightness-[0.35]"
                  />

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
                      <span>View Case Study</span>
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                </div>

                <div className="mt-4 px-1 pb-1">
                  <h2 className="font-sans text-lg sm:text-xl font-medium tracking-tight text-[#0d0d0d] dark:text-[#f0eeea]">
                    {project.title}
                  </h2>
                  <p className="mt-0.5 font-sans text-xs sm:text-sm text-[#787876] dark:text-[#8c8c8a]">
                    {project.category}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Link to Secondary Archive */}
        <div className="mt-14 flex justify-center">
          <Link
            to="/work"
            data-cursor="Work Archive"
            className="inline-flex items-center gap-2 rounded-full border border-black/15 dark:border-white/15 bg-white/70 dark:bg-[#141416] px-6 py-3 font-sans text-sm font-medium text-[#0d0d0d] dark:text-[#f0eeea] transition-all duration-200 hover:-translate-y-0.5 hover:border-black dark:hover:border-white/35">
            <span>Explore work archive</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
