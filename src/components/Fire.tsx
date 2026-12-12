import EditorialCaseStudy, { type CaseStudySection } from "./shared/EditorialCaseStudy";

export default function Fire() {
  const sections: CaseStudySection[] = [
    {
      id: "background",
      title: "Work Background",
      subtitle: "Understanding what warehouse operators actually needed during an active alert.",
      paragraphs: [
        "This was a company client project at Advitiix Technovate. The client already had an AI model capable of detecting smoke and fire patterns from industrial CCTV video feeds across large warehouse floors.",
        "When I sat with the product team and reviewed their early dashboard, the gap was obvious: the system told operators that an alert fired, but it didn't help them quickly understand where the incident was or how serious it was."
      ],
      bullets: [
        {
          label: "Alert Fatigue",
          text: "Without visual context or confidence scores, staff couldn't tell a real hazard from steam, dust, or sun glare."
        },
        {
          label: "Slow Location Lookup",
          text: "Reading raw camera IDs like CAM-024 forced workers to mentally map numbers to physical warehouse bays under pressure."
        },
        {
          label: "Research Finding",
          text: "A 2D spatial floor map anchored to physical plant zones solved location lookup immediately."
        }
      ],
      media: [
        {
          type: "image",
          src: "/gen-fire-floormap.png",
          alt: "Conceptual AI Fire Detection Dashboard with 2D Spatial Floor Map",
          caption: "FIG 1.0 · Conceptual representation of the 2D spatial warehouse floor map and active incident triage."
        }
      ]
    },
    {
      id: "solution",
      title: "Spatial Floor Map",
      subtitle: "Turning camera IDs into clear physical zones.",
      paragraphs: [
        "Instead of burying operators in tables of camera IDs, I designed the interface around the actual building layout. Cameras sit directly on top of Zone A (Raw Storage), Zone B (Assembly Line), and Zone C (Packaging & Dispatch).",
        "When smoke or fire is detected, the exact zone pulses in crimson, opens a focused incident card with camera ID, model confidence, and severity, and lets staff verify the live CCTV feed in one click."
      ],
      media: [
        {
          type: "custom",
          caption: "FIG 2.0 · Schematic 2D floor zone breakdown used to ground alerts in physical plant geography.",
          render: () => (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-[#16181c] p-5 sm:p-7 font-mono text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 text-neutral-400">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-sans font-semibold text-white">2D FLOOR ZONES · FLOOR 02</span>
                </div>
                <span className="rounded bg-white/10 px-2.5 py-1 text-[10px] text-neutral-300">
                  CAMERAS: 6/6 ONLINE
                </span>
              </div>

              <div className="relative mt-5 h-72 sm:h-80 w-full rounded-xl border border-white/10 bg-[#0f1115] p-4 overflow-hidden">
                <div className="absolute inset-x-6 top-8 bottom-8 border border-white/15 rounded">
                  <div className="absolute left-1/3 inset-y-0 w-px bg-white/15" />
                  <div className="absolute left-2/3 inset-y-0 w-px bg-white/15" />
                </div>

                <div className="absolute left-6 top-8 w-1/3 bottom-8 p-3 bg-white/[0.02]">
                  <span className="text-[10px] text-neutral-500 font-bold block uppercase">ZONE A</span>
                  <span className="text-[10px] text-neutral-600">Raw Storage</span>
                </div>

                <div className="absolute left-[33.33%] top-8 w-1/3 bottom-8 p-3 bg-rose-500/[0.08]">
                  <span className="text-[10px] text-rose-400 font-bold uppercase block">ZONE B · ALERT</span>
                  <span className="text-[10px] text-neutral-400">Assembly Line</span>

                  <div className="mt-8 rounded-xl border border-rose-500/40 bg-[#1a1415]/95 p-3.5 shadow-xl">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 block">
                      Fire detected
                    </span>
                    <div className="mt-2 space-y-1 text-[11px] text-neutral-300">
                      <div className="flex justify-between">
                        <span className="text-neutral-500">Camera:</span>
                        <span className="font-bold text-white">CAM-024</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-500">Confidence:</span>
                        <span className="font-bold text-emerald-400">96%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute left-[66.66%] top-8 w-1/3 bottom-8 p-3 bg-white/[0.02]">
                  <span className="text-[10px] text-neutral-500 font-bold block uppercase">ZONE C</span>
                  <span className="text-[10px] text-neutral-600">Dispatch</span>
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
      subtitle: "Built for edge states, offline cameras, and fast triage.",
      paragraphs: [
        "Beyond the happy path, industrial environments lose network connections and trigger false alarms. I designed dedicated states for offline cameras, low-confidence warnings, and acknowledgement logs so safety teams never lose track of what was checked.",
        "The result gave warehouse teams an immediate visual answer to where an incident occurred and how urgent it was."
      ],
      bullets: [
        {
          label: "Confidence & Severity Hierarchy",
          text: "Separates critical fire alerts from low-confidence smoke warnings to cut down panic and false-alarm fatigue."
        },
        {
          label: "Camera Health & Offline States",
          text: "Clearly flags disconnected CCTV nodes on the floor map instead of silently hiding blind spots."
        },
        {
          label: "Production Deployment",
          text: "Shipped for industrial warehouse monitoring at Advitiix Technovate."
        }
      ],
      media: [
        {
          type: "image",
          src: "/gen-fire-detection.png",
          alt: "Fire Detection Live App Showcase",
          caption: "FIG 3.0 · Clean dark-mode industrial monitoring workspace."
        }
      ]
    }
  ];

  return (
    <EditorialCaseStudy
      title="Fire Detection Live App"
      overview="A fire and smoke monitoring dashboard redesigned around the physical warehouse floor — helping operators understand where an incident is happening, what the AI detected, and what needs attention first."
      confidentialityNote="Company Client Project · Advitiix Technovate: Internal client telemetry and proprietary floor plans are protected under NDA. Visuals shown represent my UX structure and spatial floor map design."
      meta={[
        { label: "CLIENT / COMPANY", value: "Advitiix Technovate (Client Project)" },
        { label: "MY ROLE", value: "UX/UI Product Designer" },
        { label: "PLATFORM", value: "Desktop & Tablet Operations" },
        { label: "FOCUS", value: "AI Monitoring · 2D Spatial Floor Map · Triage UX" }
      ]}
      heroImage="/gen-fire-detection.png"
      heroAlt="Fire Detection Live App Conceptual Dashboard"
      sections={sections}
      nextProject={{
        title: "Volvo Partner Connect 2.0",
        description:
          "Pan-India dealer network platform across 8 interconnected enterprise modules.",
        image: "/gen-volvo-connect.png",
        link: "/volvo"
      }}
    />
  );
}
