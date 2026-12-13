import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const ROUTE_CURSOR_LABELS: Record<string, string> = {
  "/": "Designer",
  "/work": "Work Archive",
  "/selected-work": "Selected Works",
  "/late-rides": "LATE Rides",
  "/eduhire": "EduHire",
  "/fire": "Fire Detection",
  "/volvo": "Volvo Connect",
  "/model-pipeline": "AI Inspect Cobot",
  "/advitiix": "Leave & Ops Platform",
  "/car-3d": "3D Car Design",
  "/finora": "Paymi AI",
  "/food": "Food Safety",
  "/audire": "Audire",
  "/about": "About Supriya"
};

export default function CustomCursor() {
  const { pathname } = useLocation();
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);

  useEffect(() => {
    setHoverLabel(null);
  }, [pathname]);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      target.current = {
        x: event.clientX,
        y: event.clientY
      };
      setVisible(true);

      const el = event.target instanceof Element ? event.target.closest("[data-cursor]") : null;
      const nextLabel = el?.getAttribute("data-cursor") ?? null;
      setHoverLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const handleMouseLeave = () => {
      setVisible(false);
      setHoverLabel(null);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    let frame: number;

    const animate = () => {
      current.current.x += (target.current.x - current.current.x) * 0.15;
      current.current.y += (target.current.y - current.current.y) * 0.15;

      setPosition({
        x: current.current.x,
        y: current.current.y
      });

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  const displayLabel = hoverLabel || ROUTE_CURSOR_LABELS[pathname] || "Designer";

  return (
    <div
      className={`pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`
      }}>
      {/* Cursor arrow */}
      <svg
        width="38"
        height="20"
        viewBox="0 0 38 46"
        fill="none"
        className="absolute left-0 top-0">
        <path
          d="M3 2L35 20L19 23L14 42L3 2Z"
          fill="white"
          stroke="black"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>

      {/* Dynamic Context Label */}
      <div
        className="
          absolute
          left-[43px]
          top-[8px]
          whitespace-nowrap
          rounded-[10px]
          bg-white
          px-4
          py-2.5
          text-[12px]
          font-semibold
          leading-none
          tracking-[-0.02em]
          text-neutral-950
          shadow-[0_6px_30px_rgba(0,0,0,0.14)]
          transition-all
          duration-200
          animate-cursor-float
        ">
        {displayLabel}
      </div>
    </div>
  );
}
