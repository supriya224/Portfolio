import { type ReactNode, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "./Footer/Footer";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export interface CaseStudyMeta {
  label: string;
  value: string;
}

export interface CaseStudyMediaItem {
  type: "image" | "custom";
  src?: string;
  alt?: string;
  caption?: string;
  tall?: boolean;
  contain?: boolean;
  lightBg?: boolean;
  render?: () => ReactNode;
}

export interface CaseStudySection {
  id: string;
  title: string;
  subtitle?: string;
  paragraphs?: string[];
  bullets?: { label?: string; text: string }[];
  media?: CaseStudyMediaItem[];
  fullWidth?: boolean;
}

export interface NextProjectInfo {
  title: string;
  description: string;
  image: string;
  customImage?: () => ReactNode;
  link: string;
}

export interface EditorialCaseStudyProps {
  title: string;
  overview: string;
  meta: CaseStudyMeta[];
  ctaLabel?: string;
  ctaHref?: string;
  confidentialityNote?: string;
  heroImage: string;
  heroAlt: string;
  heroCustom?: () => ReactNode;
  sections: CaseStudySection[];
  nextProject: NextProjectInfo;
}

function ParallaxMediaCard({
  item,
  reduceMotion
}: {
  item: CaseStudyMediaItem;
  reduceMotion: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [18, -18]);

  return (
    <motion.div
      ref={cardRef}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
      className="space-y-2.5">
      {item.type === "image" && item.src && (
        <motion.div
          style={{ y }}
          className={`relative overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/[0.08] will-change-transform ${
            item.contain
              ? `p-4 sm:p-6 flex items-center justify-center ${
                  item.lightBg ? "bg-white dark:bg-[#f7f5f2]" : "bg-[#f7f5f2] dark:bg-[#141416]"
                }`
              : "bg-[#f7f5f2] dark:bg-[#141416]"
          }`}>
          <img
            src={item.src}
            alt={item.alt || "Case study visual"}
            loading="lazy"
            decoding="async"
            className={
              item.contain
                ? "max-h-[440px] w-auto max-w-full object-contain block rounded-xl"
                : "w-full max-h-[520px] object-cover block rounded-2xl"
            }
          />
        </motion.div>
      )}

      {item.type === "custom" && item.render && (
        <motion.div style={{ y }} className="will-change-transform">
          {item.render()}
        </motion.div>
      )}

      {item.caption && (
        <p className="font-mono text-[11px] text-[#787876]">{item.caption}</p>
      )}
    </motion.div>
  );
}

function CaseStudySectionBlock({
  section,
  reduceMotion
}: {
  section: CaseStudySection;
  reduceMotion: boolean;
}) {
  return (
    <section
      id={section.id}
      data-cursor={section.title}
      className="px-6 py-14 sm:px-10 sm:py-20 lg:px-14 border-t border-black/[0.08] dark:border-[#1e1e21]">
      <div className="mx-auto max-w-[1160px] grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Sticky Editorial Serif Heading */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-3">
          <h2 className="font-serif italic text-3xl sm:text-4xl lg:text-[42px] font-light tracking-tight leading-[1.08] text-[#0d0d0d] dark:text-[#f0eeea]">
            {section.title}
          </h2>
          {section.subtitle && (
            <p className="max-w-xs text-xs sm:text-sm text-[#686868] dark:text-[#8c8c8a] leading-relaxed">
              {section.subtitle}
            </p>
          )}
        </div>

        {/* Right: Human-written Content + Parallax Visuals */}
        <div className="lg:col-span-8 space-y-8">
          {(section.paragraphs?.length || section.bullets?.length) && (
            <div className="space-y-4">
              {section.paragraphs?.map((para) => (
                <p
                  key={`${section.id}-p-${para.slice(0, 32)}`}
                  className="text-sm sm:text-base text-[#3f3f46] dark:text-[#b4b3af] leading-relaxed">
                  {para}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-3 pt-1">
                  {section.bullets.map((bullet) => (
                    <li
                      key={`${section.id}-b-${bullet.label || bullet.text.slice(0, 32)}`}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-[#262626] dark:text-[#d4d3cf] leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500 dark:bg-teal-300" />
                      <span>
                        {bullet.label && (
                          <strong className="font-medium text-[#0d0d0d] dark:text-white">
                            {bullet.label}:{" "}
                          </strong>
                        )}
                        {bullet.text}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {!section.fullWidth && section.media && section.media.length > 0 && (
            <div className="space-y-6">
              {section.media.map((item) => (
                <ParallaxMediaCard
                  key={`${section.id}-m-${item.src || item.caption || item.alt || item.type}`}
                  item={item}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>
          )}
        </div>

        {section.fullWidth && section.media && section.media.length > 0 && (
          <div className="lg:col-span-12 space-y-6 pt-2">
            {section.media.map((item) => (
              <ParallaxMediaCard
                key={`${section.id}-m-${item.src || item.caption || item.alt || item.type}`}
                item={item}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function EditorialCaseStudy({
  title,
  overview,
  meta,
  ctaLabel,
  ctaHref,
  confidentialityNote,
  heroImage,
  heroAlt,
  heroCustom,
  sections,
  nextProject
}: EditorialCaseStudyProps) {
  const reduceMotion = Boolean(useReducedMotion());
  const heroImgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroImgRef,
    offset: ["start end", "end start"]
  });
  const heroScale = useTransform(heroProgress, [0, 1], reduceMotion ? [1, 1] : [1.03, 1]);

  return (
    <main className="min-h-screen editorial-page-bg text-[#0d0d0d] dark:text-[#f0eeea] transition-colors duration-300 font-sans">
      {/* =====================================================
          HERO HEADER & METADATA
      ====================================================== */}
      <header className="px-6 pt-10 pb-12 sm:px-10 sm:pt-14 sm:pb-16 lg:px-14">
        <div className="mx-auto max-w-[1160px]">
          <Link
            to="/selected-work"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#787876] hover:text-[#0d0d0d] dark:hover:text-white transition-colors mb-8">
            <ArrowLeft
              size={14}
              className="transition-transform duration-200 group-hover:-translate-x-1"
            />
            <span>Back to Selected Works</span>
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Title + Overview */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
              className="lg:col-span-7 space-y-6">
              <h1 className="font-sans text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-[-0.03em] leading-[1.02] text-[#0d0d0d] dark:text-[#f0eeea]">
                {title}
              </h1>

              <div className="space-y-2 max-w-xl">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#787876] block">
                  OVERVIEW
                </span>
                <p className="text-sm sm:text-base text-[#525252] dark:text-[#a6a5a2] leading-relaxed">
                  {overview}
                </p>
              </div>

              {confidentialityNote && (
                <div className="flex items-start gap-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.07] p-3.5 max-w-xl">
                  <Lock className="h-4 w-4 shrink-0 text-amber-500 mt-0.5" />
                  <p className="font-mono text-[11px] text-[#525252] dark:text-[#9c9b98] leading-relaxed">
                    {confidentialityNote}
                  </p>
                </div>
              )}
            </motion.div>

            {/* Right: Metadata + Pill CTA */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_EDITORIAL }}
              className="lg:col-span-5 lg:pl-12 space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
                {meta.map((item) => (
                  <div key={item.label}>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#787876] block mb-0.5">
                      {item.label}
                    </span>
                    <span className="text-sm font-medium text-[#0d0d0d] dark:text-[#f0eeea]">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {ctaHref && ctaLabel && (
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0d0d0d] dark:bg-[#f0eeea] px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white dark:text-[#0b0b0b] font-semibold transition-transform hover:scale-[1.03]">
                  <span>{ctaLabel}</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
            </motion.div>
          </div>

          {/* Full-Width Hero Showcase Image */}
          <motion.div
            ref={heroImgRef}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE_EDITORIAL }}
            className="mt-12 overflow-hidden rounded-2xl">
            {heroCustom ? (
              <motion.div style={{ scale: heroScale }} className="will-change-transform">
                {heroCustom()}
              </motion.div>
            ) : (
              <motion.img
                style={{ scale: heroScale }}
                src={heroImage}
                alt={heroAlt}
                decoding="async"
                className="w-full h-auto block rounded-2xl will-change-transform"
              />
            )}
          </motion.div>
        </div>
      </header>

      {/* =====================================================
          STICKY-LEFT / SCROLLING-RIGHT PARALLAX SECTIONS
      ====================================================== */}
      {sections.map((section) => (
        <CaseStudySectionBlock
          key={section.id}
          section={section}
          reduceMotion={reduceMotion}
        />
      ))}

      {/* =====================================================
          NEXT PROJECT CARD
      ====================================================== */}
      <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-14 border-t border-black/[0.08] dark:border-[#1e1e21]">
        <div className="mx-auto max-w-[1160px]">
          <Link
            to={nextProject.link}
            data-cursor={`Next · ${nextProject.title}`}
            className="group grid gap-6 sm:grid-cols-12 sm:items-center rounded-2xl bg-white dark:bg-[#131315] border border-black/[0.06] dark:border-white/[0.06] p-4 sm:p-6 transition-all duration-300 hover:border-teal-500/40">
            <div className="sm:col-span-4 overflow-hidden rounded-xl bg-[#111113] aspect-[16/10]">
              {nextProject.customImage ? (
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]">
                  {nextProject.customImage()}
                </div>
              ) : (
                <img
                  src={nextProject.image}
                  alt={nextProject.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              )}
            </div>

            <div className="sm:col-span-8 space-y-2 sm:pl-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#787876] block">
                NEXT PROJECT
              </span>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-sans text-2xl sm:text-3xl font-medium tracking-tight text-[#0d0d0d] dark:text-[#f0eeea] group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors">
                  {nextProject.title}
                </h3>
                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-[#787876] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-500"
                />
              </div>
              <p className="text-sm text-[#525252] dark:text-[#a6a5a2] leading-relaxed max-w-xl">
                {nextProject.description}
              </p>
            </div>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
