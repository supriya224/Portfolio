import { useState } from "react";
import CobotShowcaseVisual from "./shared/CobotShowcaseVisual";
import EditorialCaseStudy, { type CaseStudySection } from "./shared/EditorialCaseStudy";
import ScreenProblemSolving, { type ScreenProblemItem } from "./shared/ScreenProblemSolving";
import UserFlowChart, { type FlowEdge, type FlowNode } from "./shared/UserFlowChart";

const TAB_ACTIVE_CLASS =
  "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-semibold";
const TAB_INACTIVE_CLASS = "text-neutral-500 hover:text-black dark:hover:text-white";
const renderCobotHero = () => <CobotShowcaseVisual />;

const PERSONAS = {
  admin: {
    title: "Admin / Automation Engineer",
    subtitle: "Configures vision models, PLC thresholds, and plant-wide quality telemetry",
    goals: [
      "Create inspection projects, capture training images, and train Standard / Strong AI profiles.",
      "Validate live camera confidence overlays and lock Release Targets before floor deployment.",
      "Audit hardware/PLC/line settings, immutable Activity Logs, and latency against the 35 ms SLA."
    ],
    frustrations: [
      "Legacy tools bury model training, PLC diagnostics, and history logs in fragmented terminal windows.",
      "No clear release gate means untested models can accidentally reach live production lines."
    ]
  },
  operator: {
    title: "Factory-Floor Operator",
    subtitle: "Runs released inspection jobs on Cell-04A / Line 02 under high-glare shift conditions",
    goals: [
      "Sign in fast with Employee ID, pick active shift, and start/stop PLC production cycles in one tap.",
      "Read unmistakable OK, NOT OK, and Uncertain / No Part verdicts from across the workstation.",
      "Track only personal shift output and export read-only My Production History."
    ],
    frustrations: [
      "Seeing engineering settings and model parameters on the floor causes hesitation and accidental edits.",
      "Low-contrast UIs wash out under overhead factory lighting."
    ]
  }
};

const DESIGN_THINKING_STAGES = [
  {
    id: "empathize",
    step: "01",
    title: "Empathize & Define",
    summary: "Mapped the distinct mental models of a factory-floor Operator vs. an Automation Engineer.",
    points: [
      "Operators need fast scanning, large Start/Stop targets, zero distractions, and personal shift accountability.",
      "Admins need precision control over training, live testing, hardware/PLC diagnostics, and auditability."
    ]
  },
  {
    id: "ideate",
    step: "02",
    title: "Ideate & Info Architecture",
    summary: "Separated the platform into two strictly locked role shells.",
    points: [
      "Full 10-module Admin Console: Dashboard, Projects, Capture, Train, Live Testing, Production, History & Reports, Analytics, Operators, Settings.",
      "Minimal 4-screen Operator Mode: Sign-In, Production Hub, Production Run, and My History."
    ]
  },
  {
    id: "prototype",
    step: "03",
    title: "Prototype & Iterate",
    summary: "Standardized a dual-theme Precision-Industrial design system across 35+ screens.",
    points: [
      "Iterated on real hardware constraints: horizontal scroll tables for trigger/latency logs and non-blocking background training status.",
      "Added explicit Release Target popups to gate unverified models from reaching Line 02."
    ]
  }
] as const;

const COBOT_SCREEN_SOLUTIONS: ScreenProblemItem[] = [
  {
    id: "cobot-projects",
    step: "01",
    screen: "Projects & Capture",
    stage: "Empathize + Define",
    problem: "Engineers struggled to track which inspection projects were drafted, training, or safely released.",
    thinking: "Introduced explicit lifecycle status badges and a linear Create → Capture → Train progression.",
    solution: "Built searchable project cards with status pills and a guided image-capture workspace."
  },
  {
    id: "cobot-train",
    step: "02",
    screen: "Background Training",
    stage: "Ideate + Prototype",
    problem: "Modal training loaders blocked engineers from inspecting other lines while models trained.",
    thinking: "Moved training progress to a non-blocking status bar with Standard / Strong profile selection.",
    solution: "Engineers choose Standard or Strong profiles and continue working while amber training telemetry updates live."
  },
  {
    id: "cobot-live-test",
    step: "03",
    screen: "Live Test & Release Gate",
    stage: "Prototype + Test",
    problem: "Unvalidated models could be pushed to floor operators without checking confidence thresholds.",
    thinking: "Paired live camera confidence overlays with an explicit Release Targets confirmation modal.",
    solution: "Admins verify OK / NOT OK / Uncertain overlays in real time and lock release targets before publishing."
  },
  {
    id: "cobot-analytics",
    step: "04",
    screen: "Analytics & 35ms SLA",
    stage: "Define + Ideate",
    problem: "Plant managers lacked a single view linking throughput, reject causes, latency SLA, and operator output.",
    thinking: "Grouped dense telemetry using Miller's Law into 5 KPIs and 4 focused diagnostic charts.",
    solution: "Delivered a multi-filter dashboard with dual-axis pass-rate, reject/miss donut, latency vs. 35 ms SLA, and operator tracker."
  },
  {
    id: "cobot-op-hub",
    step: "05",
    screen: "Operator Production Hub",
    stage: "Empathize + Ideate",
    problem: "Operators were overwhelmed by engineering menus and couldn't tell which jobs were approved for their shift.",
    thinking: "Applied Hick's and Fitts's Laws: show only 4 shift KPIs, released-only jobs, and large Start targets.",
    solution: "Created a scoped hub with 4 personal KPIs, released projects table, and Multi Inspect / MI Settings modal."
  },
  {
    id: "cobot-op-run",
    step: "06",
    screen: "Operator Run & History",
    stage: "Prototype + Test",
    problem: "Ambiguous PLC cycle states caused accidental stops or missed defect counts on Cell-04A.",
    thinking: "Dedicated the run screen to one unmistakable PLC toggle, live feed, and personal session counters.",
    solution: "Anchored a prominent Start / Stop Production toggle with explicit CYCLE START / CYCLE STOP feedback and CSV history export."
  }
];

const COBOT_FLOW_GRAPHS: Record<
  "admin" | "operator",
  { viewBox: string; nodes: FlowNode[]; edges: FlowEdge[] }
> = {
  admin: {
    viewBox: "0 0 880 560",
    nodes: [
      { id: "start", kind: "pill", x: 110, y: 80, w: 152, h: 52, label: ["Admin Sign-In", "& Setup / Audit"] },
      { id: "dash", kind: "screen", x: 330, y: 80, w: 148, h: 58, label: ["Dashboard &", "All Projects"] },
      { id: "capture", kind: "io", x: 545, y: 80, w: 148, h: 56, label: ["Create Project &", "Capture Images"] },
      { id: "train", kind: "system", x: 545, y: 215, w: 156, h: 56, label: ["Train Model", "(Standard / Strong)"] },
      { id: "test", kind: "screen", x: 330, y: 215, w: 148, h: 58, label: ["Live Testing &", "Overlays"] },
      { id: "gate", kind: "diamond", x: 330, y: 350, w: 132, h: 88, label: ["Release", "targets met?"] },
      { id: "prod", kind: "screen", x: 545, y: 350, w: 152, h: 58, label: ["History, Logs &", "35ms Analytics"] },
      { id: "settings", kind: "io", x: 545, y: 480, w: 156, h: 56, label: ["9-Page Settings", "& Activity Log"] },
      { id: "end", kind: "pill", x: 330, y: 480, w: 156, h: 52, label: ["Released to", "Line 02 Floor"] }
    ],
    edges: [
      { id: "a1", d: "M 186 80 H 254" },
      { id: "a2", d: "M 404 80 H 469" },
      { id: "a3", d: "M 545 108 V 185" },
      { id: "a4", d: "M 467 215 H 406" },
      { id: "a5", d: "M 330 244 V 304" },
      { id: "a6", d: "M 264 350 H 150 V 150 H 545 V 110", label: "no", labelX: 205, labelY: 334 },
      { id: "a7", d: "M 396 350 H 467", label: "yes", labelX: 432, labelY: 334 },
      { id: "a8", d: "M 545 379 V 450" },
      { id: "a9", d: "M 467 480 H 410" }
    ]
  },
  operator: {
    viewBox: "0 0 880 540",
    nodes: [
      { id: "start", kind: "pill", x: 110, y: 80, w: 156, h: 52, label: ["Operator Sign-In", "Employee ID"] },
      { id: "shift", kind: "io", x: 330, y: 80, w: 148, h: 56, label: ["Select Active", "Shift & Scope"] },
      { id: "hub", kind: "screen", x: 545, y: 80, w: 152, h: 58, label: ["Production Hub", "4 Shift KPIs"] },
      { id: "mi", kind: "diamond", x: 545, y: 220, w: 132, h: 88, label: ["Multi-Inspect", "mode?"] },
      { id: "miset", kind: "io", x: 755, y: 220, w: 144, h: 56, label: ["Configure MI", "Settings Modal"] },
      { id: "run", kind: "system", x: 545, y: 355, w: 156, h: 56, label: ["PLC Cycle Start", "Live Cell-04A"] },
      { id: "stop", kind: "diamond", x: 330, y: 355, w: 132, h: 88, label: ["Shift / batch", "complete?"] },
      { id: "hist", kind: "screen", x: 330, y: 480, w: 152, h: 58, label: ["My Production", "History (Read-Only)"] },
      { id: "end", kind: "pill", x: 110, y: 480, w: 152, h: 52, label: ["CSV Exported &", "Shift Logged"] }
    ],
    edges: [
      { id: "o1", d: "M 188 80 H 254" },
      { id: "o2", d: "M 404 80 H 467" },
      { id: "o3", d: "M 545 109 V 174" },
      { id: "o4", d: "M 611 220 H 681", label: "yes", labelX: 645, labelY: 204 },
      { id: "o5", d: "M 755 248 V 355 H 625" },
      { id: "o6", d: "M 545 264 V 325", label: "no", labelX: 566, labelY: 294 },
      { id: "o7", d: "M 467 355 H 398" },
      { id: "o8", d: "M 330 311 V 280 H 450 V 330", label: "no", labelX: 390, labelY: 280 },
      { id: "o9", d: "M 330 399 V 449", label: "yes", labelX: 350, labelY: 424 },
      { id: "o10", d: "M 254 480 H 188" }
    ]
  }
};

const UX_LAWS = [
  {
    law: "Hick's Law",
    application:
      "Stripped Operator Mode down to 2 navigation items and 4 KPIs, and separated Admin Settings into 9 focused sub-pages so users never face overwhelming option walls."
  },
  {
    law: "Miller's Law",
    application:
      "Grouped dense telemetry into 3–5 scannable chunks per section—4–5 KPI cards, clean 2-column inspection workspaces, and progressive disclosure modals like MI Settings and Release Targets."
  },
  {
    law: "Fitts's Law",
    application:
      "Made primary floor actions (Start, Start Production / Stop Production, Multi Inspect) large, high-contrast targets anchored in predictable locations."
  },
  {
    law: "Jakob's Law & Consistency",
    application:
      "Kept one persistent collapsible sidebar, sticky top status header (Line 02 online, theme switcher, user role pill), and standardized tabular-numeral typography across every Dark and Light screen."
  },
  {
    law: "Error Prevention & Feedback",
    application:
      "Reserved green, amber, and red strictly for inspection verdicts and system health (OK, Warning/Training, NOT OK/Fault), locked destructive actions behind Admin Sign-In, and surfaced explicit PLC states (CYCLE START, CYCLE STOP, 35 ms SLA)."
  }
];

const BEFORE_AFTER = [
  {
    area: "Analytics Dashboard",
    before: "Scattered CSV exports with no visibility into latency spikes or operator throughput.",
    after: "Multi-filter bar, 5 KPIs, dual-axis throughput & pass-rate chart, reject/miss donut, latency vs. 35 ms SLA line chart, and operator performance tracker."
  },
  {
    area: "Immutable Activity Log",
    before: "Unattributed config changes made it impossible to trace threshold or PLC edits.",
    after: "Structured audit table with User, Project, Action, Timestamp, and Details columns plus category filters."
  },
  {
    area: "History & Trigger Logs",
    before: "Flat log dumps hid PLC trigger timing and per-part inference latency.",
    after: "Overview by project drilling into horizontal-scroll inspection logs with date-based deletion, output trigger, and latency columns."
  },
  {
    area: "Operator Production Hub",
    before: "Operators saw full engineering controls and unapproved draft models.",
    after: "Role-locked hub showing 4 personal shift KPIs, released-only projects with Start buttons, and Multi Inspect modal."
  }
];

export default function ModelPipeline() {
  const [personaTab, setPersonaTab] = useState<"admin" | "operator">("admin");
  const [stageId, setStageId] = useState<(typeof DESIGN_THINKING_STAGES)[number]["id"]>("empathize");
  const [flowTab, setFlowTab] = useState<"admin" | "operator">("admin");
  const [systemTheme, setSystemTheme] = useState<"dark" | "light">("dark");

  const activePersona = PERSONAS[personaTab];
  const activeStage = DESIGN_THINKING_STAGES.find((s) => s.id === stageId) ?? DESIGN_THINKING_STAGES[0];
  const activeFlowGraph = COBOT_FLOW_GRAPHS[flowTab];

  const sections: CaseStudySection[] = [
    {
      id: "challenge",
      title: "The Challenge & Personas",
      subtitle: "Separating floor execution from complex AI & PLC engineering.",
      paragraphs: [
        "AI Inspect Cobot 5.2.9 runs on factory-floor inspection cells (Cell-04A, Line 02) connected directly to industrial cameras and Siemens S7-1500 PLCs. Legacy inspection tools mixed engineering configuration—model training, confidence thresholds, and PLC settings—with floor execution, causing operator errors, visual clutter, and accidental edits.",
        "High-glare factory monitors also required both a low-glare Dark Mode and a high-legibility Light Mode with unmistakable pass/fail states (OK, NOT OK, Uncertain / No Part)."
      ],
      bullets: [
        {
          label: "Role Isolation",
          text: "Operators lacked a distraction-free workspace scoped strictly to starting/stopping production and viewing their own shift output."
        },
        {
          label: "Complex Multi-Step Flows",
          text: "Multi-Inspect sequencing, background model training, multi-column latency logs, and plant-wide analytics needed zero-ambiguity hierarchy."
        }
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876]">
                  STRICTLY SEPARATED ROLES
                </span>
                <div className="flex gap-1.5 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] p-1 font-mono text-xs">
                  {(
                    [
                      { id: "admin", label: "Admin / Engineer" },
                      { id: "operator", label: "Operator" }
                    ] as const
                  ).map((role) => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setPersonaTab(role.id)}
                      className={`rounded-md px-3 py-1.5 transition-all ${
                        personaTab === role.id ? TAB_ACTIVE_CLASS : TAB_INACTIVE_CLASS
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

                <div className="grid gap-4 sm:grid-cols-2 pt-1">
                  <div className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-4 space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 block">
                      GOALS
                    </span>
                    <ul className="space-y-2 text-xs text-[#3f3f46] dark:text-[#c8c7c4] leading-relaxed">
                      {activePersona.goals.map((goal) => (
                        <li key={goal}>• {goal}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-4 space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-rose-600 dark:text-rose-400 block">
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
      id: "design-thinking",
      title: "Design Thinking & Screens",
      subtitle: "From factory-floor mental models to 35+ precision-industrial screens.",
      paragraphs: [
        "Every screen was shaped around real hardware constraints—S7-1500 PLC cycle handshakes, 35 ms inference SLAs, and non-blocking background model training."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876] block">
                DESIGN THINKING PROCESS
              </span>

              <div className="grid gap-2.5 sm:grid-cols-3">
                {DESIGN_THINKING_STAGES.map((stage) => {
                  const isActive = stage.id === stageId;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setStageId(stage.id)}
                      className={`rounded-xl p-3.5 text-left border transition-all ${
                        isActive
                          ? "border-emerald-500/40 bg-emerald-600 text-white dark:bg-emerald-500 dark:text-neutral-950"
                          : "border-transparent bg-[#f7f5f2] dark:bg-[#1b1b1e] text-[#0d0d0d] dark:text-[#f0eeea] hover:border-black/15 dark:hover:border-white/15"
                      }`}>
                      <span
                        className={`font-mono text-[10px] tracking-[0.2em] block ${
                          isActive ? "opacity-80" : "text-emerald-600 dark:text-emerald-400"
                        }`}>
                        {stage.step}
                      </span>
                      <span className="font-sans text-sm font-medium mt-0.5 block">
                        {stage.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-4 sm:p-5 space-y-3">
                <h3 className="font-sans text-base font-medium text-[#0d0d0d] dark:text-[#f0eeea]">
                  {activeStage.step} · {activeStage.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#525252] dark:text-[#9c9b98]">
                  {activeStage.summary}
                </p>
                <ul className="space-y-1.5 text-xs text-[#3f3f46] dark:text-[#c8c7c4] leading-relaxed">
                  {activeStage.points.map((pt) => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          )
        },
        {
          type: "custom",
          render: () => <ScreenProblemSolving items={COBOT_SCREEN_SOLUTIONS} accent="blue" />
        }
      ]
    },
    {
      id: "information-architecture",
      title: "Information Architecture",
      subtitle: "Two locked shells preventing operator exposure to engineering controls.",
      paragraphs: [
        "Instead of hiding features with disabled buttons, I split AI Inspect Cobot 5.2.9 into two completely scoped shells at sign-in."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876] block">
                DUAL-ROLE INFORMATION ARCHITECTURE
              </span>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-4 space-y-3 border border-black/[0.05] dark:border-white/[0.06]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                      ADMIN CONSOLE · 10 MODULES
                    </span>
                    <span className="font-mono text-[10px] text-[#787876]">FULL ACCESS</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {[
                      "Dashboard",
                      "All Projects",
                      "Capture Images",
                      "Train Model",
                      "Live Testing",
                      "Production",
                      "History & Reports",
                      "Analytics (35ms SLA)",
                      "Operators",
                      "Settings (9 Sub-Pages)"
                    ].map((mod) => (
                      <div
                        key={mod}
                        className="rounded-lg bg-white dark:bg-[#131315] px-2.5 py-1.5 text-xs text-[#262626] dark:text-[#d4d3cf] border border-black/[0.05] dark:border-white/[0.05]">
                        {mod}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-4 space-y-3 border border-black/[0.05] dark:border-white/[0.06]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                      OPERATOR MODE · 4 SCREENS
                    </span>
                    <span className="font-mono text-[10px] text-[#787876]">SHIFT-SCOPED</span>
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "01 · Operator Sign-In (Employee ID + Shift)",
                      "02 · Production Hub (4 Personal KPIs & Released Jobs)",
                      "03 · Production Run (PLC Start / Stop & Live Feed)",
                      "04 · My Production History (Read-Only + CSV Export)"
                    ].map((scr) => (
                      <div
                        key={scr}
                        className="rounded-lg bg-white dark:bg-[#131315] px-3 py-2 text-xs text-[#262626] dark:text-[#d4d3cf] border border-black/[0.05] dark:border-white/[0.05]">
                        {scr}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: "workflows",
      title: "Admin vs. Operator Flow",
      subtitle: "End-to-end engineering release pipeline and floor execution loops.",
      fullWidth: true,
      paragraphs: [
        "Switch between the Admin Engineering Workflow (project creation through release gate and 9-page settings) and the Operator Floor Workflow (shift sign-in, Multi-Inspect, PLC cycle control, and personal history)."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876]">
                  ROLE-BASED WORKFLOW DIAGRAM
                </span>
                <div className="flex gap-1.5 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] p-1 font-mono text-xs">
                  {(
                    [
                      { id: "admin", label: "Admin Workflow" },
                      { id: "operator", label: "Operator Workflow" }
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFlowTab(tab.id)}
                      className={`rounded-md px-3 py-1.5 transition-all ${
                        flowTab === tab.id ? TAB_ACTIVE_CLASS : TAB_INACTIVE_CLASS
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
                markerId={`cobot-arrow-${flowTab}`}
                accent="blue"
              />
            </div>
          )
        }
      ]
    },
    {
      id: "design-system",
      title: "Design System & Language",
      subtitle: "Dual-theme Precision-Industrial tokens, typography, and strict color discipline.",
      paragraphs: [
        "Before scaling across 35+ screens, I standardized a dual-theme Precision-Industrial system built for both dim control rooms and bright factory monitors—pairing Mulish headings, Instrument Sans UI, and Spline Sans Mono tabular telemetry."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876]">
                  PRECISION-INDUSTRIAL TOKENS
                </span>
                <div className="flex gap-1.5 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] p-1 font-mono text-xs">
                  {(["dark", "light"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setSystemTheme(mode)}
                      className={`rounded-md px-3 py-1.5 capitalize transition-all ${
                        systemTheme === mode ? TAB_ACTIVE_CLASS : TAB_INACTIVE_CLASS
                      }`}>
                      {mode} Mode
                    </button>
                  ))}
                </div>
              </div>

              <div
                className={`rounded-xl border p-5 space-y-5 transition-colors ${
                  systemTheme === "dark"
                    ? "bg-[#0e0e10] border-white/10 text-[#f0eeea]"
                    : "bg-[#f8f9fb] border-black/10 text-[#111827]"
                }`}>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-60 block">
                      HEADINGS
                    </span>
                    <p className="text-base font-semibold mt-1">Mulish</p>
                    <p className="text-[11px] opacity-70">Crisp geometric display titles</p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-60 block">
                      UI CONTROLS
                    </span>
                    <p className="text-base font-semibold mt-1">Instrument Sans</p>
                    <p className="text-[11px] opacity-70">High-legibility labels &amp; tables</p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-60 block">
                      TELEMETRY
                    </span>
                    <p className="font-mono text-base font-semibold mt-1">Spline Sans Mono</p>
                    <p className="text-[11px] opacity-70">Tabular numerals &amp; 35 ms SLA</p>
                  </div>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-3 pt-3 border-t border-current/10">
                  <div className="rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-3 py-2">
                    <span className="font-mono text-[10px] text-emerald-500 font-semibold block">
                      GREEN · OK / ONLINE
                    </span>
                    <span className="text-[11px] opacity-80">Reserved strictly for pass verdicts &amp; Line 02 health</span>
                  </div>
                  <div className="rounded-lg bg-amber-500/15 border border-amber-500/30 px-3 py-2">
                    <span className="font-mono text-[10px] text-amber-500 font-semibold block">
                      AMBER · UNCERTAIN / TRAINING
                    </span>
                    <span className="text-[11px] opacity-80">No Part, low confidence, or active model training</span>
                  </div>
                  <div className="rounded-lg bg-rose-500/15 border border-rose-500/30 px-3 py-2">
                    <span className="font-mono text-[10px] text-rose-500 font-semibold block">
                      RED · NOT OK / FAULT
                    </span>
                    <span className="text-[11px] opacity-80">Defect reject triggers &amp; PLC/camera fault states</span>
                  </div>
                </div>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: "ux-laws",
      title: "Applied UX Laws",
      subtitle: "How cognitive and motor laws governed every layout decision.",
      paragraphs: [
        "Every simplification in AI Inspect Cobot 5.2.9 was grounded in established UX laws to reduce floor cognitive load and prevent costly production mistakes."
      ],
      bullets: UX_LAWS.map((item) => ({
        label: item.law,
        text: item.application
      }))
    },
    {
      id: "highlights",
      title: "Before & After Highlights",
      subtitle: "Transforming fragmented industrial logs into actionable telemetry.",
      paragraphs: [
        "Key operational upgrades across Analytics, Activity Auditability, History Logs, and the Operator Production Hub."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="grid gap-4 sm:grid-cols-2">
              {BEFORE_AFTER.map((item) => (
                <div
                  key={item.area}
                  className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 space-y-3">
                  <h3 className="font-sans text-base font-medium text-[#0d0d0d] dark:text-[#f0eeea]">
                    {item.area}
                  </h3>
                  <div className="rounded-lg bg-rose-500/[0.06] dark:bg-rose-500/[0.08] p-3 space-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-rose-600 dark:text-rose-400 block">
                      BEFORE
                    </span>
                    <p className="text-xs text-[#525252] dark:text-[#b4b3af] leading-relaxed">
                      {item.before}
                    </p>
                  </div>
                  <div className="rounded-lg bg-emerald-500/[0.06] dark:bg-emerald-500/[0.08] p-3 space-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400 block">
                      AFTER
                    </span>
                    <p className="text-xs text-[#262626] dark:text-[#e5e5e5] leading-relaxed">
                      {item.after}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )
        }
      ]
    },
    {
      id: "impact",
      title: "Key Takeaways & Impact",
      subtitle: "Role-scoped clarity across 35+ Dark and Light industrial screens.",
      paragraphs: [
        "By separating Admin engineering from Operator floor execution, AI Inspect Cobot 5.2.9 eliminated accidental configuration edits on Cell-04A while giving automation engineers full visibility into model training, 35 ms SLA latency, and immutable audit logs."
      ],
      bullets: [
        {
          label: "Zero Unreleased Floor Runs",
          text: "Release Targets gating ensured only validated models reach Operator Production Hubs."
        },
        {
          label: "Unified Dual-Theme System",
          text: "35+ screens across Dark and Light modes with strict OK / NOT OK / Uncertain semantic color discipline."
        },
        {
          label: "Full PLC & Shift Traceability",
          text: "Explicit CYCLE START / CYCLE STOP feedback, 35 ms SLA tracking, and CSV-exportable personal shift logs."
        }
      ]
    }
  ];

  return (
    <EditorialCaseStudy
      title="AI Inspect Cobot 5.2.9"
      overview="Enterprise industrial AI visual-inspection platform built for Advitiix Technovate — uniting Admin model training, live PLC testing, and 35 ms SLA analytics with a distraction-free Operator floor mode."
      confidentialityNote="Advitiix Technovate · Enterprise Industrial Product: Proprietary factory floor camera feeds and client PLC telemetry are protected under NDA. Interface showcase reflects the shipped UX architecture."
      meta={[
        { label: "CLIENT / COMPANY", value: "Advitiix Technovate" },
        { label: "MY ROLE", value: "Senior UI/UX & Product Designer" },
        { label: "ENVIRONMENT", value: "Cell-04A · Line 02 · Siemens S7-1500 PLC" },
        { label: "SCOPE", value: "35+ Dual-Theme Screens · Admin & Operator Shells" }
      ]}
      heroImage=""
      heroAlt="AI Inspect Cobot 5.2.9 Precision-Industrial Interface"
      heroCustom={renderCobotHero}
      sections={sections}
      nextProject={{
        title: "Advitiix Multi-Role Platform",
        description:
          "0-to-1 enterprise management suite for Admin, Project Manager, Employee, and Food Kiosk workflows.",
        image: "/Leave.png",
        link: "/advitiix"
      }}
    />
  );
}
