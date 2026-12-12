import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function ViewTransition({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 28,
        scale: 0.93,
        clipPath: "inset(8% 6% 8% 6% round 24px)"
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        clipPath: "inset(0% 0% 0% 0% round 0px)"
      }}
      exit={{
        opacity: 0,
        y: -16,
        scale: 0.88,
        clipPath: "inset(6% 5% 6% 5% round 24px)"
      }}
      transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
      className="will-change-transform">
      {children}
    </motion.div>
  );
}
