import { useState } from "react";
import EditorialCaseStudy, { type CaseStudySection } from "./shared/EditorialCaseStudy";
import ScreenProblemSolving, { type ScreenProblemItem } from "./shared/ScreenProblemSolving";
import UserFlowChart, { type FlowEdge, type FlowNode } from "./shared/UserFlowChart";

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.late.rides";

const LATE_MOBILE_SCREENS = [
  { src: "/late-screen-1.png", alt: "LATE Rides Route & Ride Selector", offset: "sm:translate-y-4 sm:-rotate-2" },
  { src: "/late-screen-2.jpg", alt: "LATE Rides Confirm Pickup Location", offset: "sm:-translate-y-2" },
  { src: "/late-screen-3.png", alt: "LATE Rides Available Drivers Radar", offset: "sm:translate-y-3" },
  { src: "/late-screen-4.png", alt: "LATE Rides Current Ride & Driver Card", offset: "sm:-translate-y-3 sm:rotate-2" },
  { src: "/late-screen-5.jpg", alt: "LATE Rides Carpool Available Trips", offset: "sm:translate-y-2 sm:-rotate-1" },
  { src: "/late-screen-6.png", alt: "LATE Rides Carpool Trip Details", offset: "sm:-translate-y-3" },
  { src: "/late-screen-7.jpg", alt: "LATE Rides Booking Confirmed Modal", offset: "sm:translate-y-3" },
  { src: "/late-screen-8.png", alt: "LATE Rides Trip PIN & Driver Details", offset: "sm:-translate-y-2 sm:rotate-1" }
];

const PERSONAS = {
  rider: {
    title: "Daily Commuter (Rider)",
    subtitle: "Wants one app for quick solo rides and shared daily travel",
    goals: [
      "Pick easily between an instant ride and a shared carpool.",
      "See the pickup spot, drop-off, and fare clearly before booking.",
      "Track the ride live and call or message the driver if needed."
    ],
    frustrations: [
      "Booking a solo cab every day gets expensive fast.",
      "Carpooling feels messy when routes, seat counts, and meeting points aren't clear."
    ]
  },
  driver: {
    title: "Driver / Ride Host",
    subtitle: "Needs fast, clear ride requests without messy screens",
    goals: [
      "See pickup, drop-off, and fare right away before accepting.",
      "Message or call the passenger easily to confirm the exact pickup spot.",
      "Keep navigation, trip status, and past trips organized in Driver Mode."
    ],
    frustrations: [
      "Crowded request cards make it hard to tell if a pickup is nearby.",
      "Wrong or vague pickup pins lead to back-and-forth phone calls."
    ]
  }
};

const LATE_SCREEN_SOLUTIONS: ScreenProblemItem[] = [
  {
    id: "late-onboarding",
    step: "01",
    screen: "Onboarding & Auth",
    stage: "Empathize + Define",
    problem: "Long sign-up forms delay commuters who need a ride urgently in the morning.",
    thinking: "Stripped onboarding down to phone number, OTP verification, and 1-tap location permission.",
    solution: "Built a fast 3-step OTP entry with clear location rationale so riders reach the map in under 15 seconds."
  },
  {
    id: "late-home",
    step: "02",
    screen: "Home & Mode Selector",
    stage: "Define + Ideate",
    problem: "Burying Carpool inside a side drawer made users treat LATE as only a solo cab app.",
    thinking: "Asked how both travel behaviors could share equal hierarchy without cluttering the map.",
    solution: "Placed Instant Ride and Carpool side-by-side at the top of the home sheet with saved Home/Work shortcuts."
  },
  {
    id: "late-fare",
    step: "03",
    screen: "Pickup Pin & Fare",
    stage: "Ideate + Prototype",
    problem: "Vague pickup pins cause driver-rider phone calls, and hidden surge fees break trust.",
    thinking: "Combined precision landmark snapping with transparent Bike, Auto, and Cab fare cards.",
    solution: "Added a draggable pickup pin with landmark labels and upfront fare + ETA comparison before booking."
  },
  {
    id: "late-radar",
    step: "04",
    screen: "Live Driver Radar",
    stage: "Prototype + Test",
    problem: "Static loading spinners make riders think the app froze while searching for a captain.",
    thinking: "Replaced generic loaders with spatial feedback showing active search radius and retry options.",
    solution: "Designed an animated live radar screen with countdown timer and auto-expand fallback if no driver accepts in 45s."
  },
  {
    id: "late-trip",
    step: "05",
    screen: "Trip PIN & Tracking",
    stage: "Define + Test",
    problem: "Wrong-passenger pickups and safety anxiety during solo or shared commutes.",
    thinking: "Required a shared verification handshake before the ride timer or billing begins.",
    solution: "Added a prominent 4-digit Trip PIN, vehicle plate badge, in-app chat, and pinned SOS button on the live map."
  },
  {
    id: "late-carpool",
    step: "06",
    screen: "Carpool Discovery",
    stage: "Empathize + Ideate",
    problem: "Carpooling feels chaotic when walking distance, seat count, and wait rules aren't explicit.",
    thinking: "Structured carpool cards around the 4 facts commuters check first: time, seats, host rating, and walk distance.",
    solution: "Created clean trip cards, a map-backed Trip Details view, and a 5-minute wait window on booking confirmation."
  },
  {
    id: "late-driver",
    step: "07",
    screen: "Driver Mode",
    stage: "Empathize + Prototype",
    problem: "Drivers driving in traffic cannot read dense, multi-paragraph ride request popups.",
    thinking: "Designed for a 2-second glance: high-contrast #FFB200 accents, large pickup/drop labels, and upfront earnings.",
    solution: "Built a dedicated Driver Mode with scannable request cards, turn-by-turn navigation, and earnings history."
  }
];

const DESIGN_THINKING = [
  { stage: "01 · Empathize", note: "Studied daily commuter costs and how drivers scan incoming requests." },
  { stage: "02 · Define", note: "Framed how one app could support both instant rides and shared carpools." },
  { stage: "03 · Ideate", note: "Put Instant Ride and Carpool side-by-side right on the home screen." },
  { stage: "04 · Prototype", note: "Built 78+ connected screens with a #FFB200 design system in Figma." },
  { stage: "05 · Ship", note: "Handed off specs and edge states for the live Google Play release." }
];

const COMPETITIVE_ROWS = [
  { app: "Uber / Ola", instant: "Strong", carpool: "Limited", gap: "Focused mainly on solo on-demand cabs" },
  { app: "Rapido", instant: "Bike & Auto", carpool: "No", gap: "No long-route or scheduled carpooling" },
  { app: "BlaBlaCar", instant: "No", carpool: "Intercity", gap: "Not built for quick daily city rides" },
  { app: "LATE Rides", instant: "Yes", carpool: "Yes", gap: "Combines instant booking + carpool in one flow" }
];

const IA_GROUPS = [
  { area: "Onboarding & Auth", items: ["Splash & Logo", "Phone / OTP", "Location Access"] },
  { area: "Instant Ride", items: ["Pickup & Drop Pin", "Bike / Auto / Cab", "Live Radar", "4-Digit PIN"] },
  { area: "Carpool", items: ["Route Search", "Available Trips", "Seat & Fare View", "Request Ride"] },
  { area: "Driver Mode", items: ["Incoming Requests", "Trip Navigation", "Earnings & History"] },
  { area: "In-Trip & Account", items: ["Live Map Tracking", "Rider–Driver Chat", "Saved Places & Help"] }
];

const RIDE_FLOW_GRAPHS: Record<
  "instant" | "carpool",
  { viewBox: string; nodes: FlowNode[]; edges: FlowEdge[] }
> = {
  instant: {
    viewBox: "0 0 880 540",
    nodes: [
      { id: "start", kind: "pill", x: 110, y: 80, w: 152, h: 52, label: ["User opens", "LATE Rides app"] },
      { id: "pins", kind: "screen", x: 330, y: 80, w: 148, h: 58, label: ["Home & Map", "Pickup / Drop Pins"] },
      { id: "fare", kind: "diamond", x: 545, y: 80, w: 128, h: 88, label: ["Mode & fare", "confirmed?"] },
      { id: "radar", kind: "system", x: 545, y: 225, w: 144, h: 56, label: ["Live Driver", "Radar Search"] },
      { id: "matched", kind: "diamond", x: 545, y: 355, w: 128, h: 88, label: ["Captain", "matched?"] },
      { id: "expand", kind: "io", x: 755, y: 355, w: 144, h: 56, label: ["Expand radius", "or retry"] },
      { id: "pin", kind: "io", x: 545, y: 480, w: 144, h: 54, label: ["Verify 4-Digit", "Trip PIN"] },
      { id: "live", kind: "screen", x: 330, y: 480, w: 148, h: 58, label: ["Live Trip", "Map & Chat"] },
      { id: "end", kind: "pill", x: 110, y: 480, w: 152, h: 52, label: ["Ride completed", "& receipt saved"] }
    ],
    edges: [
      { id: "e1", d: "M 186 80 H 254" },
      { id: "e2", d: "M 404 80 H 479" },
      { id: "e3", d: "M 545 36 V 16 H 330 V 49", label: "no", labelX: 438, labelY: 16 },
      { id: "e4", d: "M 545 124 V 195", label: "yes", labelX: 566, labelY: 158 },
      { id: "e5", d: "M 545 253 V 309" },
      { id: "e6", d: "M 609 355 H 681", label: "no", labelX: 644, labelY: 339 },
      { id: "e7", d: "M 755 327 V 225 H 619" },
      { id: "e8", d: "M 545 399 V 451", label: "yes", labelX: 566, labelY: 425 },
      { id: "e9", d: "M 471 480 H 406" },
      { id: "e10", d: "M 256 480 H 188" }
    ]
  },
  carpool: {
    viewBox: "0 0 880 540",
    nodes: [
      { id: "start", kind: "pill", x: 110, y: 80, w: 152, h: 52, label: ["User picks", "Carpool Mode"] },
      { id: "route", kind: "io", x: 330, y: 80, w: 148, h: 56, label: ["Enter Route,", "Time & Seats"] },
      { id: "trips", kind: "screen", x: 545, y: 80, w: 148, h: 58, label: ["Available", "Carpool Trips"] },
      { id: "fit", kind: "diamond", x: 545, y: 220, w: 128, h: 88, label: ["Match host", "& timing?"] },
      { id: "adjust", kind: "io", x: 755, y: 220, w: 144, h: 56, label: ["Adjust time", "/ nearby hub"] },
      { id: "details", kind: "screen", x: 545, y: 355, w: 148, h: 58, label: ["Trip Details &", "Pickup Walk"] },
      { id: "req", kind: "system", x: 330, y: 355, w: 144, h: 56, label: ["Request &", "Lock Seat"] },
      { id: "approved", kind: "diamond", x: 330, y: 480, w: 128, h: 88, label: ["Host", "approved?"] },
      { id: "reselect", kind: "io", x: 110, y: 480, w: 148, h: 54, label: ["Pick another", "carpool host"] },
      { id: "ride", kind: "screen", x: 545, y: 480, w: 148, h: 58, label: ["Verify PIN &", "Shared Ride"] },
      { id: "end", kind: "pill", x: 755, y: 480, w: 148, h: 52, label: ["Arrived &", "Fare Split"] }
    ],
    edges: [
      { id: "c1", d: "M 186 80 H 254" },
      { id: "c2", d: "M 404 80 H 469" },
      { id: "c3", d: "M 545 109 V 174" },
      { id: "c4", d: "M 609 220 H 681", label: "no", labelX: 644, labelY: 204 },
      { id: "c5", d: "M 755 192 V 20 H 330 V 50" },
      { id: "c6", d: "M 545 264 V 324", label: "yes", labelX: 566, labelY: 294 },
      { id: "c7", d: "M 471 355 H 404" },
      { id: "c8", d: "M 330 383 V 434" },
      { id: "c9", d: "M 266 480 H 186", label: "no", labelX: 226, labelY: 464 },
      { id: "c10", d: "M 110 453 V 150 H 545 V 111" },
      { id: "c11", d: "M 394 480 H 469", label: "yes", labelX: 432, labelY: 464 },
      { id: "c12", d: "M 619 480 H 679" }
    ]
  }
};

export default function LateRides() {
  const [personaTab, setPersonaTab] = useState<"rider" | "driver">("rider");
  const [flowTab, setFlowTab] = useState<"instant" | "carpool">("instant");
  const activePersona = PERSONAS[personaTab];
  const activeFlowGraph = RIDE_FLOW_GRAPHS[flowTab];

  const sections: CaseStudySection[] = [
    {
      id: "background",
      title: "Work Background",
      subtitle: "From brand identity and logo design to 78+ mobile screens in 3 months.",
      paragraphs: [
        "LATE Rides is a real freelance mobile product published live on the Google Play Store. I joined the project from the beginning to shape both the brand identity and the complete Android application experience.",
        "The core product challenge was combining two very different travel behaviors—booking an instant solo ride and sharing seats on a scheduled carpool route—into one clear app for both riders and drivers."
      ],
      bullets: [
        {
          label: "Brand Identity from Scratch",
          text: "Designed the golden-amber (#FFB200) handlebar-and-car logo, wordmark, color tokens, and visual system."
        },
        {
          label: "Dual-Mode Architecture",
          text: "Put Instant Ride and Carpool side-by-side at the front so commuters don't have to hunt through menus."
        },
        {
          label: "78+ Connected Screens",
          text: "Covered onboarding, pickup/drop routing, fare previews, Driver Mode, live tracking, chat, and trip history."
        }
      ],
      media: [
        {
          type: "image",
          src: "/late-onboarding.jpg",
          alt: "LATE Rides Onboarding and Ride Mode Screens",
          caption: "Onboarding flow and ride mode selection screens."
        }
      ]
    },
    {
      id: "users",
      title: "Rider & Driver Flows",
      subtitle: "Balancing quick solo bookings with clear shared-route coordination.",
      paragraphs: [
        "A ride-sharing app fails if riders don't trust the pickup pin or if drivers can't read an incoming request in two seconds. I mapped separate journeys and empathy states for both sides of the marketplace."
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
                  {(["rider", "driver"] as const).map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setPersonaTab(role)}
                      className={`rounded-md px-3 py-1.5 capitalize transition-all ${
                        personaTab === role
                          ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-semibold"
                          : "text-neutral-500 hover:text-black dark:hover:text-white"
                      }`}>
                      {role}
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
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal-600 dark:text-teal-300 block">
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
      id: "process-ia",
      title: "Process, Competitors & IA",
      subtitle: "Design thinking, market comparison, and how the 78+ screens are structured.",
      paragraphs: [
        "Before jumping into UI, I mapped out where existing ride apps fall short, ran through a five-step design thinking loop, and organized the product's information architecture so riders and drivers never get lost."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="space-y-6">
              {/* Design Thinking Process */}
              <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876] block">
                  DESIGN THINKING PROCESS
                </span>
                <div className="grid gap-3 sm:grid-cols-5">
                  {DESIGN_THINKING.map((item) => (
                    <div key={item.stage} className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-3.5 space-y-1.5">
                      <span className="font-mono text-[10px] text-amber-600 dark:text-amber-400 block">
                        {item.stage}
                      </span>
                      <p className="text-xs text-[#3f3f46] dark:text-[#c8c7c4] leading-relaxed">
                        {item.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Screen-by-Screen Problem Solving */}
              <ScreenProblemSolving items={LATE_SCREEN_SOLUTIONS} accent="amber" />

              {/* Competitive Analysis */}
              <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876] block">
                  COMPETITIVE ANALYSIS
                </span>

                {/* Mobile Card List (< 640px) */}
                <div className="sm:hidden space-y-3">
                  {COMPETITIVE_ROWS.map((row) => (
                    <div
                      key={row.app}
                      className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-3.5 space-y-2 border border-black/[0.05] dark:border-white/[0.06]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-sans text-sm font-medium text-[#0d0d0d] dark:text-[#f0eeea]">
                          {row.app}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
                        <div className="rounded-lg bg-white dark:bg-[#131315] px-2.5 py-1.5">
                          <span className="text-[#787876] block">INSTANT</span>
                          <span className="text-[#0d0d0d] dark:text-[#f0eeea] font-medium">{row.instant}</span>
                        </div>
                        <div className="rounded-lg bg-white dark:bg-[#131315] px-2.5 py-1.5">
                          <span className="text-[#787876] block">CARPOOL</span>
                          <span className="text-[#0d0d0d] dark:text-[#f0eeea] font-medium">{row.carpool}</span>
                        </div>
                      </div>
                      <p className="text-xs text-[#525252] dark:text-[#9c9b98] leading-relaxed">
                        {row.gap}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Desktop Table (>= 640px) */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="w-full text-left text-xs min-w-[480px]">
                    <thead>
                      <tr className="border-b border-black/[0.08] dark:border-white/[0.08] font-mono text-[10px] uppercase tracking-wider text-[#787876]">
                        <th className="pb-2.5">Platform</th>
                        <th className="pb-2.5">Instant Ride</th>
                        <th className="pb-2.5">Carpool</th>
                        <th className="pb-2.5">Key Observation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
                      {COMPETITIVE_ROWS.map((row) => (
                        <tr key={row.app} className="text-[#262626] dark:text-[#deddd9]">
                          <td className="py-3 font-medium">{row.app}</td>
                          <td className="py-3">{row.instant}</td>
                          <td className="py-3">{row.carpool}</td>
                          <td className="py-3 text-[#525252] dark:text-[#9c9b98]">{row.gap}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Information Architecture */}
              <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876] block">
                  INFORMATION ARCHITECTURE
                </span>
                <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {IA_GROUPS.map((group) => (
                    <div key={group.area} className="rounded-xl bg-[#f7f5f2] dark:bg-[#1b1b1e] p-3.5 space-y-2">
                      <h4 className="font-sans text-xs font-semibold text-[#0d0d0d] dark:text-white">
                        {group.area}
                      </h4>
                      <ul className="space-y-1 text-[11px] text-[#525252] dark:text-[#9c9b98]">
                        {group.items.map((sub) => (
                          <li key={sub}>• {sub}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: "flows",
      title: "User Flow",
      subtitle: "Instant Ride and Carpool flows designed to keep every step clear.",
      fullWidth: true,
      paragraphs: [
        "Supporting two different travel modes in one app meant users needed to see where they were going without extra menus. Switch between Instant Ride and Carpool below to inspect the core user flow."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#131315] p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#787876]">
                  RIDE + CARPOOL FLOW
                </span>
                <div className="flex gap-1.5 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] p-1 font-mono text-xs">
                  {(
                    [
                      { id: "instant", label: "Instant Ride" },
                      { id: "carpool", label: "Carpool" }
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
                markerId={`late-arrow-${flowTab}`}
                accent="amber"
              />
            </div>
          )
        }
      ]
    },
    {
      id: "design-system",
      title: "Brand & Design System",
      subtitle: "Built from scratch to keep 78+ mobile screens consistent.",
      paragraphs: [
        "I created the LATE brand identity from zero—starting with the golden-amber (#FFB200) handlebar-and-car logo, high-contrast color tokens, and reusable mobile components for map pins, ride cards, fare summaries, and PIN verification."
      ],
      media: [
        {
          type: "custom",
          render: () => (
            <div className="grid gap-5 sm:grid-cols-12">
              <div className="sm:col-span-5 rounded-2xl bg-white p-6 flex flex-col items-center justify-center border border-black/[0.06]">
                <img
                  src="/late-logo.png"
                  alt="LATE Rides Official Logo"
                  loading="lazy"
                  className="w-36 h-auto object-contain"
                />
                <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                  OFFICIAL LOGO · #FFB200
                </span>
              </div>

              <div className="sm:col-span-7 rounded-2xl bg-white dark:bg-[#131315] border border-black/[0.06] dark:border-white/[0.06] p-6 space-y-5">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#787876] block mb-3">
                    COLOR TOKENS
                  </span>
                  <div className="grid grid-cols-4 gap-2.5">
                    {[
                      { hex: "#FFB200", name: "Brand Amber" },
                      { hex: "#111113", name: "Ink Dark" },
                      { hex: "#F7F5F2", name: "Map Surface" },
                      { hex: "#10B981", name: "Pickup Active" }
                    ].map((swatch) => (
                      <div key={swatch.hex} className="space-y-1.5">
                        <div
                          className="h-10 rounded-lg border border-black/10"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="font-mono text-[10px] text-[#525252] dark:text-[#a6a5a2] block">
                          {swatch.hex}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#787876] block mb-2">
                    CORE UI PATTERNS
                  </span>
                  <div className="flex flex-wrap gap-2 font-mono text-[11px] text-[#3f3f46] dark:text-[#c8c7c4]">
                    {["Ride Mode Cards", "Upfront Fare Pill", "Driver Radar", "4-Digit Trip PIN", "Live Map Sheet"].map(
                      (token) => (
                        <span
                          key={token}
                          className="rounded-lg bg-[#f7f5f2] dark:bg-[#1b1b1e] px-3 py-1.5">
                          {token}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: "outcome",
      title: "The Outcome",
      subtitle: "Shipped to production and published live on Google Play Store.",
      paragraphs: [
        "Every flow—from GPS permission prompts and empty ride states to live trip tracking and Driver Mode—was organized into clean Figma components and handed off for Android implementation.",
        "LATE Rides is currently live on the Google Play Store supporting instant rides, carpooling, real-time tracking, and in-app chat."
      ],
      media: [
        {
          type: "custom",
          caption: "LATE Rides mobile screen collection — ride booking, carpool matching, driver radar, PIN verification, and trip confirmation.",
          render: () => (
            <div className="rounded-2xl bg-[#f2f2f0] p-6 sm:p-10 overflow-hidden">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 items-center">
                {LATE_MOBILE_SCREENS.map((screen) => (
                  <div
                    key={screen.src}
                    className={`rounded-[24px] bg-[#141416] p-1.5 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-[1.03] ${screen.offset}`}>
                    <div className="overflow-hidden rounded-[19px] bg-white aspect-[9/19.5]">
                      <img
                        src={screen.src}
                        alt={screen.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        }
      ]
    }
  ];

  return (
    <EditorialCaseStudy
      title="LATE Rides — Ride & Carpool App"
      overview="Designing a unified mobile experience for commuters who want to book instant solo rides or share daily journeys — from initial brand identity and logo to 78+ production Android screens."
      meta={[
        { label: "PROJECT TYPE", value: "Freelance End-to-End Product" },
        { label: "MY ROLE", value: "Brand & Product Designer" },
        { label: "TIMELINE", value: "3 Months · 78+ Screens" },
        { label: "STATUS", value: "Live on Google Play Store" }
      ]}
      ctaLabel="View on Play Store"
      ctaHref={PLAY_STORE_URL}
      heroImage="/late-main-showcase.jpg"
      heroAlt="LATE Rides — Ride + Carpool App Showcase"
      sections={sections}
      nextProject={{
        title: "EduHire",
        description:
          "AI-powered e-learning and interview preparation mobile app with course discovery and study assistant.",
        image: "/gen-eduhire.png",
        link: "/eduhire"
      }}
    />
  );
}
