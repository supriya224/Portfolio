import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Car,
  CheckCircle2,
  Compass,
  ExternalLink,
  Layers,
  MapPin,
  MessageSquare,
  Navigation,
  ShieldAlert,
  Smartphone,
  Users
} from "lucide-react";
import { Link } from "react-router-dom";

const getSectionTag = (label: string) => `// ${label}`;
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.late.rides";
const RESUME_URL =
  "https://drive.google.com/file/d/1NUZyCR1y4WqBA25RMbUZXfOT6MMC8GjE/view?usp=sharing";

const TAB_ACTIVE =
  "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-semibold shadow-sm";
const TAB_INACTIVE =
  "text-neutral-500 hover:text-black dark:hover:text-white bg-black/[0.03] dark:bg-white/[0.04]";

const PERSONAS = {
  rider: {
    label: "Rider · Working Assumption",
    title: "Daily Commuter",
    subtitle: "Wants one app for quick solo rides and shared daily travel",
    context:
      "Travels regularly between home, office, or transit stops. Sometimes needs a ride right away when running late; other days wants to share a ride on the same route to save money.",
    goals: [
      "Pick easily between an instant ride and a shared carpool.",
      "See the pickup spot, drop-off, and fare clearly before booking.",
      "Track the ride live and call or message the driver if needed."
    ],
    frustrations: [
      "Booking a solo cab every day gets expensive fast.",
      "Carpooling feels messy when routes, seat counts, and meeting points aren't clear.",
      "Unclear pricing or missing arrival updates cause stress."
    ],
    empathy: {
      says: "“Just tell me how much it costs, where to stand, and when the car gets here.”",
      thinks: "Should I book a normal ride now, or is someone already going my way?",
      does: "Checks fare and wait time, drops the pickup pin, and messages the driver.",
      feels: "Unsure before booking; relaxed once the car and route show up live."
    }
  },
  driver: {
    label: "Driver · Working Assumption",
    title: "Driver / Ride Host",
    subtitle: "Needs fast, clear ride requests without messy screens",
    context:
      "Either takes on-demand bookings or offers empty seats on a planned route. Needs to check a request in a couple of seconds without getting distracted while driving.",
    goals: [
      "See pickup, drop-off, and fare right away before accepting.",
      "Message or call the passenger easily to confirm the exact pickup spot.",
      "Keep navigation, trip status, and past trips organized in Driver Mode."
    ],
    frustrations: [
      "Crowded request cards make it hard to tell if a pickup is nearby.",
      "Jumping between maps and messages wastes time.",
      "Wrong or vague pickup pins lead to back-and-forth phone calls."
    ],
    empathy: {
      says: "“Show me where they are, where they're going, and let me accept in one tap.”",
      thinks: "Is this pickup on my way, and is the rider waiting outside?",
      does: "Turns on Driver Mode, scans incoming requests, accepts, and follows the map.",
      feels: "Focused on the road; annoyed by tiny text or extra steps."
    }
  }
};

const RIDER_JOURNEY = [
  {
    stage: "01 · Pick Mode",
    action: "Opens the app and picks Instant Ride or Carpool",
    expectation: "Know right away where to book solo vs. share a ride",
    friction: "Having to dig through menus to find carpooling",
    response: "Put both ride modes right at the front of the home screen"
  },
  {
    stage: "02 · Route & Price",
    action: "Enters pickup and drop-off; checks route and fare",
    expectation: "See the exact price and pin before confirming",
    friction: "Surprise charges or confusing pickup markers",
    response: "Showed fare upfront along with clear pickup and drop pins"
  },
  {
    stage: "03 · Pickup",
    action: "Books the ride, checks driver info, chats or calls",
    expectation: "Easy way to tell the driver the exact gate or landmark",
    friction: "Losing the map or trip status while sending a message",
    response: "Added chat and call buttons right inside the active trip card"
  },
  {
    stage: "04 · Live Trip & History",
    action: "Follows the trip on the map and views past rides later",
    expectation: "Live tracking during the ride and a receipt afterward",
    friction: "Not knowing when a trip is marked done or where receipts live",
    response: "Kept a clear live tracking view and a clean trip history list"
  }
];

const DRIVER_JOURNEY = [
  {
    stage: "01 · Driver Mode",
    action: "Switches into Driver Mode and goes online",
    expectation: "Know clearly whether you're in Rider or Driver mode",
    friction: "Confusing rider screens mixed with driver controls",
    response: "Separated Driver Mode with its own clear status toggle"
  },
  {
    stage: "02 · Check Request",
    action: "Looks at a new ride or carpool seat request",
    expectation: "Read pickup, drop-off, and fare in two seconds",
    friction: "Long text or hidden route details",
    response: "Designed clean request cards with route and fare at the top"
  },
  {
    stage: "03 · Drive & Pickup",
    action: "Accepts the ride, coordinates pickup, and navigates",
    expectation: "Go straight from accepting to seeing the route",
    friction: "Too many taps to call the rider or start navigation",
    response: "Put call, chat, and map directions on the active trip screen"
  },
  {
    stage: "04 · End Trip",
    action: "Completes the ride and checks trip history",
    expectation: "Clear trip finish confirmation and a record of completed rides",
    friction: "Unclear finish button or missing trip records",
    response: "Added a clear end-trip confirmation and clean history log"
  }
];

const SCREEN_MODULES = [
  {
    id: "brand",
    title: "01 · Logo, Branding & Onboarding",
    count: "6+ screens",
    goal: "Explain what LATE Rides does as soon as someone opens the app.",
    decisions:
      "I designed the LATE logo, picked the warm amber/yellow color palette, and made short onboarding screens showing both Instant Ride and Carpool without walls of text."
  },
  {
    id: "auth",
    title: "02 · Login & Profile Setup",
    count: "8+ screens",
    goal: "Let riders and drivers sign up without getting stuck on long forms.",
    decisions:
      "Split sign-up into small, clean steps—phone number, verification, and basic profile details—with clear error messages if something is typed wrong."
  },
  {
    id: "home",
    title: "03 · Home & Ride Discovery",
    count: "7+ screens",
    goal: "Show the user's current location and let them pick a ride mode fast.",
    decisions:
      "Kept the map front and center, with a simple toggle at the top/bottom to switch between booking an instant ride and checking carpools."
  },
  {
    id: "instant",
    title: "04 · Instant Ride Booking",
    count: "9+ screens",
    goal: "Go from entering a destination to booking a ride in just a few taps.",
    decisions:
      "Built straightforward location search, route preview, upfront fare display, and a clear confirmation button."
  },
  {
    id: "carpool",
    title: "05 · Carpool Sharing & Discovery",
    count: "10+ screens",
    goal: "Help people find open seats on similar routes or share their own ride.",
    decisions:
      "Highlighted departure time, route match, open seats, and shared cost clearly so riders and hosts know what to expect before matching."
  },
  {
    id: "driver",
    title: "06 · Driver Mode & Requests",
    count: "11+ screens",
    goal: "Help drivers see incoming requests and manage active rides safely.",
    decisions:
      "Built a dedicated Driver Mode with an easy online/offline switch and large, readable request cards."
  },
  {
    id: "maps",
    title: "07 · Live Maps & Trip Tracking",
    count: "9+ screens",
    goal: "Keep the route, driver location, and arrival status easy to read.",
    decisions:
      "Used compact bottom sheets so the map stays visible instead of getting covered up during a live ride."
  },
  {
    id: "comms",
    title: "08 · In-App Chat & Calling",
    count: "6+ screens",
    goal: "Make it quick to confirm pickup spots without leaving the app.",
    decisions:
      "Placed chat and call actions right inside the active trip view so nobody loses track of the ride."
  },
  {
    id: "history",
    title: "09 · Trip History & Account",
    count: "7+ screens",
    goal: "Let users check past rides, fares, and account settings anytime.",
    decisions:
      "Grouped past trips cleanly with status tags (completed, cancelled), dates, and route summaries."
  },
  {
    id: "edge",
    title: "10 · Empty, Loading & Error States",
    count: "5+ screens",
    goal: "Make sure users never hit a dead end when something goes wrong.",
    decisions:
      "Designed screens for turned-off GPS, no rides nearby, no carpool matches, booking cancellations, and slow internet retries."
  }
];

const COMPETITORS = [
  {
    name: "Uber / Ola",
    focus: "On-demand cabs & autos",
    strength: "Fast booking and familiar map interface",
    gap: "Expensive for daily commutes; not built around shared commuter routes"
  },
  {
    name: "Rapido",
    focus: "Quick solo bike & auto rides",
    strength: "Fast and cheap for short solo trips",
    gap: "Doesn't support multi-seat carpooling"
  },
  {
    name: "BlaBlaCar",
    focus: "Scheduled carpooling",
    strength: "Clear seat-sharing and route-matching flow",
    gap: "Not made for instant on-demand rides"
  },
  {
    name: "LATE Rides",
    focus: "Instant Ride + Carpool in one Android app",
    strength: "Covers both urgent solo rides and shared daily commutes",
    gap: "Needs clear mode separation so the app stays simple"
  }
];

export default function LateRides() {
  const [activePersona, setActivePersona] = useState<"rider" | "driver">("rider");
  const [activeJourney, setActiveJourney] = useState<"rider" | "driver">("rider");
  const [activeModule, setActiveModule] = useState(0);

  const persona = PERSONAS[activePersona];
  const journey = activeJourney === "rider" ? RIDER_JOURNEY : DRIVER_JOURNEY;
  const currentModule = SCREEN_MODULES[activeModule];

  return (
    <main className="min-h-screen bg-[#faf8f5] text-neutral-900 transition-colors duration-300 dark:bg-[#0c0c0c] dark:text-neutral-100">
      <div className="mx-auto max-w-5xl px-6 py-8 sm:px-10 lg:px-12 pb-24">
        {/* Navigation Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center justify-between pb-5 border-b border-black/[0.08] dark:border-white/[0.08]">
          <Link
            to="/selected-work"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-500 transition-colors hover:text-black dark:hover:text-white">
            <ArrowLeft
              size={14}
              className="transition-transform duration-200 group-hover:-translate-x-1"
            />
            <span>Back to Selected Work</span>
          </Link>

          <span className="font-mono text-xs text-neutral-400">
            CASE STUDY 01 / 06
          </span>
        </nav>

        {/* Live Play Store Verification Banner */}
        <section className="mt-5 rounded-xl border border-amber-500/25 bg-amber-500/[0.08] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-amber-950 dark:text-amber-200">
            <div className="flex items-start gap-2.5">
              <Smartphone className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
              <p>
                <strong>Live on Google Play Store:</strong> This is a real 3-month freelance project I worked on from scratch—starting from the logo and brand colors up to 78+ mobile screens.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {/* <a
                href={FIGMA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-black/15 dark:border-white/15 px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 transition-colors hover:border-black dark:hover:border-white">
                <span>Figma File</span>
                <ExternalLink size={12} />
              </a> */}
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFB200] px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-950 transition-colors hover:bg-[#ffbe2a]">
                <span>View on Google Play</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </section>

        {/* =====================================================
            A. HERO SECTION
        ====================================================== */}
        <header className="mt-8 pb-10 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
            <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
            <span>{getSectionTag("LATE RIDES · RIDE BOOKING & CARPOOLING")}</span>
          </div>

          <h1 className="mt-4 font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-neutral-950 dark:text-white leading-[1.06]">
            Designing one ride app for booking solo or sharing your trip.
          </h1>

          <p className="mt-4 max-w-3xl text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans">
            LATE Rides is an Android app that combines instant ride booking and carpooling in one place. I joined the project at the very start as the sole freelance Product Designer—creating the brand identity, mapping out rider and driver flows, and designing 78+ screens over 3 months.
          </p>

          {/* Project Metadata */}
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5 font-mono text-xs border-t border-black/[0.08] dark:border-white/[0.08] pt-5">
            <div>
              <span className="text-neutral-400 block mb-1 uppercase tracking-wider">Role</span>
              <span className="font-semibold text-neutral-950 dark:text-white">End-to-End Product Designer</span>
            </div>
            <div>
              <span className="text-neutral-400 block mb-1 uppercase tracking-wider">Duration</span>
              <span className="text-neutral-800 dark:text-neutral-200">3 Months (Freelance)</span>
            </div>
            <div>
              <span className="text-neutral-400 block mb-1 uppercase tracking-wider">Platform</span>
              <span className="text-neutral-800 dark:text-neutral-200">Android Mobile App</span>
            </div>
            <div>
              <span className="text-neutral-400 block mb-1 uppercase tracking-wider">Output</span>
              <span className="text-neutral-800 dark:text-neutral-200">78+ Screens &amp; Branding</span>
            </div>
            <div>
              <span className="text-neutral-400 block mb-1 uppercase tracking-wider">Status</span>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-600 dark:text-amber-400 font-semibold hover:underline inline-flex items-center gap-1">
                <span>Live on Play Store</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          {/* Real App Showcase */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#111215] p-2 shadow-2xl">
            <img
              src="/late-rides-hero.jpg"
              alt="LATE Rides Ride + Carpool App showing route booking, onboarding, and available drivers"
              className="w-full h-auto rounded-xl object-contain"
            />
            <div className="p-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
              <span className="text-neutral-950 dark:text-white font-medium">
                FIG 1.0 · RIDE + CARPOOL APP · RIDER &amp; DRIVER SHARING SCREENS
              </span>
              <span>Actual UI design from Figma · Published on Google Play Store</span>
            </div>
          </div>
        </header>

        {/* =====================================================
            B & C. OVERVIEW, CONTEXT & MY CONTRIBUTION
        ====================================================== */}
        <section className="py-10 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
            {getSectionTag("01 · PROJECT OVERVIEW")}
          </div>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950 dark:text-white">
            Why put instant rides and carpooling in the same app?
          </h2>

          <div className="mt-5 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4 font-sans text-sm sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
              <p>
                Normally, people have to use two different apps: one for booking a cab right now, and another for finding someone to carpool with. In real life, your travel needs change every day. Sometimes you're running late and just need a ride immediately. Other days you're doing your regular commute and want to split the cost with someone going the same way.
              </p>
              <p>
                <strong>LATE Rides</strong> brings both into one Android app. Riders can enter their pickup and drop-off, check the fare upfront, and either book an instant ride or coordinate a carpool. Drivers can switch to Driver Mode to check incoming requests, navigate, message riders, and track completed trips.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-5 space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold block">
                WHAT I ACTUALLY DID (3 MONTHS)
              </span>
              <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                  <span><strong>Product Planning:</strong> Sat down with the product requirements and broke a broad idea into clear rider and driver flows.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                  <span><strong>Brand &amp; Logo:</strong> Created the LATE Rides logo, color palette, typography, and overall look from scratch.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                  <span><strong>78+ Mobile Screens:</strong> Designed the complete UI, reusable components, edge states, and organized files for developers.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* =====================================================
            D, E & F. PROBLEM & DESIGN CHALLENGE
        ====================================================== */}
        <section className="py-10 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
            {getSectionTag("02 · THE PROBLEM")}
          </div>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950 dark:text-white">
            Two ride modes and two user roles, without confusing anyone.
          </h2>

          <blockquote className="mt-6 rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-6 font-serif text-xl sm:text-2xl text-neutral-950 dark:text-white leading-snug">
            “How do we let people book a quick solo ride or share a carpool in one simple app—while keeping it easy for both riders and drivers?”
          </blockquote>

          <div className="mt-6 grid gap-4 sm:grid-cols-3 font-mono text-xs">
            <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-5 space-y-2">
              <span className="text-amber-600 dark:text-amber-400 text-[10px] uppercase font-bold block">
                01 · EXPENSIVE SOLO RIDES
              </span>
              <p className="font-sans text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Taking solo rides every day gets pricey, while plenty of cars drive the same route with empty seats. Sharing rides only works if matching routes and seats is simple.
              </p>
            </div>

            <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-5 space-y-2">
              <span className="text-amber-600 dark:text-amber-400 text-[10px] uppercase font-bold block">
                02 · CLEAR DETAILS FOR RIDERS
              </span>
              <p className="font-sans text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Nobody wants to guess where their pickup pin is or what the fare will be. Riders need pickup, destination, price, and live status upfront.
              </p>
            </div>

            <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-5 space-y-2">
              <span className="text-amber-600 dark:text-amber-400 text-[10px] uppercase font-bold block">
                03 · FAST DECISIONS FOR DRIVERS
              </span>
              <p className="font-sans text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Drivers can't read small, messy screens while driving. They need to see where the rider is, where they're going, and accept or reject quickly.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================
            G, H & I. RESEARCH HONESTY, PERSONAS & EMPATHY MAPS
        ====================================================== */}
        <section className="py-10 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
                {getSectionTag("03 · USERS & WORKING ASSUMPTIONS")}
              </div>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950 dark:text-white">
                Who we designed for.
              </h2>
            </div>

            {/* Persona Switcher */}
            <div className="flex items-center rounded-full border border-black/[0.1] bg-black/[0.03] p-1 dark:border-white/[0.1] dark:bg-white/[0.05] font-mono text-xs">
              <button
                type="button"
                onClick={() => setActivePersona("rider")}
                className={`rounded-full px-4 py-1.5 transition-all ${activePersona === "rider" ? TAB_ACTIVE : TAB_INACTIVE}`}>
                Rider
              </button>
              <button
                type="button"
                onClick={() => setActivePersona("driver")}
                className={`rounded-full px-4 py-1.5 transition-all ${activePersona === "driver" ? TAB_ACTIVE : TAB_INACTIVE}`}>
                Driver
              </button>
            </div>
          </div>

          <p className="mt-3 text-xs font-mono text-neutral-500 dark:text-neutral-400">
            Being honest: this was a 3-month freelance build, so we didn't run formal lab usability tests. These profiles are working assumptions based on the client's brief and looking at how existing ride apps work.
          </p>

          {/* Persona Card */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-neutral-900 p-6 space-y-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
                  {persona.label}
                </span>
                <h3 className="mt-1 font-serif text-2xl text-neutral-950 dark:text-white">
                  {persona.title}
                </h3>
                <p className="text-xs font-mono text-neutral-500 mt-0.5">{persona.subtitle}</p>
              </div>

              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {persona.context}
              </p>

              <div className="grid gap-4 sm:grid-cols-2 pt-3 border-t border-black/[0.06] dark:border-white/[0.06] text-xs">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold block mb-1.5">
                    What they want
                  </span>
                  <ul className="space-y-1.5 text-neutral-700 dark:text-neutral-300">
                    {persona.goals.map((g) => (
                      <li key={g}>• {g}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-rose-600 dark:text-rose-400 font-bold block mb-1.5">
                    What gets in the way
                  </span>
                  <ul className="space-y-1.5 text-neutral-700 dark:text-neutral-300">
                    {persona.frustrations.map((f) => (
                      <li key={f}>• {f}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Empathy Map */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-3 font-sans text-xs">
              <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 font-bold block mb-1.5">
                  SAYS
                </span>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">{persona.empathy.says}</p>
              </div>
              <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 font-bold block mb-1.5">
                  THINKS
                </span>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">{persona.empathy.thinks}</p>
              </div>
              <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 font-bold block mb-1.5">
                  DOES
                </span>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">{persona.empathy.does}</p>
              </div>
              <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 font-bold block mb-1.5">
                  FEELS
                </span>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">{persona.empathy.feels}</p>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            J & K. USER JOURNEY & COMPETITIVE COMPARISON
        ====================================================== */}
        <section className="py-10 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
                {getSectionTag("04 · STEP-BY-STEP JOURNEYS")}
              </div>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950 dark:text-white">
                How a trip flows from start to finish.
              </h2>
            </div>

            <div className="flex items-center rounded-full border border-black/[0.1] bg-black/[0.03] p-1 dark:border-white/[0.1] dark:bg-white/[0.05] font-mono text-xs">
              <button
                type="button"
                onClick={() => setActiveJourney("rider")}
                className={`rounded-full px-4 py-1.5 transition-all ${activeJourney === "rider" ? TAB_ACTIVE : TAB_INACTIVE}`}>
                Rider Flow
              </button>
              <button
                type="button"
                onClick={() => setActiveJourney("driver")}
                className={`rounded-full px-4 py-1.5 transition-all ${activeJourney === "driver" ? TAB_ACTIVE : TAB_INACTIVE}`}>
                Driver Flow
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((step) => (
              <div
                key={step.stage}
                className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-4 space-y-2.5">
                <span className="font-mono text-[11px] font-bold text-amber-600 dark:text-amber-400 block">
                  {step.stage}
                </span>
                <h3 className="font-sans text-sm font-semibold text-neutral-950 dark:text-white">
                  {step.action}
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  <strong>Problem to avoid:</strong> {step.friction}
                </p>
                <p className="text-xs text-neutral-800 dark:text-neutral-200 pt-2 border-t border-black/[0.06] dark:border-white/[0.06]">
                  <strong>What I designed:</strong> {step.response}
                </p>
              </div>
            ))}
          </div>

          {/* Competitive Landscape Table */}
          <div className="mt-8 overflow-x-auto rounded-2xl border border-black/[0.08] dark:border-white/[0.08]">
            <table className="w-full text-left font-sans text-xs sm:text-sm">
              <thead className="bg-black/[0.03] dark:bg-white/[0.04] font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                <tr>
                  <th className="p-4">App</th>
                  <th className="p-4">Main Use</th>
                  <th className="p-4">What Works Well</th>
                  <th className="p-4">Where LATE Fits</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
                {COMPETITORS.map((comp) => (
                  <tr key={comp.name}>
                    <td className="p-4 font-semibold text-neutral-950 dark:text-white">{comp.name}</td>
                    <td className="p-4 text-neutral-600 dark:text-neutral-400">{comp.focus}</td>
                    <td className="p-4 text-neutral-600 dark:text-neutral-400">{comp.strength}</td>
                    <td className="p-4 text-neutral-700 dark:text-neutral-300">{comp.gap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* =====================================================
            M & N. INFORMATION ARCHITECTURE & USER FLOWS
        ====================================================== */}
        <section className="py-10 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
            {getSectionTag("05 · APP STRUCTURE & FLOWS")}
          </div>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950 dark:text-white">
            Keeping 78+ screens organized and easy to follow.
          </h2>

          <p className="mt-3 max-w-3xl text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            With both Rider and Driver features inside one app, it would have been easy for screens to feel messy. I separated the app into three clear parts while reusing the same maps, chat, and history patterns everywhere.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3 font-mono text-xs">
            <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-neutral-900 p-5 space-y-3">
              <div className="flex items-center gap-2 font-bold text-neutral-950 dark:text-white">
                <Compass size={15} className="text-amber-500" />
                <span>Start &amp; Mode Choice</span>
              </div>
              <p className="font-sans text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Onboarding &rarr; Login / Phone Verification &rarr; Home Map &rarr; Pick Instant Ride, Carpool, or Driver Mode.
              </p>
            </div>

            <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-neutral-900 p-5 space-y-3">
              <div className="flex items-center gap-2 font-bold text-neutral-950 dark:text-white">
                <Navigation size={15} className="text-amber-500" />
                <span>Booking &amp; Live Trip</span>
              </div>
              <p className="font-sans text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Pickup &amp; Drop Entry &rarr; Route, Fare &amp; Seats &rarr; Confirm &rarr; Live Tracking + Chat / Call &rarr; Trip Done.
              </p>
            </div>

            <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-neutral-900 p-5 space-y-3">
              <div className="flex items-center gap-2 font-bold text-neutral-950 dark:text-white">
                <Car size={15} className="text-amber-500" />
                <span>Driver &amp; Account</span>
              </div>
              <p className="font-sans text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Driver Mode Toggle &rarr; Incoming Request Cards &rarr; Accept / Navigate &rarr; Trip History, Profile &amp; Settings.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================
            P. BRAND IDENTITY & DESIGN SYSTEM
        ====================================================== */}
        <section className="py-10 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
            {getSectionTag("06 · BRANDING & UI COMPONENTS")}
          </div>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950 dark:text-white">
            Starting from zero: logo, colors, and reusable components.
          </h2>

          <p className="mt-3 max-w-3xl text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Before jumping into 78+ screens, I created the LATE brand identity and a shared set of UI components. The logo combines two-wheeler handlebars and mirrors around a car icon—showing multi-mode travel (quick rides and carpooling) in one mark—using a high-visibility <strong className="text-neutral-950 dark:text-white">#FFB200</strong> amber palette.
          </p>

          <div className="mt-6 grid gap-5 lg:grid-cols-12 items-stretch">
            {/* Actual Brand Logo Card */}
            <div className="lg:col-span-5 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white p-6 flex flex-col items-center justify-center text-center shadow-sm">
              <img
                src="/late-logo.png"
                alt="LATE Rides official logo designed by Supriya Maurya"
                className="max-h-44 w-auto object-contain"
              />
              <span className="mt-4 font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                OFFICIAL LOGO &amp; WORDMARK · #FFB200
              </span>
            </div>

            {/* Brand & System Details */}
            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2 font-mono text-xs">
              <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-5 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="h-4 w-4 rounded-full bg-[#FFB200] border border-black/10" />
                  <span className="h-4 w-4 rounded-full bg-neutral-900 dark:bg-white" />
                  <span className="h-4 w-4 rounded-full bg-emerald-500" />
                </div>
                <span className="font-bold text-neutral-950 dark:text-white block">Brand Colors (#FFB200)</span>
                <p className="font-sans text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Bright amber (#FFB200) for primary buttons and brand recognition, paired with dark high-contrast text and clear green/red trip states.
                </p>
              </div>

              <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-5 space-y-2">
                <Layers size={16} className="text-[#FFB200]" />
                <span className="font-bold text-neutral-950 dark:text-white block">Shared UI Components</span>
                <p className="font-sans text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Built reusable buttons, location inputs, bottom sheets, ride cards, driver request cards, and status tags in Figma.
                </p>
              </div>

              <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-5 space-y-2 sm:col-span-2">
                <MapPin size={16} className="text-[#FFB200]" />
                <span className="font-bold text-neutral-950 dark:text-white block">Clear Mobile Type &amp; Iconography</span>
                <p className="font-sans text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Made sure prices, street names, and ETAs stand out first, while secondary labels stay out of the way across all 78+ screens.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            Q & R. 78+ SCREENS ARCHITECTURE & EDGE CASES
        ====================================================== */}
        <section className="py-10 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
            {getSectionTag("07 · 78+ MOBILE SCREENS & EDGE CASES")}
          </div>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950 dark:text-white">
            What's inside the 78+ screens.
          </h2>

          {/* Onboarding UI Showcase */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#111215] p-2 shadow-lg">
            <img
              src="/late-onboarding.jpg"
              alt="LATE Rides onboarding screens: Book Easily, Track in Real Time, and Ride Safely"
              className="w-full h-auto rounded-xl object-contain"
            />
            <div className="p-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
              <span className="text-neutral-950 dark:text-white font-medium">
                FIG 2.0 · ONBOARDING FLOW · BOOK EASILY, TRACK IN REAL TIME, RIDE SAFELY
              </span>
              <span>Designed for quick clarity before signing in</span>
            </div>
          </div>

          {/* Interactive Module Explorer */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 font-mono text-xs">
              {SCREEN_MODULES.map((mod, idx) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModule(idx)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-left transition-all ${activeModule === idx
                    ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950 font-semibold"
                    : "border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] text-neutral-700 dark:text-neutral-300 hover:border-neutral-400"
                    }`}>
                  <span>{mod.title}</span>
                  <span className="text-[10px] opacity-75">{mod.count}</span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-neutral-900 p-6 space-y-5">
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-amber-600 dark:text-amber-400">
                  <span>FLOW DETAILS</span>
                  <span>{currentModule.count}</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-neutral-950 dark:text-white">
                  {currentModule.title}
                </h3>

                <div className="mt-4 space-y-3 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  <p>
                    <strong className="text-neutral-950 dark:text-white">What the user needs here:</strong> {currentModule.goal}
                  </p>
                  <p>
                    <strong className="text-neutral-950 dark:text-white">What I did:</strong> {currentModule.decisions}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-4 space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-950 dark:text-white">
                  <ShieldAlert size={14} className="text-amber-500" />
                  <span>EDGE CASES COVERED</span>
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  I also designed for when things don't go smoothly—like location permission turned off, no rides or carpools found nearby, cancelled bookings, loading states, and network retry prompts.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            S, T & U. ACCESSIBILITY, HANDOFF & LIVE PRODUCT
        ====================================================== */}
        <section className="py-10 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
            {getSectionTag("08 · HANDOFF & LIVE APP")}
          </div>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950 dark:text-white">
            Handing off cleanly and shipping to the Play Store.
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-5 space-y-2">
              <Users size={16} className="text-amber-500" />
              <h3 className="font-serif text-lg text-neutral-950 dark:text-white">Easy to Tap &amp; Read</h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Kept buttons large enough for one-handed thumb use, used clear labels, and made sure important ride info stands out cleanly.
              </p>
            </div>

            <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-5 space-y-2">
              <MessageSquare size={16} className="text-amber-500" />
              <h3 className="font-serif text-lg text-neutral-950 dark:text-white">Developer Handoff</h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Organized all 78+ screens by user flow in Figma with consistent component names and states so developers could build without guesswork.
              </p>
            </div>

            <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-5 space-y-2">
              <Smartphone size={16} className="text-amber-600 dark:text-amber-400" />
              <h3 className="font-serif text-lg text-neutral-950 dark:text-white">Live on Google Play</h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                LATE Rides is published on Android with ride booking, Driver Mode, live tracking, chat/calling, upfront fares, and trip history.
              </p>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline pt-1">
                <span>Open Play Store Listing</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </section>

        {/* =====================================================
            V, W, X & Y. CHALLENGES, LEARNINGS & REFLECTION
        ====================================================== */}
        <section className="py-10 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
            {getSectionTag("09 · WHAT I LEARNED")}
          </div>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950 dark:text-white">
            Going from designing screens to owning the whole product.
          </h2>

          <div className="mt-5 grid gap-6 lg:grid-cols-2 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <div className="space-y-3">
              <p>
                <strong>Hardest Part:</strong> Fitting instant rides, carpooling, and Driver Mode into a 3-month timeline without the 78+ screens feeling disconnected. Creating reusable components early saved me a lot of rework later.
              </p>
              <p>
                <strong>Main Takeaway:</strong> Working on an app that actually shipped to the Play Store taught me how much edge cases, clear mode switching, and consistent branding matter in real life—not just in pretty mockups.
              </p>
            </div>

            <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-5 space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-bold block">
                WHAT I'D IMPROVE NEXT
              </span>
              <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                <li>• Test the live Play Store app with real riders and drivers to spot where people hesitate.</li>
                <li>• Make recurring daily carpool matching and route filters even faster.</li>
                <li>• Add clearer safety/verification cues and run a full contrast check across all screens.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* =====================================================
            NEXT PROJECT NAVIGATION & FOOTER
        ====================================================== */}
        <section className="pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
              {getSectionTag("NEXT CASE STUDY")}
            </div>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-normal text-neutral-950 dark:text-white">
              Volvo Partner Connect 2.0
            </h3>
            <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400 font-sans">
              Enterprise dealer operations, PDP workflows, and executive scorecard analytics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/selected-work"
              className="inline-flex items-center gap-2 rounded-xl border border-black/15 dark:border-white/15 px-5 py-3 font-mono text-xs uppercase tracking-wider text-neutral-800 dark:text-neutral-200 hover:border-black dark:hover:border-white transition-all">
              <span>All Selected Work</span>
            </Link>

            <Link
              to="/volvo"
              className="inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-5 py-3 font-mono text-xs uppercase tracking-wider text-white transition-all hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 shadow-md">
              <span>View Next Case Study</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </section>

        {/* Bottom CTA Strip */}
        <footer className="mt-12 pt-6 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-neutral-500">
          <div>
            <span className="text-neutral-950 dark:text-white font-semibold">
              LATE Rides · End-to-End Freelance Product Design Case Study
            </span>
            <p className="text-[11px] text-neutral-400 mt-0.5">
              Supriya Maurya · Product Designer | Enterprise SaaS, AI &amp; Mobile Products
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="mailto:supriyam224@gmail.com"
              className="text-neutral-800 dark:text-neutral-200 hover:underline">
              Contact
            </a>
            <span>·</span>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-800 dark:text-neutral-200 hover:underline">
              Resume
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
