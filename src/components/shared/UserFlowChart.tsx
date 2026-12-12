import React from "react";

export type FlowNodeKind = "pill" | "screen" | "diamond" | "io" | "system";

export interface FlowNode {
  id: string;
  kind: FlowNodeKind;
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string[];
  accent?: "blue" | "amber";
}

export interface FlowEdge {
  id: string;
  d: string;
  label?: string;
  labelX?: number;
  labelY?: number;
}

interface UserFlowChartProps {
  viewBox: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
  markerId: string;
  accent?: "blue" | "amber";
}

function FlowText({
  x,
  y,
  lines,
  className
}: {
  x: number;
  y: number;
  lines: string[];
  className: string;
}) {
  const lineHeight = 14;
  const startY = y - ((lines.length - 1) * lineHeight) / 2;

  return (
    <text
      x={x}
      y={startY}
      textAnchor="middle"
      dominantBaseline="central"
      className={`font-sans text-[11px] font-medium select-none ${className}`}>
      {lines.map((line, i) => (
        <tspan key={line} x={x} dy={i === 0 ? 0 : lineHeight}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

export default function UserFlowChart({
  viewBox,
  nodes,
  edges,
  markerId,
  accent = "blue"
}: UserFlowChartProps) {
  const pillFill = accent === "amber" ? "#D97706" : "#3B5BDB";

  return (
    <div className="space-y-4">
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={viewBox}
          className="w-full min-w-[680px] h-auto block"
          role="img"
          aria-label="User flow diagram">
          <defs>
            <marker
              id={markerId}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="fill-[#7c8594] dark:fill-[#8e95a2]" />
            </marker>
          </defs>

          {/* Edges */}
          {edges.map((edge) => (
            <g key={edge.id}>
              <path
                d={edge.d}
                fill="none"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                markerEnd={`url(#${markerId})`}
                className="stroke-[#8a94a6] dark:stroke-[#6c7380]"
              />
              {edge.label && edge.labelX !== undefined && edge.labelY !== undefined && (
                <g>
                  <rect
                    x={edge.labelX - 18}
                    y={edge.labelY - 10}
                    width={36}
                    height={20}
                    rx={4}
                    className="fill-white dark:fill-[#1b1b1e] stroke-black/10 dark:stroke-white/15"
                    strokeWidth="1"
                  />
                  <text
                    x={edge.labelX}
                    y={edge.labelY}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="font-mono text-[10px] fill-[#3f3f46] dark:fill-[#d4d3cf]">
                    {edge.label}
                  </text>
                </g>
              )}
            </g>
          ))}

          {/* Nodes */}
          {nodes.map((node) => {
            const w = node.w ?? 144;
            const h = node.h ?? 56;
            const left = node.x - w / 2;
            const top = node.y - h / 2;

            if (node.kind === "pill") {
              return (
                <g key={node.id}>
                  <rect
                    x={left}
                    y={top}
                    width={w}
                    height={h}
                    rx={h / 2}
                    fill={pillFill}
                  />
                  <FlowText x={node.x} y={node.y} lines={node.label} className="fill-white" />
                </g>
              );
            }

            if (node.kind === "screen") {
              const waveY = top + h;
              const pathD = `M ${left + 8} ${top} H ${left + w - 8} Q ${left + w} ${top} ${left + w} ${top + 8} V ${waveY - 6} Q ${left + w * 0.75} ${waveY - 14} ${node.x} ${waveY - 4} Q ${left + w * 0.25} ${waveY + 6} ${left} ${waveY - 4} V ${top + 8} Q ${left} ${top} ${left + 8} ${top} Z`;
              return (
                <g key={node.id}>
                  <path d={pathD} fill="#ECC93B" />
                  <FlowText x={node.x} y={node.y - 2} lines={node.label} className="fill-[#18181b]" />
                </g>
              );
            }

            if (node.kind === "diamond") {
              const rx = w / 2;
              const ry = h / 2;
              const pts = `${node.x},${node.y - ry} ${node.x + rx},${node.y} ${node.x},${node.y + ry} ${node.x - rx},${node.y}`;
              return (
                <g key={node.id}>
                  <polygon points={pts} fill="#F2852C" />
                  <FlowText x={node.x} y={node.y} lines={node.label} className="fill-white" />
                </g>
              );
            }

            if (node.kind === "io") {
              const skew = 12;
              const pts = `${left + skew},${top} ${left + w},${top} ${left + w - skew},${top + h} ${left},${top + h}`;
              return (
                <g key={node.id}>
                  <polygon
                    points={pts}
                    className="fill-white dark:fill-[#1f2024] stroke-black/15 dark:stroke-white/15"
                    strokeWidth="1.25"
                  />
                  <FlowText
                    x={node.x}
                    y={node.y}
                    lines={node.label}
                    className="fill-[#18181b] dark:fill-[#f0eeea]"
                  />
                </g>
              );
            }

            // system
            return (
              <g key={node.id}>
                <rect
                  x={left}
                  y={top}
                  width={w}
                  height={h}
                  rx={6}
                  className="fill-[#18181b] dark:fill-[#27272a] stroke-black/10 dark:stroke-white/15"
                  strokeWidth="1"
                />
                <FlowText x={node.x} y={node.y} lines={node.label} className="fill-white" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Compact Legend */}
      <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-black/[0.06] dark:border-white/[0.06] font-mono text-[10px] text-[#787876]">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="h-2.5 w-4 rounded-full inline-block"
            style={{ backgroundColor: pillFill }}
          />
          Start / End
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-3.5 rounded-sm bg-[#ECC93B] inline-block" />
          Screen
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rotate-45 bg-[#F2852C] inline-block" />
          Decision
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-3.5 -skew-x-12 border border-black/20 dark:border-white/25 bg-white dark:bg-[#1f2024] inline-block" />
          User Input
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-3.5 rounded-sm bg-[#18181b] dark:bg-[#27272a] border border-white/15 inline-block" />
          System Process
        </span>
      </div>
    </div>
  );
}
