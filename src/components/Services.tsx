import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const SERVICES = [
  {
    num: "01",
    title: "Product Design",
    description:
      "End-to-end product thinking from business requirements and user flows to finished multi-screen web and mobile applications.",
    image: "/gen-late-rides.png"
  },
  {
    num: "02",
    title: "Enterprise SaaS & B2B Dashboards",
    description:
      "Turning dense spreadsheets, KPIs, and multi-role permissions into clear dashboards, tables, and filters teams actually enjoy using.",
    image: "/gen-volvo-connect.png"
  },
  {
    num: "03",
    title: "AI & Industrial Monitoring UX",
    description:
      "Designing practical interfaces for AI models and live monitoring—showing confidence cues, floor maps, and clear triage controls.",
    image: "/gen-fire-detection.png"
  },
  {
    num: "04",
    title: "Design Systems & UI Kits",
    description:
      "Building modular Figma component libraries with Auto Layout and clean tokens that map 1:1 to React and Tailwind CSS.",
    image: "/service-design-system.jpg"
  },
  {
    num: "05",
    title: "Prototyping & Frontend Handoff",
    description:
      "With hands-on React and TypeScript experience, I deliver documented edge states, specs, and responsive layouts ready for engineering.",
    image: "/service-prototyping.png"
  }
];

function ServiceRow({
  service,
  idx,
  reduceMotion
}: {
  service: (typeof SERVICES)[number];
  idx: number;
  reduceMotion: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-8, 8]);

  return (
    <motion.div
      ref={rowRef}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
      style={{
        top: `calc(4rem + ${idx * 12}px)`,
        zIndex: idx + 1
      }}
      className="sticky grid gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:items-center border-t border-black/[0.08] dark:border-[#2d2d2d] bg-[#f7f5f2] dark:bg-[#0b0b0b]">
      {/* Left: Number + Title (Flat Editorial Row, No Card Box) */}
      <div className="lg:col-span-4 space-y-2">
        <span className="font-mono text-xs text-[#787876] block">{service.num}</span>
        <h3 className="font-sans text-2xl sm:text-3xl font-medium tracking-tight text-[#0d0d0d] dark:text-[#f0eeea]">
          {service.title}
        </h3>
      </div>

      {/* Middle: Description */}
      <div className="lg:col-span-4">
        <p className="text-sm sm:text-base text-[#525252] dark:text-[#a6a5a2] leading-relaxed">
          {service.description}
        </p>
      </div>

      {/* Right: Parallax Image */}
      <div className="lg:col-span-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#0e1015]">
          <motion.img
            src={service.image}
            alt={service.title}
            loading="lazy"
            style={{ y }}
            className="h-full w-full object-contain will-change-transform"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section
      id="services"
      data-cursor="Services & Craft"
      className="px-6 pt-20 pb-12 sm:px-10 sm:pt-24 lg:px-14">
      <div className="mx-auto max-w-[1160px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end pb-12">
          <h2 className="font-serif italic text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#0d0d0d] dark:text-[#f0eeea]">
            Services
          </h2>

          <p className="max-w-md text-sm sm:text-base text-[#525252] dark:text-[#a6a5a2] sm:text-right leading-relaxed">
            From first sketch to launch day, five ways I help product teams and founders bring their ideas to life.
          </p>
        </div>

        {/* Flat Sticky Stacking Rows */}
        <div className="relative border-b border-black/[0.08] dark:border-[#2d2d2d]">
          {SERVICES.map((service, idx) => (
            <ServiceRow
              key={service.num}
              service={service}
              idx={idx}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
