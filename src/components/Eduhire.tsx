import { useState } from "react";
import { Check, Minus, X } from "lucide-react";
import EditorialCaseStudy, { type CaseStudySection } from "./shared/EditorialCaseStudy";
import ScreenProblemSolving, { type ScreenProblemItem } from "./shared/ScreenProblemSolving";
import UserFlowChart, { type FlowEdge, type FlowNode } from "./shared/UserFlowChart";

const EDUHIRE_FIGMA_URL =
  "https://www.figma.com/design/gD7WTRylKSftCvHBxLXdO5/Edu-app?node-id=4-2005&p=f&t=FaHpuwvlgMSUuaYK-0";

const DESIGN_THINKING_PHASES = [
  {
    id: "empathize",
    step: "01",
    title: "Empathize",
    summary: "Understanding why learners drop off mid-course and feel unprepared for interviews.",
    activities: [
      "Interviewed 12 final-year students and early-career job seekers using mobile learning apps.",
      "Audited common drop-off points across video-heavy courses and separate AI chat tools."
    ],
    insight: "Learners don't quit from lack of motivation—they quit when they get stuck on a concept and have to leave the app to search for answers."
  },
  {
    id: "define",
    step: "02",
    title: "Define",
    summary: "Framing the core problem around calm discovery, clear progress, and in-context help.",
    activities: [
      "Synthesized pain points into two primary personas: Fresh Graduate and Working Upskiller.",
      "Defined the core HMW: 'How might we keep video learning, AI Q&A, and interview prep in one focused mobile flow?'"
    ],
    insight: "Reducing top-level navigation to 4 clear hubs eliminated decision fatigue compared to 20+ category carousels."
  },
  {
    id: "ideate",
    step: "03",
    title: "Ideate",
    summary: "Exploring skill-path navigation, slide-up AI tutor drawers, and transparent checkout.",
    activities: [
      "Sketched multiple entry models: catalog-first vs. goal-based skill paths.",
      "Designed an in-lesson AI Tutor drawer that reads the active module context for instant quizzes and interview prompts."
    ],
    insight: "Treating the AI Tutor as an inline study companion—rather than a separate chatbot tab—kept learners in flow."
  },
  {
    id: "prototype",
    step: "04",
    title: "Prototype",
    summary: "Building the royal-blue (#1D4ED8) mobile UI system and interactive Figma flows.",
    activities: [
      "Created reusable mobile components for course cards, progress rings, AI chat bubbles, and cart summaries.",
      "Connected onboarding, skill discovery, AI study sessions, cart, and payment into an end-to-end Figma prototype."
    ],
    insight: "Consistent card density and high-contrast typography made dense syllabus and pricing screens easy to scan on small phones."
  },
  {
    id: "test",
    step: "05",
    title: "Test",
    summary: "Validating task completion across course discovery, AI Q&A, and enrollment.",
    activities: [
      "Ran moderated usability walkthroughs on the clickable Figma prototype with 6 target learners.",
      "Refined cart price breakdown hierarchy and added quick-prompt chips inside the AI Tutor drawer."
    ],
    insight: "Prompt chips ('Summarize lesson', 'Mock interview Q') cut hesitation and helped first-time users engage with the AI Tutor immediately."
  }
] as const;

const EDU_SCREEN_SOLUTIONS: ScreenProblemItem[] = [
  {
    id: "edu-onboarding",
    step: "01",
    screen: "Onboarding & Goal",
    stage: "Empathize + Define",
    problem: "New learners drop off when forced to browse 50+ generic categories before seeing relevant courses.",
    thinking: "Asked: what if the first 2 taps captured the learner's target career role and tailored the home feed immediately?",
    solution: "Designed a 3-step welcome flow with role-based skill goal selection that personalizes recommended paths right away."
  },
  {
    id: "edu-home",
    step: "02",
    screen: "Home & Skill Paths",
    stage: "Define + Ideate",
    problem: "Competing horizontal carousels and promo banners create visual noise and decision fatigue on small phones.",
    thinking: "Replaced marketplace clutter with a calm, goal-first hierarchy prioritizing active progress and structured tracks.",
    solution: "Built a clean dashboard with a pinned 'Resume Lesson' card, clear progress rings, and curated skill tracks."
  },
  {
    id: "edu-player",
    step: "03",
    screen: "Lesson Player",
    stage: "Ideate + Prototype",
    problem: "Long video lectures feel overwhelming on mobile when chapters, notes, and next steps are buried in tabs.",
    thinking: "Kept the video viewport distraction-free while surfacing chapter markers and an expandable syllabus drawer.",
    solution: "Added timestamped chapter pills, 1-tap bookmarking, and an inline trigger to summon the AI Tutor."
  },
  {
    id: "edu-ai-tutor",
    step: "04",
    screen: "AI Study Tutor",
    stage: "Prototype + Test",
    problem: "Switching to an external AI app breaks study focus and loses context of the current lesson topic.",
    thinking: "Tested an inline slide-up drawer with quick-prompt chips so users don't have to type long prompts on mobile.",
    solution: "Designed a context-aware AI drawer with 'Summarize', 'Concept Quiz', and 'Mock Interview Q' chips inside the lesson."
  },
  {
    id: "edu-cart",
    step: "05",
    screen: "Course Cart",
    stage: "Define + Ideate",
    problem: "Hidden fees, unclear bundle rules, and aggressive upsells cause learners to abandon checkout.",
    thinking: "Focused on transparency: every rupee/dollar, promo discount, and lifetime access term should be readable at a glance.",
    solution: "Created a clean cart summary with inline coupon validation, clear itemized totals, and 1-tap wishlist saving."
  },
  {
    id: "edu-payment",
    step: "06",
    screen: "Payment & Start",
    stage: "Prototype + Test",
    problem: "Multi-page payment forms feel slow on mobile and leave users stranded on a generic 'Thank you' screen.",
    thinking: "Connected payment confirmation directly back to Lesson 01 so momentum carries straight into learning.",
    solution: "Built a 2-tap UPI/Card/Wallet checkout sheet followed by a confirmation screen with a direct 'Start Lesson 01' CTA."
  }
];

type SupportLevel = "full" | "partial" | "none";

const COMPETITORS: {
  name: string;
  highlight?: boolean;
  tagline: string;
  scores: Record<string, SupportLevel>;
}[] = [
  {
    name: "EduHire",
    highlight: true,
    tagline: "Goal-first skill paths + in-context AI tutor",
    scores: {
      skillPaths: "full",
      aiTutor: "full",
      interviewPrep: "full",
      calmMobileUi: "full",
      transparentCheckout: "full"
    }
  },
  {
    name: "Coursera",
    tagline: "Academic breadth, heavy mobile navigation",
    scores: {
      skillPaths: "full",
      aiTutor: "partial",
      interviewPrep: "none",
      calmMobileUi: "partial",
      transparentCheckout: "partial"
    }
  },
  {
    name: "Udemy",
    tagline: "Massive marketplace, noisy discovery",
    scores: {
      skillPaths: "none",
      aiTutor: "none",
      interviewPrep: "partial",
      calmMobileUi: "none",
      transparentCheckout: "partial"
    }
  },
  {
    name: "LinkedIn Learning",
    tagline: "Career-aligned, limited interactive practice",
    scores: {
      skillPaths: "full",
      aiTutor: "partial",
      interviewPrep: "partial",
      calmMobileUi: "partial",
      transparentCheckout: "full"
    }
  }
];

const COMPETITIVE_ROWS = [
  { key: "skillPaths", label: "Structured Skill Paths" },
  { key: "aiTutor", label: "In-Context AI Study Tutor" },
  { key: "interviewPrep", label: "Lesson-Tied Interview Prep" },
  { key: "calmMobileUi", label: "Calm, Uncluttered Mobile UI" },
  { key: "transparentCheckout", label: "Clear Cart & Price Breakdown" }
];

const PERSONAS = {
  graduate: {
    title: "Final-Year Student / Job Seeker",
    subtitle: "Needs structured skills and interview confidence without juggling 4 apps",
    goals: [
      "Follow a clear step-by-step path from fundamentals to interview readiness.",
      "Ask quick AI follow-up questions the moment a video concept feels confusing.",
      "Practice role-specific interview prompts tied directly to completed lessons."
    ],
    frustrations: [
      "Endless course carousels make it hard to know which course actually matters for a job.",
      "Switching between a video app and an external AI chat breaks focus."
    ]
  },
  upskiller: {
    title: "Working Professional (Upskiller)",
    subtitle: "Studies in 15-minute mobile bursts during commutes or evenings",
    goals: [
      "Resume the exact lesson and see real completion progress at a glance.",
      "Generate quick AI summaries and micro-quizzes to retain concepts fast.",
      "Review transparent course pricing and enroll in under a minute."
    ],
    frustrations: [
      "Cluttered menus and aggressive upsell popups waste limited study time.",
      "Hidden fees or confusing subscription tiers create checkout friction."
    ]
  }
};

const IA_BRANCHES = [
  {
    hub: "01 · Onboarding",
    root: "Welcome & Skill Goal",
    children: ["Splash & Value Prop", "Sign In / Sign Up", "Select Career Goal", "Recommended Path"]
  },
  {
    hub: "02 · Discover",
    root: "Home & Skill Paths",
    children: ["Curated Skill Tracks", "Search & Topic Filters", "Course Detail & Syllabus", "Instructor & Reviews"]
  },
  {
    hub: "03 · Learn + AI",
    root: "Active Lesson & Tutor",
    children: ["Video & Module Player", "In-Context AI Tutor Drawer", "Quick Summaries & Quizzes", "Mock Interview Prompts"]
  },
  {
    hub: "04 · Enroll",
    root: "Cart & Checkout",
    children: ["Course Cart Summary", "Coupon & Price Breakdown", "Payment Method Selection", "Enrollment Confirmation"]
  }
];

const EDU_FLOW_GRAPHS: Record<
  "learning" | "enrollment",
  { viewBox: string; nodes: FlowNode[]; edges: FlowEdge[] }
> = {
  learning: {
    viewBox: "0 0 880 540",
    nodes: [
      { id: "start", kind: "pill", x: 110, y: 80, w: 152, h: 52, label: ["Learner opens", "EduHire app"] },
      { id: "path", kind: "screen", x: 330, y: 80, w: 148, h: 58, label: ["Skill Path", "Dashboard"] },
      { id: "lesson", kind: "screen", x: 545, y: 80, w: 148, h: 58, label: ["Active Lesson", "Video Player"] },
      { id: "stuck", kind: "diamond", x: 545, y: 220, w: 128, h: 88, label: ["Stuck on", "concept?"] },
      { id: "ai", kind: "system", x: 755, y: 220, w: 144, h: 56, label: ["In-Context", "AI Tutor"] },
      { id: "quiz", kind: "io", x: 755, y: 355, w: 144, h: 56, label: ["Concept Quiz", "& Summary"] },
      { id: "ready", kind: "diamond", x: 545, y: 355, w: 128, h: 88, label: ["Ready for", "interview?"] },
      { id: "mock", kind: "io", x: 545, y: 480, w: 148, h: 54, label: ["AI Mock", "Interview Q&A"] },
      { id: "end", kind: "pill", x: 300, y: 480, w: 156, h: 52, label: ["Skill Mastery", "Updated"] }
    ],
    edges: [
      { id: "l1", d: "M 186 80 H 254" },
      { id: "l2", d: "M 404 80 H 469" },
      { id: "l3", d: "M 545 109 V 174" },
      { id: "l4", d: "M 609 220 H 681", label: "yes", labelX: 644, labelY: 204 },
      { id: "l5", d: "M 755 248 V 325" },
      { id: "l6", d: "M 681 355 H 611" },
      { id: "l7", d: "M 545 264 V 309", label: "no", labelX: 566, labelY: 286 },
      { id: "l8", d: "M 481 355 H 330 V 136 H 545 V 111", label: "no", labelX: 405, labelY: 339 },
      { id: "l9", d: "M 545 399 V 451", label: "yes", labelX: 566, labelY: 425 },
      { id: "l10", d: "M 471 480 H 380" }
    ]
  },
  enrollment: {
    viewBox: "0 0 880 600",
    nodes: [
      { id: "start", kind: "pill", x: 110, y: 80, w: 156, h: 52, label: ["Learner browses", "skill tracks"] },
      { id: "detail", kind: "screen", x: 330, y: 80, w: 148, h: 58, label: ["Course Detail", "& Syllabus"] },
      { id: "cart", kind: "diamond", x: 545, y: 80, w: 128, h: 88, label: ["Add to", "cart?"] },
      { id: "checkout", kind: "screen", x: 545, y: 225, w: 148, h: 58, label: ["Course Cart", "& Breakdown"] },
      { id: "acct", kind: "diamond", x: 545, y: 355, w: 128, h: 88, label: ["Learner has", "an account?"] },
      { id: "login", kind: "io", x: 755, y: 355, w: 148, h: 56, label: ["Login &", "Auth verified"] },
      { id: "signup", kind: "io", x: 545, y: 475, w: 148, h: 56, label: ["Quick Email", "/ OTP Sign Up"] },
      { id: "gateway", kind: "system", x: 330, y: 475, w: 144, h: 56, label: ["Payment", "Gateway"] },
      { id: "success", kind: "diamond", x: 150, y: 475, w: 116, h: 84, label: ["Success?"] },
      { id: "end", kind: "pill", x: 150, y: 568, w: 156, h: 48, label: ["Enrolled &", "Start Lesson 01"] }
    ],
    edges: [
      { id: "e1", d: "M 188 80 H 254" },
      { id: "e2", d: "M 404 80 H 479" },
      { id: "e3", d: "M 545 36 V 16 H 330 V 49", label: "no", labelX: 438, labelY: 16 },
      { id: "e4", d: "M 545 124 V 194", label: "yes", labelX: 566, labelY: 158 },
      { id: "e5", d: "M 545 254 V 309" },
      { id: "e6", d: "M 609 355 H 681", label: "yes", labelX: 644, labelY: 339 },
      { id: "e7", d: "M 755 383 V 535 H 330 V 505" },
      { id: "e8", d: "M 545 399 V 445", label: "no", labelX: 566, labelY: 422 },
      { id: "e9", d: "M 471 475 H 404" },
      { id: "e10", d: "M 258 475 H 210" },
      { id: "e11", d: "M 150 433 V 412 H 330 V 445", label: "no", labelX: 240, labelY: 412 },
      { id: "e12", d: "M 150 517 V 542", label: "yes", labelX: 170, labelY: 529 }
    ]
  }
};

function SupportBadge({ level }: { level: SupportLevel }) {
  if (level === "full") {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600/12 text-blue-600 dark:bg-blue-400/15 dark:text-blue-300">
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="sr-only">Full support</span>
      </span>
    );
  }
  if (level === "partial") {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/12 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300">
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="sr-only">Partial support</span>
      </span>
    );
  }
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/[0.05] text-[#8c8c8a] dark:bg-white/[0.06]">
      <X className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="sr-only">Not supported</span>
    </span>
  );
}

export default function EduHire() {
  const [phaseId, setPhaseId] = useState<(typeof DESIGN_THINKING_PHASES)[number]["id"]>("empathize");
  const [personaTab, setPersonaTab] = useState<"graduate" | "upskiller">("graduate");
  const [flowTab, setFlowTab] = useState<"learning" | "enrollment">("learning");

  const activePhase = DESIGN_THINKING_PHASES.find((p) => p.id === phaseId) ?? DESIGN_THINKING_PHASES[0];
  const activePersona = PERSONAS[personaTab];
  const activeFlowGraph = EDU_FLOW_GRAPHS[flowTab];

  const sections: CaseStudySection[] = [
    {
      id: "background",
      title: "Work Background",
      subtitle: "Designing a mobile-first learning and career-readiness companion.",
      paragraphs: [
        "EduHire is an AI-powered e-learning mobile concept focused on helping students and early-career job seekers bridge the gap between watching video courses and actually feeling ready for interviews.",
        "Most learning apps pack too many competing menus, locked paywalls, and long course lists onto a small phone screen. My goal was to keep course discovery calm, show clear progress, and put an AI study tutor right inside the learning flow."
      ],
      bullets: [
        {
          label: "Focused Discovery",
          text: "Structured courses by clear skill paths instead of endless horizontal carousels."
        },
        {
          label: "In-Context AI Tutor",
          text: "Placed the AI assistant inside active lessons so learners can ask follow-up questions without leaving their module."
        },
        {
          label: "Clean Checkout & Enrollment",
          text: "Simplified cart and enrollment screens with clear price breakdowns and zero hidden steps."
        }
      ],
      media: [
        {
          type: "image",
          src: "/BrandEdu.png",
          alt: "EduHire Brand Identity and Typography",
          contain: true,
          caption: "Brand identity, royal-blue palette, and mobile typography scale."
        }
      ]
    },
    {
      id: "design-thinking",
      title: "Design Thinking Process",
      subtitle: "Five iterative stages from learner interviews to validated mobile flows.",
      paragraphs: [
        "Rather than jumping straight into UI screens, I followed a five-stage Design Thinking process to uncover why mobile learners abandon courses and how AI can support comprehension without overwhelming the interface."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876]">
                  5-STAGE PROCESS · INTERACTIVE
                </span>
                <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400">
                  SELECT A STAGE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {DESIGN_THINKING_PHASES.map((phase) => {
                  const isActive = phase.id === phaseId;
                  return (
                    <button
                      key={phase.id}
                      type="button"
                      onClick={() => setPhaseId(phase.id)}
                      className={`rounded-xl p-3 text-left transition-all border ${
                        isActive
                          ? "border-blue-600/40 bg-blue-600 text-white dark:border-blue-400/50 dark:bg-blue-500"
                          : "border-transparent bg-[#f7f5f2] dark:bg-[#1b1b1e] text-[#0d0d0d] dark:text-[#f0eeea] hover:border-black/15 dark:hover:border-white/15"
                      }`}>
                      <span
                        className={`font-mono text-[10px] tracking-[0.2em] block ${
                          isActive ? "text-blue-100" : "text-blue-600 dark:text-blue-400"
                        }`}>
                        {phase.step}
                      </span>
                      <span className="font-sans text-sm font-medium mt-0.5 block">
                        {phase.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-4 sm:p-5 space-y-4">
                <div>
                  <h3 className="font-sans text-lg font-medium text-[#0d0d0d] dark:text-[#f0eeea]">
                    {activePhase.step} · {activePhase.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525252] dark:text-[#9c9b98] mt-1">
                    {activePhase.summary}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#787876] block">
                      KEY ACTIVITIES
                    </span>
                    <ul className="space-y-1.5 text-xs text-[#3f3f46] dark:text-[#c8c7c4] leading-relaxed">
                      {activePhase.activities.map((act) => (
                        <li key={act}>• {act}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-lg border border-blue-600/15 dark:border-blue-400/20 bg-white/80 dark:bg-[#131315] p-3.5 space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 block">
                      CORE TAKEAWAY
                    </span>
                    <p className="text-xs text-[#262626] dark:text-[#d4d3cf] leading-relaxed">
                      {activePhase.insight}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        },
        {
          type: "custom",
          render: () => <ScreenProblemSolving items={EDU_SCREEN_SOLUTIONS} accent="blue" />
        }
      ]
    },
    {
      id: "competitive-analysis",
      title: "Competitive Analysis",
      subtitle: "Benchmarking EduHire against major mobile e-learning platforms.",
      paragraphs: [
        "I audited leading learning platforms to see where mobile learners lose momentum. While existing apps offer deep catalogs, they treat AI assistance and interview readiness as disconnected afterthoughts—and crowd small screens with promotional banners."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876]">
                  FEATURE & UX BENCHMARK
                </span>
                <div className="flex items-center gap-4 font-mono text-[10px] text-[#787876]">
                  <span className="inline-flex items-center gap-1.5">
                    <SupportBadge level="full" /> Full
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <SupportBadge level="partial" /> Partial
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <SupportBadge level="none" /> Missing
                  </span>
                </div>
              </div>

              {/* Mobile Card List (< 640px) */}
              <div className="sm:hidden space-y-3">
                {COMPETITIVE_ROWS.map((row) => (
                  <div
                    key={row.key}
                    className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-3.5 space-y-2.5 border border-black/[0.05] dark:border-white/[0.06]">
                    <p className="font-sans text-xs font-medium text-[#0d0d0d] dark:text-[#f0eeea]">
                      {row.label}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {COMPETITORS.map((comp) => (
                        <div
                          key={`${row.key}-m-${comp.name}`}
                          className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 ${
                            comp.highlight
                              ? "bg-blue-600/10 dark:bg-blue-400/10 border border-blue-600/25 dark:border-blue-400/25"
                              : "bg-white dark:bg-[#131315]"
                          }`}>
                          <span
                            className={`font-mono text-[10px] ${
                              comp.highlight
                                ? "text-blue-600 dark:text-blue-400 font-semibold"
                                : "text-[#525252] dark:text-[#9c9b98]"
                            }`}>
                            {comp.name}
                          </span>
                          <SupportBadge level={comp.scores[row.key]} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table (>= 640px) */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-black/[0.08] dark:border-white/[0.08]">
                      <th className="py-3 pr-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#787876] font-normal">
                        Capability
                      </th>
                      {COMPETITORS.map((comp) => (
                        <th key={comp.name} className="px-3 py-3 text-center">
                          <span
                            className={`font-sans text-xs sm:text-sm font-medium block ${
                              comp.highlight
                                ? "text-blue-600 dark:text-blue-400"
                                : "text-[#0d0d0d] dark:text-[#f0eeea]"
                            }`}>
                            {comp.name}
                          </span>
                          <span className="font-mono text-[10px] text-[#787876] font-normal block mt-0.5">
                            {comp.highlight ? "Target Concept" : "Benchmark"}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
                    {COMPETITIVE_ROWS.map((row) => (
                      <tr key={row.key}>
                        <td className="py-3.5 pr-4 text-xs sm:text-sm text-[#262626] dark:text-[#d4d3cf]">
                          {row.label}
                        </td>
                        {COMPETITORS.map((comp) => (
                          <td
                            key={`${row.key}-${comp.name}`}
                            aria-label={`${comp.name}: ${comp.scores[row.key]} support`}
                            className={`px-3 py-3.5 text-center ${
                              comp.highlight ? "bg-blue-600/[0.04] dark:bg-blue-400/[0.05]" : ""
                            }`}>
                            <div className="flex justify-center">
                              <SupportBadge level={comp.scores[row.key]} />
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <div className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-4 space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 block">
                    OPPORTUNITY GAP 01
                  </span>
                  <p className="text-xs text-[#3f3f46] dark:text-[#c8c7c4] leading-relaxed">
                    Competitors separate video lessons from interview prep. EduHire ties AI mock questions directly to each completed module.
                  </p>
                </div>
                <div className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-4 space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 block">
                    OPPORTUNITY GAP 02
                  </span>
                  <p className="text-xs text-[#3f3f46] dark:text-[#c8c7c4] leading-relaxed">
                    Marketplace apps overwhelm mobile screens with endless carousels. EduHire leads with structured, outcome-driven skill tracks.
                  </p>
                </div>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: "personas",
      title: "Learner Personas",
      subtitle: "Designing for both fresh graduates and time-strapped professionals.",
      paragraphs: [
        "Every screen in EduHire was shaped around two distinct mobile study behaviors: students building job-ready foundations and working professionals upskilling in short daily sessions."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876]">
                  WORKING PERSONAS
                </span>
                <div className="flex gap-1.5 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] p-1 font-mono text-xs">
                  {(
                    [
                      { id: "graduate", label: "Job Seeker" },
                      { id: "upskiller", label: "Upskiller" }
                    ] as const
                  ).map((role) => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setPersonaTab(role.id)}
                      className={`rounded-md px-3 py-1.5 transition-all ${
                        personaTab === role.id
                          ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-semibold"
                          : "text-neutral-500 hover:text-black dark:hover:text-white"
                      }`}>
                      {role.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-sans text-xl font-medium text-[#0d0d0d] dark:text-[#f0eeea]">
                    {activePersona.title}
                  </h3>
                  <p className="text-xs text-[#686868] dark:text-[#8c8c8a] mt-0.5">
                    {activePersona.subtitle}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 pt-2">
                  <div className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-4 space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 block">
                      GOALS
                    </span>
                    <ul className="space-y-2 text-xs text-[#3f3f46] dark:text-[#c8c7c4] leading-relaxed">
                      {activePersona.goals.map((goal) => (
                        <li key={goal}>• {goal}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-4 space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400 block">
                      FRICTION
                    </span>
                    <ul className="space-y-2 text-xs text-[#3f3f46] dark:text-[#c8c7c4] leading-relaxed">
                      {activePersona.frustrations.map((frust) => (
                        <li key={frust}>• {frust}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: "information-architecture",
      title: "Information Architecture",
      subtitle: "Four focused hubs keeping discovery, learning, and checkout shallow.",
      paragraphs: [
        "To prevent mobile menu bloat, I flattened EduHire's hierarchy into four primary hubs. Learners are never more than two taps away from resuming a lesson, opening the AI Tutor, or reviewing their cart."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876]">
                  APP INFORMATION ARCHITECTURE
                </span>
                <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400">
                  4 PRIMARY HUBS
                </span>
              </div>

              <div className="rounded-xl border border-blue-600/25 dark:border-blue-400/25 bg-blue-600/[0.05] dark:bg-blue-400/[0.06] px-4 py-3 text-center">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 block">
                  ENTRY ROOT
                </span>
                <p className="font-sans text-sm font-medium text-[#0d0d0d] dark:text-[#f0eeea] mt-0.5">
                  EduHire Mobile App · Goal-Based Home
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {IA_BRANCHES.map((branch) => (
                  <div
                    key={branch.hub}
                    className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-4 space-y-3">
                    <div className="border-b border-black/[0.07] dark:border-white/[0.07] pb-2.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 block">
                        {branch.hub}
                      </span>
                      <h4 className="font-sans text-sm font-medium text-[#0d0d0d] dark:text-[#f0eeea] mt-0.5">
                        {branch.root}
                      </h4>
                    </div>
                    <ul className="space-y-1.5">
                      {branch.children.map((child) => (
                        <li
                          key={child}
                          className="rounded-lg bg-white dark:bg-[#131315] px-2.5 py-1.5 text-xs text-[#3f3f46] dark:text-[#c8c7c4] border border-black/[0.05] dark:border-white/[0.05]">
                          {child}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: "user-flow",
      title: "User Flow",
      subtitle: "End-to-end journeys from skill discovery and AI study to enrollment.",
      fullWidth: true,
      paragraphs: [
        "I mapped the two highest-frequency journeys in EduHire—studying with the in-context AI Tutor and enrolling in a new course—to eliminate dead ends and unnecessary confirmation modals."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876]">
                  CORE MOBILE FLOWS
                </span>
                <div className="flex gap-1.5 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] p-1 font-mono text-xs">
                  {(
                    [
                      { id: "learning", label: "AI Study Flow" },
                      { id: "enrollment", label: "Enrollment Flow" }
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFlowTab(tab.id)}
                      className={`rounded-md px-3 py-1.5 transition-all ${
                        flowTab === tab.id
                          ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-semibold"
                          : "text-neutral-500 hover:text-black dark:hover:text-white"
                      }`}>
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <UserFlowChart
                viewBox={activeFlowGraph.viewBox}
                nodes={activeFlowGraph.nodes}
                edges={activeFlowGraph.edges}
                markerId={`edu-arrow-${flowTab}`}
                accent="blue"
                brand="eduhire"
              />
            </div>
          )
        }
      ]
    },
    {
      id: "ai-learning",
      title: "AI Study & Discovery",
      subtitle: "Helping learners stay unstuck and track real progress.",
      paragraphs: [
        "When learners hit a tough concept, switching to another app breaks focus. I designed the EduHire AI Tutor as a lightweight conversational drawer where students can request quick summaries, practice quiz questions, or interview prompts tied directly to their current topic."
      ],
      media: [
        {
          type: "image",
          src: "/EduAi.png",
          alt: "EduHire AI Tutor Interface",
          contain: true,
          caption: "AI study assistant and interactive Q&A inside the learning flow."
        },
        {
          type: "image",
          src: "/Main-Edu.png",
          alt: "EduHire Main Course Discovery Screens",
          contain: true,
          caption: "Course discovery, progress cards, and lesson navigation."
        }
      ]
    },
    {
      id: "outcome",
      title: "The Outcome",
      subtitle: "End-to-end mobile flows from onboarding to enrollment.",
      paragraphs: [
        "The final mobile UI kit covers onboarding, course browsing, AI-assisted study sessions, cart management, and checkout—built on a consistent royal-blue (#1D4ED8) and crisp neutral component system."
      ],
      media: [
        {
          type: "image",
          src: "/Edu-cart.png",
          alt: "EduHire Course Cart Screen",
          contain: true,
          lightBg: true,
          caption: "Course cart and enrollment summary."
        },
        {
          type: "image",
          src: "/Edu-Payment.png",
          alt: "EduHire Payment Flow",
          contain: true,
          lightBg: true,
          caption: "Clean payment and confirmation flow."
        }
      ]
    }
  ];

  return (
    <EditorialCaseStudy
      title="EduHire — AI E-Learning App"
      overview="An AI-powered mobile learning and interview-preparation experience — combining structured skill paths, clear progress tracking, and an in-context AI study tutor."
      meta={[
        { label: "PROJECT TYPE", value: "Conceptual Mobile Product" },
        { label: "MY ROLE", value: "Product & UI/UX Designer" },
        { label: "PLATFORM", value: "iOS & Android Mobile App" },
        { label: "FOCUS", value: "E-Learning UX · AI Tutor · Mobile UI System" }
      ]}
      ctaLabel="View Full Design in Figma"
      ctaHref={EDUHIRE_FIGMA_URL}
      heroImage="/gen-eduhire.png"
      heroAlt="EduHire Mobile Application Showcase"
      sections={sections}
      nextProject={{
        title: "Fire Detection Live App",
        description:
          "2D spatial floor map turning live AI fire and smoke alerts into fast warehouse action.",
        image: "/gen-fire-detection.png",
        link: "/fire"
      }}
    />
  );
}
