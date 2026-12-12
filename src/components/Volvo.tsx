import { useState } from "react";
import EditorialCaseStudy, { type CaseStudySection } from "./shared/EditorialCaseStudy";

const ALL_MODULES = [
  {
    id: "pdp",
    name: "PDP",
    tag: "Core Module",
    summary:
      "Tracks dealer performance plans and progress indicators across regions so teams can monitor targets in one place."
  },
  {
    id: "scorecard",
    name: "Scorecard",
    tag: "Deep Dive 01",
    summary:
      "Brings key performance metrics, comparison graphs, and summary KPI cards together so managers can quickly scan branch health."
  },
  {
    id: "action-planner",
    name: "Action Planner",
    tag: "Deep Dive 02",
    summary:
      "Turns review gaps into tracked follow-up tasks with owners, timelines, and status updates instead of leaving them in emails."
  },
  {
    id: "dealer-investment",
    name: "Dealer Investment",
    tag: "Financial & Growth",
    summary:
      "Organizes dealer investment tracking, planned commitments, and structured financial tables for management review."
  },
  {
    id: "competence",
    name: "Competence Management",
    tag: "People & Training",
    summary:
      "Displays technician and staff training or certification status across branches to help spot skill gaps early."
  },
  {
    id: "dfhm",
    name: "DFHM",
    tag: "Operations & Facility",
    summary:
      "Covers dealer facility and health monitoring records using structured checklists, status tags, and branch-level tables."
  },
  {
    id: "branch-master",
    name: "Branch Master",
    tag: "Network Directory",
    summary:
      "Centralizes dealer and branch records across India—acting as the foundation that other reporting modules filter by."
  },
  {
    id: "monthly-meetings",
    name: "Monthly Meetings",
    tag: "Governance & Reviews",
    summary:
      "Supports recurring dealer review meetings by keeping agendas, review notes, and follow-up points connected to platform data."
  }
];

export default function VolvoPartnerConnect() {
  const [activeTab, setActiveTab] = useState<"scorecard" | "table" | "planner">("scorecard");
  const [selectedModule, setSelectedModule] = useState(0);
  const currentModule = ALL_MODULES[selectedModule];

  const sections: CaseStudySection[] = [
    {
      id: "background",
      title: "Work Background",
      subtitle: "Understanding the business model and legacy web app before designing a single screen.",
      paragraphs: [
        "Volvo Partner Connect 2.0 is an enterprise B2B platform used to manage Volvo's dealer network across India. I worked here as the sole UX/UI & Product Designer at Advitiix Technovate.",
        "Before opening Figma, I sat with the client and stakeholders to understand the business model and studied the older web application to see where operational data was actually coming from."
      ],
      bullets: [
        {
          label: "Legacy Data Mapping",
          text: "Traced how branch records, dealer investments, and training metrics flowed across the old web app."
        },
        {
          label: "Wireframes & Approval",
          text: "Created low-fidelity wireframes first to lock hierarchy and navigation, reviewed with stakeholders, and took approval before visual UI."
        },
        {
          label: "8 Connected Modules",
          text: "Structured PDP, Scorecard, Action Planner, Dealer Investment, Competence Management, DFHM, Branch Master, and Monthly Meetings under one system."
        }
      ],
      media: [
        {
          type: "custom",
          caption: "CONCEPTUAL PATTERN · Interactive sanitized view of Scorecard KPIs, Filterable Tables, and Action Planner.",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-[#f7f5ef] dark:bg-[#141416] p-5 sm:p-7 font-mono text-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] dark:border-white/[0.08] pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-sans font-semibold text-neutral-900 dark:text-white">
                    CONCEPTUAL INTERFACE PATTERN
                  </span>
                </div>

                <div className="flex items-center gap-1 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] p-1 text-[11px]">
                  {(["scorecard", "table", "planner"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`rounded-lg px-3 py-1.5 capitalize transition-all ${
                        activeTab === tab
                          ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-semibold"
                          : "text-neutral-500 hover:text-black dark:hover:text-white"
                      }`}>
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {activeTab === "scorecard" && (
                <div className="mt-5 space-y-4">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      { label: "KPI 01", title: "Target Status", note: "On Track" },
                      { label: "KPI 02", title: "Period Trend", note: "MoM Growth" },
                      { label: "KPI 03", title: "Branch Health", note: "Review Needed" },
                      { label: "KPI 04", title: "Open Actions", note: "Linked Tasks" }
                    ].map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-xl border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-neutral-900 p-3.5">
                        <span className="text-[10px] text-neutral-400 block uppercase">{kpi.label}</span>
                        <span className="text-sm font-bold text-neutral-950 dark:text-white mt-1 block">
                          {kpi.title}
                        </span>
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400">{kpi.note}</span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-neutral-900 p-4">
                    <div className="flex justify-between items-center text-[11px] font-sans font-semibold text-neutral-800 dark:text-neutral-200 mb-3">
                      <span>Comparison Graph (Actual vs. Benchmark)</span>
                      <span className="text-neutral-400 font-mono text-[10px]">SANITIZED</span>
                    </div>
                    <svg className="h-20 w-full" viewBox="0 0 500 80" preserveAspectRatio="none">
                      <path
                        d="M0,65 Q125,50 250,35 T500,15 L500,80 L0,80 Z"
                        fill="currentColor"
                        className="text-emerald-500/10"
                      />
                      <path
                        d="M0,65 Q125,50 250,35 T500,15"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        className="text-emerald-500"
                      />
                      <path
                        d="M0,50 L500,28"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                        className="text-neutral-400"
                      />
                    </svg>
                  </div>
                </div>
              )}

              {activeTab === "table" && (
                <div className="mt-5 rounded-xl border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-neutral-900 p-4 space-y-2.5 text-[11px]">
                  <div className="grid grid-cols-4 font-semibold text-neutral-400 pb-2 border-b border-black/[0.06] dark:border-white/[0.06]">
                    <span>BRANCH</span>
                    <span>REGION</span>
                    <span>SCORECARD</span>
                    <span>STATUS</span>
                  </div>
                  {[
                    ["Branch A", "West", "92%", "On Track"],
                    ["Branch B", "South", "78%", "Needs Review"],
                    ["Branch C", "North", "88%", "On Track"]
                  ].map(([branch, region, score, status]) => (
                    <div key={branch} className="grid grid-cols-4 py-1.5 text-neutral-700 dark:text-neutral-200">
                      <span>{branch}</span>
                      <span className="text-neutral-500">{region}</span>
                      <span>{score}</span>
                      <span className="text-emerald-600 dark:text-emerald-400">{status}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "planner" && (
                <div className="mt-5 space-y-2.5 text-[11px]">
                  {[
                    ["Q4 Competence Gap Follow-up", "Regional Manager", "In Progress"],
                    ["Facility Checklist Sign-off", "Operations Lead", "Completed"],
                    ["Monthly Review Action Item", "Dealer Principal", "Pending"]
                  ].map(([task, owner, state]) => (
                    <div
                      key={task}
                      className="flex items-center justify-between rounded-xl border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-neutral-900 p-3.5">
                      <div>
                        <p className="font-sans font-medium text-neutral-900 dark:text-white">{task}</p>
                        <p className="text-neutral-500 mt-0.5">{owner}</p>
                      </div>
                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] text-emerald-600 dark:text-emerald-400">
                        {state}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        }
      ]
    },
    {
      id: "architecture",
      title: "Platform Modules",
      subtitle: "Click any module to see how the 8 operational areas connect.",
      paragraphs: [
        "After designing each individual module, I built the executive dashboard and comparison charts on top so leadership could view dealer health at a glance and drill down into specific branch records without losing context."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap gap-2">
                {ALL_MODULES.map((mod, idx) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedModule(idx)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
                      selectedModule === idx
                        ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-semibold"
                        : "bg-black/[0.04] dark:bg-white/[0.05] text-neutral-600 dark:text-neutral-300 hover:bg-black/[0.08]"
                    }`}>
                    {mod.name}
                  </button>
                ))}
              </div>

              <div className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-5 space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal-600 dark:text-teal-300 block">
                  {currentModule.tag}
                </span>
                <h3 className="font-sans text-xl font-medium text-[#0d0d0d] dark:text-[#f0eeea]">
                  {currentModule.name}
                </h3>
                <p className="text-sm text-[#525252] dark:text-[#a6a5a2] leading-relaxed">
                  {currentModule.summary}
                </p>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: "outcome",
      title: "Design System & Handoff",
      subtitle: "Reusable Auto Layout components and clean developer handoff.",
      paragraphs: [
        "To keep all 8 modules consistent, I created a reusable Figma component library using Auto Layout—covering KPI cards, filter bars, dense data tables, and chart containers—and handled the complete developer handoff."
      ],
      bullets: [
        {
          label: "Consistent Patterns",
          text: "Shared table, filter, and scorecard templates reduced visual friction when switching between modules."
        },
        {
          label: "Figma Auto Layout Library",
          text: "Built responsive components with clear spacing tokens so engineering could implement layouts directly."
        },
        {
          label: "Stakeholder Alignment",
          text: "Iterated directly on feedback from client leadership and PMs through wireframe and UI review cycles."
        }
      ],
      media: [
        {
          type: "image",
          src: "/gen-volvo-connect.png",
          alt: "Volvo Partner Connect 2.0 Conceptual Dashboard",
          caption: "Conceptual representation of the executive KPI and dealer analytics workspace."
        }
      ]
    }
  ];

  return (
    <EditorialCaseStudy
      title="Volvo Partner Connect 2.0"
      overview="Designing a multi-module enterprise platform to manage Volvo's pan-India dealer network — turning dense operational data into clear dashboards, comparison charts, structured tables, and reusable Figma components."
      confidentialityNote="Confidentiality Notice: Original Volvo screens and internal dealer figures are protected under NDA. Visuals shown here are sanitized conceptual representations of my UX structure and layout patterns."
      meta={[
        { label: "CLIENT / COMPANY", value: "Advitiix Technovate · Enterprise Client" },
        { label: "MY ROLE", value: "Sole UX/UI & Product Designer" },
        { label: "SCOPE", value: "8 Core Enterprise Modules" },
        { label: "PLATFORM", value: "Enterprise B2B Web Application" }
      ]}
      heroImage="/gen-volvo-connect.png"
      heroAlt="Volvo Partner Connect 2.0 Conceptual Dashboard"
      sections={sections}
      nextProject={{
        title: "LATE Rides — Ride & Carpool App",
        description:
          "End-to-end ride booking, carpooling, and Driver Mode across 78+ screens, live on Google Play Store.",
        image: "/gen-late-rides.png",
        link: "/late-rides"
      }}
    />
  );
}
