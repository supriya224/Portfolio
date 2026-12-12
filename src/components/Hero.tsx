import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Code2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.late.rides";
const FIGMA_URL =
  "https://www.figma.com/design/TqwlMMgVqErp1ZqOsdO7LC/Ride-app?node-id=392-22702&t=YGNh8RxelDK5ROjY-0";
const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

function FloatingHeroBadges({ reduceMotion }: { reduceMotion: boolean }) {
  const floatAnim = (yOffset: number, rotateOffset = 0) =>
    reduceMotion
      ? { opacity: 1, scale: 1 }
      : { opacity: 1, scale: 1, y: [0, yOffset, 0], rotate: [0, rotateOffset, 0] };

  return (
    <>
      {/* Circular Portrait Overlapping Top-Left (Visible on Mobile & Desktop) */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
        animate={floatAnim(-6, 0)}
        transition={{
          opacity: { duration: 0.7, delay: 0.2, ease: EASE_EDITORIAL },
          scale: { duration: 0.7, delay: 0.2, ease: EASE_EDITORIAL },
          y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
        }}
        className="block absolute -top-9 left-[4%] sm:-top-12 sm:left-[16%] z-10 h-14 w-14 sm:h-24 sm:w-24 md:h-28 md:w-28 overflow-hidden rounded-full"
        style={{
          background: "linear-gradient(135deg, #0d9488, #2dd4bf)",
          boxShadow:
            "0 22px 44px -10px rgba(0,0,0,0.75), 0 0 32px rgba(45,212,191,0.35)"
        }}>
        <img src="/about.jpeg" alt="Supriya Maurya" className="h-full w-full object-cover" />
      </motion.div>

      {/* Code Icon Badge Overlapping Top-Right (Visible on Mobile & Desktop) */}
      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
        animate={floatAnim(-5, 4)}
        transition={{
          opacity: { duration: 0.7, delay: 0.3, ease: EASE_EDITORIAL },
          scale: { duration: 0.7, delay: 0.3, ease: EASE_EDITORIAL },
          y: { duration: 4.1, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 4.1, repeat: Infinity, ease: "easeInOut" }
        }}
        title="Design + Frontend Code"
        className="flex absolute -top-7 right-[4%] sm:-top-8 sm:right-[7%] md:right-[9%] z-10 h-11 w-11 sm:h-16 sm:w-16 md:h-20 md:w-20 items-center justify-center rounded-2xl sm:rounded-[22px] bg-[#1a1a1d] text-teal-300"
        style={{
          boxShadow:
            "0 22px 44px -8px rgba(0,0,0,0.82), 0 0 28px rgba(45,212,191,0.3), inset 0 1px 1px rgba(255,255,255,0.12)"
        }}>
        <Code2
          className="h-5 w-5 sm:h-[30px] sm:w-[30px]"
          strokeWidth={2}
          style={{ filter: "drop-shadow(0 0 12px rgba(45,212,191,0.7))" }}
        />
      </motion.div>

      {/* AI Sparkles Icon Badge Overlapping Bottom-Left (Visible on Mobile & Desktop) */}
      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
        animate={floatAnim(-5, -3)}
        transition={{
          opacity: { duration: 0.7, delay: 0.35, ease: EASE_EDITORIAL },
          scale: { duration: 0.7, delay: 0.35, ease: EASE_EDITORIAL },
          y: { duration: 4.4, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
        }}
        title="AI-Assisted Product Design"
        className="flex absolute -bottom-6 left-[3%] sm:-bottom-6 sm:left-[6%] z-10 h-11 w-11 sm:h-16 sm:w-16 md:h-20 md:w-20 items-center justify-center rounded-2xl sm:rounded-[22px] bg-[#1a1a1d] text-violet-300"
        style={{
          boxShadow:
            "0 22px 44px -8px rgba(0,0,0,0.82), 0 0 28px rgba(167,139,250,0.3), inset 0 1px 1px rgba(255,255,255,0.12)"
        }}>
        <Sparkles
          className="h-5 w-5 sm:h-7 sm:w-7"
          strokeWidth={1.9}
          style={{ filter: "drop-shadow(0 0 12px rgba(167,139,250,0.7))" }}
        />
      </motion.div>

      {/* Large Glowing Figma Icon Badge Overlapping Bottom-Right (Visible on Mobile & Desktop) */}
      <motion.a
        href={FIGMA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Figma Design File"
        title="Open Figma Design File"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
        animate={floatAnim(-7, 3)}
        whileHover={reduceMotion ? undefined : { scale: 1.07 }}
        transition={{
          opacity: { duration: 0.7, delay: 0.4, ease: EASE_EDITORIAL },
          scale: { duration: 0.7, delay: 0.4, ease: EASE_EDITORIAL },
          y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
        }}
        className="flex absolute -bottom-6 right-[3%] sm:-bottom-6 sm:right-[2%] md:right-[4%] z-10 h-12 w-12 sm:h-20 sm:w-20 md:h-24 md:w-24 items-center justify-center rounded-2xl sm:rounded-[24px] bg-[#1b1b1e]"
        style={{
          boxShadow:
            "0 24px 48px -8px rgba(0,0,0,0.88), 0 0 32px rgba(26,188,254,0.25), inset 0 1px 1px rgba(255,255,255,0.12)"
        }}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-full opacity-60 blur-md"
          style={{
            background:
              "radial-gradient(circle, rgba(255,114,98,0.5) 0%, rgba(162,89,255,0.45) 50%, rgba(26,188,254,0.45) 100%)"
          }}
        />
        <svg
          viewBox="0 0 38 57"
          fill="none"
          className="relative z-10 h-7 w-5 sm:h-[54px] sm:w-[38px]"
          style={{ filter: "drop-shadow(0 0 10px rgba(255,255,255,0.28))" }}>
          <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5z" fill="#1ABCFE" />
          <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0z" fill="#0ACF83" />
          <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
          <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
          <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
        </svg>
      </motion.a>
    </>
  );
}

export default function Hero() {
  const reduceMotion = Boolean(useReducedMotion());
  const fadeUp = (delay = 0, yStart = 20) => ({
    initial: reduceMotion ? false : { opacity: 0, y: yStart },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE_EDITORIAL }
  });

  return (
    <section
      id="hero"
      data-cursor="Designer"
      className="relative overflow-hidden border-b border-black/[0.08] dark:border-[#2d2d2d] px-6 pt-16 pb-24 sm:px-10 sm:pt-24 sm:pb-28 lg:px-14">
      {/* Subtle Ambient Teal-Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[520px] max-w-5xl opacity-60 dark:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 35%, rgba(45, 212, 191, 0.16), rgba(16, 185, 129, 0.08) 45%, transparent 75%)"
        }}
      />

      <div className="relative mx-auto flex max-w-[1220px] flex-col items-center text-center">
        <motion.div
          {...fadeUp(0, 12)}
          className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-white/80 dark:bg-[#141414]/90 px-4 py-1.5 font-sans text-xs font-medium text-[#525252] dark:text-[#deddd9] shadow-sm">
          <span className="h-2 w-2 rounded-full bg-[#31EE33] shadow-[0_0_8px_rgba(49,238,51,0.75)]" />
          <span>Available for work</span>
        </motion.div>

        <div className="relative mt-11 sm:mt-6 inline-block select-none">
          <FloatingHeroBadges reduceMotion={reduceMotion} />

          <h1 className="font-sans font-black uppercase tracking-[-0.045em] leading-[0.84] text-[#0d0d0d] dark:text-[#f0eeea] text-[62px] sm:text-[118px] md:text-[152px] lg:text-[188px] xl:text-[208px]">
            <motion.span {...fadeUp(0, 36)} className="block">
              PRODUCT
            </motion.span>
            <motion.span {...fadeUp(0.12, 36)} className="block">
              DESIGNER
            </motion.span>
          </h1>
        </div>

        <motion.p
          {...fadeUp(0.25, 20)}
          className="mt-9 sm:mt-5 font-serif italic text-3xl sm:text-5xl md:text-6xl font-light text-[#333333] dark:text-[#deddd9]">
          with intention
        </motion.p>

        <motion.p
          {...fadeUp(0.35, 16)}
          className="mt-6 max-w-2xl font-sans text-sm sm:text-base md:text-lg leading-relaxed text-[#525252] dark:text-[#a6a5a2]">
          I&apos;m Supriya Maurya, a UX/UI &amp; Product Designer based in Bangalore, India at{" "}
          <span className="text-[#0d0d0d] dark:text-white font-medium">Advitiix Technovate</span>. I design enterprise SaaS dashboards, B2B platforms, AI tools, and mobile apps — including{" "}
          <Link
            to="/late-rides"
            className="text-[#0d0d0d] dark:text-white underline decoration-teal-400 underline-offset-4 hover:opacity-75">
            LATE Rides
          </Link>
          , live on the{" "}
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0d0d0d] dark:text-white underline decoration-emerald-400 underline-offset-4 hover:opacity-75">
            Google Play Store
          </a>
          .
        </motion.p>

        <motion.div
          {...fadeUp(0.45, 14)}
          className="mt-9 flex flex-wrap items-center justify-center gap-4 font-sans">
          <a
            href="#works"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-emerald-400 px-7 py-3.5 text-sm font-semibold text-neutral-950 shadow-[0_0_26px_rgba(45,212,191,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(45,212,191,0.5)]">
            <span>View my work</span>
            <ArrowDownRight size={15} />
          </a>

          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-full border border-black/15 dark:border-white/15 bg-white/50 dark:bg-[#141414]/80 px-7 py-3.5 text-sm font-medium text-[#0d0d0d] dark:text-[#f0eeea] transition-colors hover:border-black dark:hover:border-white/40">
            <span>About me</span>
            <ArrowUpRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
