import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
const BANGALORE = "Bangalore, India";

const CAREER_TIMELINE = [
  {
    period: "OCT 2025 — PRESENT",
    role: "UX/UI & Product Designer",
    company: "Advitiix Technovate",
    location: BANGALORE,
    summary:
      "Designing enterprise client products including Volvo Partner Connect 2.0 (8 modules), the Fire Detection Live App 2D floor map, and internal tools with reusable Figma systems."
  },
  {
    period: "APR 2025 — SEP 2025",
    role: "UX/UI & Graphic Designer",
    company: "Central Data Storage",
    location: BANGALORE,
    summary:
      "Designed web and app interfaces for cloud storage products, simplifying file organization, storage quotas, and cross-platform visual consistency."
  },
  {
    period: "SEP 2024 — MAR 2025",
    role: "Full Stack Developer",
    company: "Touch Cloud Computing Technologies",
    location: BANGALORE,
    summary:
      "Built web applications with React, Next.js, TypeScript, MongoDB, and AWS S3—giving me practical insight into component states and smooth developer handoffs."
  }
];

export default function BehindCanvas() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="px-6 py-16 sm:px-10 sm:py-24 lg:px-14 md:pl-24">
      <div className="mx-auto max-w-[1160px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Collage & Portrait */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 grid grid-cols-12 gap-3">
            <div className="col-span-8 overflow-hidden rounded-2xl border border-black/[0.08] dark:border-[#2d2d2d] bg-neutral-200 dark:bg-[#141414]">
              <img
                src="/about.jpeg"
                alt="Supriya Maurya"
                className="aspect-[4/5] h-full w-full object-cover"
              />
            </div>
            <div className="col-span-4 flex flex-col gap-3">
              <div className="overflow-hidden rounded-2xl border border-black/[0.08] dark:border-[#2d2d2d] bg-white p-2 flex-1 flex items-center justify-center">
                <img
                  src="/late-logo.png"
                  alt="LATE Rides Logo Design"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-black/[0.08] dark:border-[#2d2d2d] bg-[#141414] flex-1">
                <img
                  src="/late-onboarding.jpg"
                  alt="Mobile UI Design Craft"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Biography & Experience */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#787876]">
                03 · Behind the canvas
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-6xl font-normal tracking-tight text-[#0d0d0d] dark:text-[#f0eeea]">
                Behind the canvas
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#525252] dark:text-[#deddd9] leading-relaxed">
              I&apos;m Supriya Maurya, a Product Designer based in Bangalore. Before focusing full-time on UX/UI and product design, I worked as a Full Stack Developer—which shapes how I think about real component states, edge cases, and practical handoffs.
            </p>

            {/* Experience List */}
            <div className="pt-4 border-t border-black/[0.08] dark:border-[#2d2d2d] space-y-5">
              {CAREER_TIMELINE.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="grid gap-2 sm:grid-cols-12">
                  <div className="sm:col-span-4 font-mono text-xs text-[#787876]">
                    <span className="block">{exp.period}</span>
                    <span className="text-[#0d0d0d] dark:text-[#f0eeea] font-medium block mt-0.5">
                      {exp.company}
                    </span>
                  </div>
                  <div className="sm:col-span-8">
                    <h3 className="text-sm font-semibold text-[#0d0d0d] dark:text-[#f0eeea]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#525252] dark:text-[#a6a5a2] leading-relaxed">
                      {exp.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#0d0d0d] dark:text-[#f0eeea] hover:opacity-70 transition-opacity">
                <span>About Me</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
