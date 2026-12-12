interface CobotShowcaseVisualProps {
  compact?: boolean;
}

export default function CobotShowcaseVisual({ compact = false }: CobotShowcaseVisualProps) {
  const monoSm = compact ? "text-[7px]" : "text-[10px]";
  const monoXs = compact ? "text-[6px]" : "text-[9px]";
  const monoMd = compact ? "text-[8px]" : "text-[11px]";
  const containerPad = compact ? "p-3 sm:p-4" : "p-5 sm:p-8 lg:p-10 rounded-2xl border border-white/[0.08]";

  return (
    <div
      className={`w-full h-full bg-[#0e0e10] text-[#f0eeea] select-none overflow-hidden flex flex-col justify-between ${containerPad}`}>
      {/* Window / Console Frame */}
      <div className="w-full h-full rounded-xl border border-white/[0.1] bg-[#141417] shadow-2xl overflow-hidden flex flex-col">
        {/* Sticky Top Status Header */}
        <div
          className={`flex items-center justify-between border-b border-white/[0.08] bg-[#18181c] ${
            compact ? "px-2.5 py-1.5" : "px-4 py-2.5"
          }`}>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className={`font-mono uppercase tracking-[0.14em] text-neutral-200 ${monoMd}`}>
              AI Inspect Cobot 5.2.9
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono">
            <span className={`rounded bg-emerald-500/15 text-emerald-300 px-1.5 py-0.5 ${monoSm}`}>
              LINE 02 · CELL-04A · ONLINE
            </span>
            {!compact && (
              <span className="rounded bg-white/[0.06] text-neutral-300 px-2 py-0.5 text-[10px]">
                S7-1500 PLC · 24ms / 35ms SLA
              </span>
            )}
          </div>
        </div>

        {/* Main Workspace: Sidebar + Inspection Feed + Telemetry */}
        <div className={`flex-1 grid grid-cols-12 ${compact ? "gap-2 p-2.5" : "gap-4 p-4 sm:p-5"}`}>
          {/* Left Collapsible Sidebar */}
          <div className="col-span-2 hidden sm:flex flex-col justify-between rounded-lg bg-[#101013] border border-white/[0.06] p-2">
            <div className="space-y-1.5">
              {["Dashboard", "Projects", "Capture", "Train", "Live Test", "Analytics"].map((nav, i) => (
                <div
                  key={nav}
                  className={`rounded px-2 py-1 font-mono truncate ${monoSm} ${
                    i === 4
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                      : "text-neutral-500"
                  }`}>
                  {nav}
                </div>
              ))}
            </div>
            <div className={`font-mono text-neutral-500 truncate px-1 ${monoXs}`}>
              ADMIN · ENG-04
            </div>
          </div>

          {/* Center Camera Feed with OK / NOT OK Bounding Boxes */}
          <div className="col-span-12 sm:col-span-6 rounded-lg border border-white/[0.08] bg-[#0b0b0d] relative overflow-hidden flex flex-col justify-between p-2.5">
            <div className="flex items-center justify-between font-mono z-10">
              <span className={`text-neutral-400 ${monoSm}`}>
                CAM-01 · TOP MOUNT · 60 FPS
              </span>
              <span className={`rounded bg-emerald-500 text-neutral-950 font-semibold px-1.5 py-0.5 ${monoSm}`}>
                CYCLE START
              </span>
            </div>

            {/* Simulated Inspection Part + Detection Boxes */}
            <div className="relative my-2 flex-1 min-h-[90px] rounded border border-white/[0.06] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_70%)] flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-2">
              <div className="relative rounded border-2 border-emerald-400 bg-emerald-400/10 px-3 py-2">
                <span className={`font-mono font-semibold text-emerald-300 block ${monoMd}`}>
                  OK · 99.4%
                </span>
                <span className={`font-mono text-neutral-400 ${monoXs}`}>
                  Connector Seated
                </span>
              </div>
              <div className="relative rounded border-2 border-rose-500 bg-rose-500/10 px-3 py-2">
                <span className={`font-mono font-semibold text-rose-400 block ${monoMd}`}>
                  NOT OK · 97.1%
                </span>
                <span className={`font-mono text-neutral-400 ${monoXs}`}>
                  Pin Bent · +0.4mm
                </span>
              </div>
            </div>

            <div className={`flex items-center justify-between font-mono text-neutral-400 ${monoSm}`}>
              <span>Profile: Strong v5.2</span>
              <span className="text-emerald-400">Trigger: 21.8 ms</span>
            </div>
          </div>

          {/* Right KPIs & SLA Chart */}
          <div className="col-span-12 sm:col-span-4 flex flex-col gap-2">
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { label: "PASS RATE", val: "98.6%", color: "text-emerald-400" },
                { label: "LATENCY", val: "22 ms", color: "text-neutral-100" },
                { label: "INSPECTED", val: "14,280", color: "text-neutral-100" },
                { label: "REJECTS", val: "198", color: "text-rose-400" }
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-lg bg-[#101013] border border-white/[0.06] p-2">
                  <span className={`font-mono text-neutral-500 block ${monoXs}`}>
                    {kpi.label}
                  </span>
                  <span className={`font-mono font-semibold ${kpi.color} ${compact ? "text-[10px]" : "text-sm"}`}>
                    {kpi.val}
                  </span>
                </div>
              ))}
            </div>

            {/* Mini SLA / Pass-Rate Bar Strip */}
            <div className="flex-1 rounded-lg bg-[#101013] border border-white/[0.06] p-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between font-mono">
                <span className={`text-neutral-400 ${monoXs}`}>
                  THROUGHPUT VS. 35MS SLA
                </span>
                <span className={`text-emerald-400 ${monoXs}`}>
                  WITHIN SLA
                </span>
              </div>
              <div className="flex items-end gap-1 h-10 pt-2">
                {[55, 68, 62, 78, 72, 84, 70, 65, 76, 80].map((h, i) => (
                  <div
                    key={h}
                    style={{ height: `${h}%` }}
                    className={`flex-1 rounded-t-sm ${
                      i === 5 ? "bg-amber-400/80" : "bg-emerald-400/75"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
