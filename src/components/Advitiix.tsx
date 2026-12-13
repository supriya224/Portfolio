import { useState } from "react";
import CobotShowcaseVisual from "./shared/CobotShowcaseVisual";
import EditorialCaseStudy, { type CaseStudySection } from "./shared/EditorialCaseStudy";
import ScreenProblemSolving, { type ScreenProblemItem } from "./shared/ScreenProblemSolving";
import UserFlowChart, { type FlowEdge, type FlowNode } from "./shared/UserFlowChart";

const renderCobotThumb = () => <CobotShowcaseVisual compact />;

const TAB_ACTIVE_CLASS =
  "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-semibold";
const TAB_INACTIVE_CLASS = "text-neutral-500 hover:text-black dark:hover:text-white";

const ROLES_DATA = [
  {
    id: "employee",
    role: "Employee App",
    persona: "Supriya Maurya · UI/UX Designer",
    question: "How many leaves do I have, and is my request approved?",
    summary:
      "Self-service dashboard eliminating HR follow-ups. Employees can check balances at a glance, calculate working days live, apply in 3 steps, and order daily meals.",
    features: [
      {
        title: "Glanceable Balance Cards",
        detail:
          "Allocated, Used, Pending, and Remaining visible on the first screen with progress bars splitting used from pending days."
      },
      {
        title: "Live Working Days Calculation",
        detail:
          "Auto-deducts public holidays and weekends in real time (e.g. 6 calendar days calculated as 3 working days)."
      },
      {
        title: "Named Approval Timeline",
        detail:
          "Never ambiguous 'Pending' states: explicitly shows 'Submitted → Waiting for Rahul Mehta (Reporting Manager) → HR Approval'."
      },
      {
        title: "Daily Meal Ordering",
        detail:
          "Clear two-choice card (₹80 / meal) with strict 10:30 AM cutoff and auto-locking to prevent lunchtime food waste."
      }
    ]
  },
  {
    id: "pm",
    role: "Project Manager App",
    persona: "Rahul Mehta · Project Manager",
    question: "What's blocked, overdue or waiting for me?",
    summary:
      "Single-pane view of projects, team activity, and approvals built on exceptions so managers catch blockers early and approve leave in project context.",
    features: [
      {
        title: "Exception-Driven Dashboard",
        detail:
          "Surfaces blocked tasks, overdue milestones, upcoming meetings, and pending team leaves on one unified screen."
      },
      {
        title: "Published Project Health Rules",
        detail:
          "Clear rules for every badge: Overdue (past due), Due Soon (next 3 days), At Risk (due after end), Heavy Workload (3+ open tasks)."
      },
      {
        title: "Strict Task Lifecycle",
        detail:
          "To Do → In Progress ⇄ Blocked → In Review → Done. Team members move tasks; only the PM can mark Done after review."
      },
      {
        title: "Accountable Review Loops",
        detail:
          "Requesting changes requires a written reason and starts review round 2, eliminating silent bounces."
      }
    ]
  },
  {
    id: "admin",
    role: "Admin / HR App",
    persona: "Aditi Rao · Super Admin / HR",
    question: "What needs my approval, and is the data right?",
    summary:
      "Command center giving HR one approvals queue, company-wide visibility, and configurable policies so operational rules live in the system, not in memory.",
    features: [
      {
        title: "Centralized Approvals Queue",
        detail:
          "Unified inbox for leave requests at the HR step, inventory requisition, attendance anomalies, and policy alerts."
      },
      {
        title: "Non-Bypassable Leave Tabs",
        detail:
          "Categorized into Awaiting HR, With Manager, Approved, and Rejected. HR cannot jump ahead of the manager's approval."
      },
      {
        title: "Visual Approval Workflow Builder",
        detail:
          "Configurable routing levels (e.g., leave of 2 days or less routes to manager only; longer leave requires manager + HR)."
      },
      {
        title: "Full Audit Trail Log",
        detail:
          "Logs every balance adjustment with before/after values and mandatory justification."
      }
    ]
  },
  {
    id: "reception",
    role: "Receptionist (Food)",
    persona: "Sunil Gowda · Front Desk & Facilities",
    question: "How many meals do I order today, and who still owes?",
    summary:
      "Connects daily employee lunch choices to front-desk vendor orders, automated monthly billing, and payment tracking with zero double-counting.",
    features: [
      {
        title: "Separate Daily vs. Billing Groups",
        detail:
          "Today's meal count (Yes/No/No Response) is kept strictly separate from the monthly ledger so counts and finances never blur."
      },
      {
        title: "Exact Formula Everyone Can Audit",
        detail:
          "Meals = Confirmed Yes. Estimated Cost = Meals × ₹80 with department-wise breakdown before 10:30 AM vendor placement."
      },
      {
        title: "Attendance vs. Meal Anomaly Flagging",
        detail:
          "Absent employees who ordered meals are explicitly flagged for reception verification rather than silently deleted."
      },
      {
        title: "Lockable Monthly Billing",
        detail:
          "Bills generate once per month; records lock to prevent duplicate charges. Part-payments track balance due."
      }
    ]
  }
];

const ADVITIIX_SCREEN_SOLUTIONS: ScreenProblemItem[] = [
  {
    id: "adv-balance",
    step: "01",
    screen: "Employee Leave Hub",
    stage: "Empathize + Define",
    problem: "Employees repeatedly pinged HR on Slack because they couldn't tell pending vs. remaining leave days.",
    thinking: "Surfaced Allocated, Used, Pending, and Remaining balances on the first screen with live working-day math.",
    solution: "Built glanceable balance cards that auto-deduct weekends/holidays before submission."
  },
  {
    id: "adv-timeline",
    step: "02",
    screen: "Approval Timeline",
    stage: "Define + Ideate",
    problem: "Generic 'Pending' badges left employees guessing whether their manager or HR hadn't acted.",
    thinking: "Replaced vague statuses with named person-by-person accountability.",
    solution: "Added a step timeline explicitly naming the current approver ('Waiting for Rahul Mehta · Reporting Manager')."
  },
  {
    id: "adv-pm",
    step: "03",
    screen: "PM Exception View",
    stage: "Ideate + Prototype",
    problem: "Project managers missed upcoming team leaves when reviewing sprint blockers in separate tools.",
    thinking: "Unified blocked tasks, overdue milestones, and pending team leaves into an exception-driven home.",
    solution: "Managers approve leave in project context and enforce a strict review-round loop with written feedback."
  },
  {
    id: "adv-admin",
    step: "04",
    screen: "Admin HR Queue",
    stage: "Prototype + Test",
    problem: "HR could accidentally approve requests before the reporting manager reviewed project coverage.",
    thinking: "Enforced non-bypassable routing tabs and logged every manual balance adjustment.",
    solution: "Split queues into 'With Manager' and 'Awaiting HR' with mandatory justification on any balance edit."
  },
  {
    id: "adv-food",
    step: "05",
    screen: "Food Kiosk & Billing",
    stage: "Empathize + Test",
    problem: "Manual lunch headcounts caused daily food waste and messy end-of-month reimbursement spreadsheets.",
    thinking: "Locked daily meal choices at 10:30 AM and separated live headcounts from monthly billing ledgers.",
    solution: "Created a ₹80/meal 2-tap card for staff and an auditable monthly billing sheet for Reception."
  }
];

const ADVITIIX_FLOW_GRAPHS: Record<
  "leave" | "food",
  { viewBox: string; nodes: FlowNode[]; edges: FlowEdge[] }
> = {
  leave: {
    viewBox: "0 0 880 540",
    nodes: [
      { id: "start", kind: "pill", x: 110, y: 80, w: 152, h: 52, label: ["Employee opens", "Leave Hub"] },
      { id: "dates", kind: "io", x: 330, y: 80, w: 152, h: 56, label: ["Pick Dates &", "Live Day Count"] },
      { id: "dur", kind: "diamond", x: 545, y: 80, w: 132, h: 88, label: ["Leave >", "2 days?"] },
      { id: "mgr", kind: "system", x: 545, y: 220, w: 152, h: 56, label: ["Route to", "Reporting Manager"] },
      { id: "mgr_ok", kind: "diamond", x: 545, y: 355, w: 132, h: 88, label: ["Manager", "approved?"] },
      { id: "hr", kind: "system", x: 755, y: 220, w: 148, h: 56, label: ["HR Final", "Approval Queue"] },
      { id: "reject", kind: "io", x: 330, y: 355, w: 152, h: 56, label: ["Notify Employee", "with Reason"] },
      { id: "end", kind: "pill", x: 545, y: 480, w: 156, h: 52, label: ["Balance Updated", "& Calendar Synced"] }
    ],
    edges: [
      { id: "l1", d: "M 186 80 H 252" },
      { id: "l2", d: "M 406 80 H 477" },
      { id: "l3", d: "M 545 124 V 190", label: "no", labelX: 566, labelY: 156 },
      { id: "l4", d: "M 611 80 H 755 V 190", label: "yes", labelX: 682, labelY: 64 },
      { id: "l5", d: "M 679 220 H 623" },
      { id: "l6", d: "M 545 248 V 309" },
      { id: "l7", d: "M 479 355 H 408", label: "no", labelX: 444, labelY: 339 },
      { id: "l8", d: "M 545 399 V 452", label: "yes", labelX: 566, labelY: 425 }
    ]
  },
  food: {
    viewBox: "0 0 880 540",
    nodes: [
      { id: "start", kind: "pill", x: 110, y: 80, w: 152, h: 52, label: ["Employee sees", "Meal Card"] },
      { id: "cutoff", kind: "diamond", x: 330, y: 80, w: 132, h: 88, label: ["Before", "10:30 AM?"] },
      { id: "locked", kind: "io", x: 330, y: 225, w: 152, h: 56, label: ["Cutoff Locked", "(No Late Edits)"] },
      { id: "choice", kind: "io", x: 545, y: 80, w: 152, h: 56, label: ["Confirm Meal", "(Yes / No · ₹80)"] },
      { id: "absent", kind: "diamond", x: 545, y: 225, w: 132, h: 88, label: ["Marked", "absent?"] },
      { id: "flag", kind: "system", x: 755, y: 225, w: 148, h: 56, label: ["Flag Anomaly", "for Reception"] },
      { id: "order", kind: "screen", x: 545, y: 360, w: 156, h: 58, label: ["Reception Vendor", "Order Summary"] },
      { id: "end", kind: "pill", x: 545, y: 480, w: 160, h: 52, label: ["Monthly Ledger", "Locked & Billed"] }
    ],
    edges: [
      { id: "f1", d: "M 186 80 H 262" },
      { id: "f2", d: "M 330 124 V 195", label: "no", labelX: 350, labelY: 158 },
      { id: "f3", d: "M 396 80 H 467", label: "yes", labelX: 432, labelY: 64 },
      { id: "f4", d: "M 545 108 V 179" },
      { id: "f5", d: "M 611 225 H 679", label: "yes", labelX: 645, labelY: 209 },
      { id: "f6", d: "M 755 253 V 360 H 625" },
      { id: "f7", d: "M 545 269 V 329", label: "no", labelX: 566, labelY: 298 },
      { id: "f8", d: "M 545 389 V 452" }
    ]
  }
};

const UX_WRITING_RULES = [
  {
    rule: "Use numbers, not adjectives",
    bad: "Some days will be deducted",
    good: "3 days will be deducted from your Casual Leave"
  },
  {
    rule: "Name the person responsible",
    bad: "Under review",
    good: "Waiting for Rahul Mehta (Reporting Manager)"
  },
  {
    rule: "Buttons state the exact action",
    bad: "OK / Confirm",
    good: "Submit Request · Cancel Request · Keep Request"
  },
  {
    rule: "One word for one state",
    bad: "In Process / On Hold / Pending",
    good: "Pending · Approved · Rejected · Cancelled"
  }
];

export default function AdvitiixPlatform() {
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [flowTab, setFlowTab] = useState<"leave" | "food">("leave");
  const activeRole = ROLES_DATA[activeRoleIdx];
  const activeFlowGraph = ADVITIIX_FLOW_GRAPHS[flowTab];

  const sections: CaseStudySection[] = [
    {
      id: "background",
      title: "Work Background",
      subtitle: "Replacing fragmented spreadsheets with one 4-role internal operating system.",
      paragraphs: [
        "This Leave & Operations Management Platform is a 0-to-1 enterprise web system I designed and engineered to unify Leave Management, Project Tracking, HR Approvals, and Daily Food Kiosk ordering for a ~25-person team.",
        "Before this system, employees messaged HR for leave balances, managers tracked sprint blockers in separate docs, and front-desk staff counted lunch orders manually."
      ],
      bullets: [
        {
          label: "4 Connected Role Shells",
          text: "Employee App, Project Manager App, Admin / HR App, and Receptionist Food Tracker."
        },
        {
          label: "Transparent Rules",
          text: "Published project health criteria, non-bypassable leave routing, and exact ₹80/meal billing formulas."
        }
      ],
      media: [
        {
          type: "image",
          src: "/Leave1.png",
          alt: "Leave Balance and Request Interface",
          contain: true,
          caption: "Employee leave balance overview and live working-days calculation."
        }
      ]
    },
    {
      id: "roles",
      title: "Four Role Apps",
      subtitle: "Each persona sees only the decisions and metrics relevant to their job.",
      paragraphs: [
        "Instead of cramming every feature into one generic dashboard, I designed four role-scoped views answering each user's primary daily question."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876]">
                  ROLE-SCOPED ARCHITECTURE
                </span>
                <div className="flex flex-wrap gap-1.5 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] p-1 font-mono text-xs">
                  {ROLES_DATA.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveRoleIdx(idx)}
                      className={`rounded-md px-3 py-1.5 transition-all ${
                        activeRoleIdx === idx ? TAB_ACTIVE_CLASS : TAB_INACTIVE_CLASS
                      }`}>
                      {item.role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400 block">
                    {activeRole.persona}
                  </span>
                  <h3 className="font-sans text-xl font-medium text-[#0d0d0d] dark:text-[#f0eeea] mt-0.5">
                    “{activeRole.question}”
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525252] dark:text-[#9c9b98] mt-1 leading-relaxed">
                    {activeRole.summary}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {activeRole.features.map((feat) => (
                    <div
                      key={feat.title}
                      className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-4 space-y-1.5">
                      <h4 className="font-sans text-sm font-medium text-[#0d0d0d] dark:text-[#f0eeea]">
                        {feat.title}
                      </h4>
                      <p className="text-xs text-[#525252] dark:text-[#9c9b98] leading-relaxed">
                        {feat.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        },
        {
          type: "image",
          src: "/Leave-userAdmin.png",
          alt: "Employee and Admin Leave Views",
          contain: true,
          caption: "Side-by-side Employee request view and Admin / HR approval queue."
        }
      ]
    },
    {
      id: "design-thinking",
      title: "Problem Solving by Screen",
      subtitle: "How Design Thinking resolved operational bottlenecks across every module.",
      paragraphs: [
        "Every screen was designed to remove ambiguity—whether calculating holidays in real time, enforcing manager-first approvals, or locking lunch orders at 10:30 AM."
      ],
      media: [
        {
          type: "custom",
          render: () => <ScreenProblemSolving items={ADVITIIX_SCREEN_SOLUTIONS} accent="blue" />
        }
      ]
    },
    {
      id: "user-flow",
      title: "User Flow",
      subtitle: "Conditional routing for Leave Approvals and 10:30 AM Meal Cutoff.",
      fullWidth: true,
      paragraphs: [
        "Switch between the Leave & Approval Flow (manager-first vs. HR routing based on duration) and the Daily Meal & Billing Flow (10:30 AM cutoff and absence anomaly flagging)."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876]">
                  CORE OPERATIONAL FLOWS
                </span>
                <div className="flex gap-1.5 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] p-1 font-mono text-xs">
                  {(
                    [
                      { id: "leave", label: "Leave & Approval Flow" },
                      { id: "food", label: "Meal & Billing Flow" }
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
                markerId={`adv-arrow-${flowTab}`}
                accent="blue"
              />
            </div>
          )
        },
        {
          type: "image",
          src: "/Leave-Userflow.png",
          alt: "Leave Management User Flow",
          contain: true,
          caption: "Original system architecture and leave state flow mapping."
        }
      ]
    },
    {
      id: "ux-writing",
      title: "UX Writing & Clarity",
      subtitle: "Replacing vague corporate statuses with concrete numbers and named owners.",
      paragraphs: [
        "Internal tools fail when copy hides accountability. I established four strict microcopy rules across every modal, status badge, and confirmation dialog."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="grid gap-4 sm:grid-cols-2">
              {UX_WRITING_RULES.map((item) => (
                <div
                  key={item.rule}
                  className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 space-y-3">
                  <h4 className="font-sans text-sm font-medium text-[#0d0d0d] dark:text-[#f0eeea]">
                    {item.rule}
                  </h4>
                  <div className="rounded-lg bg-rose-500/[0.06] dark:bg-rose-500/[0.08] px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
                    <span className="font-mono text-[10px] uppercase mr-2">AVOID:</span>
                    {item.bad}
                  </div>
                  <div className="rounded-lg bg-emerald-500/[0.06] dark:bg-emerald-500/[0.08] px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
                    <span className="font-mono text-[10px] uppercase mr-2">USE:</span>
                    {item.good}
                  </div>
                </div>
              ))}
            </div>
          )
        }
      ]
    },
    {
      id: "outcome",
      title: "Food Kiosk & Outcome",
      subtitle: "From daily ₹80 lunch ordering to locked monthly vendor ledgers.",
      paragraphs: [
        "Teams now rely on one trusted dashboard instead of jumping between chat threads and spreadsheets—cutting HR leave follow-ups and eliminating daily lunch ordering waste."
      ],
      media: [
        {
          type: "custom",
          caption: "Daily ₹80 meal ordering (10:30 AM cutoff) and Receptionist monthly billing ledger.",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-[#0e0e10] p-4 sm:p-6 text-[#f0eeea]">
              <div className="grid gap-4 md:grid-cols-2">
                {/* Employee Daily Meal Card */}
                <div className="rounded-xl border border-white/[0.08] bg-[#141417] p-4 space-y-3">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-teal-300 uppercase tracking-[0.16em]">
                      EMPLOYEE · DAILY MEAL
                    </span>
                    <span className="rounded bg-amber-500/15 text-amber-300 px-2 py-0.5">
                      CUTOFF 10:30 AM
                    </span>
                  </div>
                  <div>
                    <h4 className="font-sans text-base font-medium text-white">
                      Today’s Office Lunch · ₹80 / meal
                    </h4>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      Confirm before 10:30 AM. Auto-locks for vendor headcount.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-center font-mono text-xs text-emerald-300 font-semibold">
                      Yes · Order Meal
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-center font-mono text-xs text-neutral-400">
                      No · Skip Today
                    </div>
                  </div>
                </div>

                {/* Receptionist Headcount & Billing Ledger */}
                <div className="rounded-xl border border-white/[0.08] bg-[#141417] p-4 space-y-3">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-blue-400 uppercase tracking-[0.16em]">
                      RECEPTION · BILLING LEDGER
                    </span>
                    <span className="text-neutral-400">21 × ₹80 = ₹1,680</span>
                  </div>
                  <div className="space-y-1.5 font-mono text-[11px]">
                    {[
                      { name: "Confirmed Yes", val: "21 meals", badge: "text-emerald-400" },
                      { name: "Absent Anomaly", val: "1 flagged", badge: "text-amber-400" },
                      { name: "Monthly Ledger", val: "Locked · Paid", badge: "text-neutral-300" }
                    ].map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between rounded-lg bg-[#101013] border border-white/[0.05] px-3 py-1.5">
                        <span className="text-neutral-400">{row.name}</span>
                        <span className={row.badge}>{row.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )
        }
      ]
    }
  ];

  return (
    <EditorialCaseStudy
      title="Leave & Operations Management Platform"
      overview="A 0-to-1 workforce operating system I designed and built — uniting Employee Leave Management, Project Tracking, HR Approvals, and Daily Food Kiosk billing."
      meta={[
        { label: "PROJECT TYPE", value: "0-to-1 Product & System Design" },
        { label: "MY ROLE", value: "Sole Product Designer & Frontend Developer" },
        { label: "PLATFORM", value: "Responsive Enterprise Web App" },
        { label: "SCOPE", value: "4 Role Apps · Leave, Projects, HR & Food Kiosk" }
      ]}
      heroImage="/Leave.png"
      heroAlt="Multi-Role Leave & Operations Management Platform Showcase"
      sections={sections}
      nextProject={{
        title: "AI Inspect Cobot 5.2.9",
        description:
          "Enterprise industrial AI visual-inspection platform separating Admin model training from Operator floor runs.",
        image: "",
        customImage: renderCobotThumb,
        link: "/model-pipeline"
      }}
    />
  );
}
