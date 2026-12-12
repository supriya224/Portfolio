import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const RESUME_URL =
  "https://drive.google.com/file/d/16aIW0JW7OLZT10-j0VBp9X_Y5WInYsvL/view?usp=sharing";
const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="px-6 py-20 sm:px-10 sm:py-28 lg:px-14">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
        className="mx-auto max-w-[1280px] text-center">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#787876]">
          04 · Contact
        </span>

        <h2 className="mt-4 font-serif text-5xl sm:text-7xl lg:text-[84px] font-normal tracking-tight leading-[0.98] text-[#0d0d0d] dark:text-[#f0eeea]">
          Let&apos;s build{" "}
          <span className="italic text-[#525252] dark:text-[#a6a5a2]">something</span>{" "}
          great
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base sm:text-lg text-[#525252] dark:text-[#a6a5a2] leading-relaxed">
          Feel free to reach out anytime—I&apos;m open to Product Design roles and always happy to chat about enterprise SaaS, AI products, or mobile apps.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4 font-sans">
          <a
            href="mailto:supriyam224@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-emerald-400 px-7 py-3.5 text-sm font-semibold text-neutral-950 shadow-[0_0_24px_rgba(45,212,191,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(45,212,191,0.42)]">
            <span>Start a conversation</span>
            <ArrowUpRight size={15} />
          </a>

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-black/15 dark:border-[#2d2d2d] px-7 py-3.5 text-sm font-medium text-[#0d0d0d] dark:text-[#f0eeea] transition-colors hover:border-black dark:hover:border-white/40">
            <span>View resume</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

