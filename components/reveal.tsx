"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationControls,
  useInView,
  useReducedMotion,
} from "framer-motion";

// Content is visible in server HTML; animation only enhances the first entrance.
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useRef(false);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduced = useReducedMotion();
  const controls = useAnimationControls();
  useEffect(() => {
    if (!inView || seen.current || reduced) return;
    seen.current = true;
    void controls.start({
      opacity: [0.65, 1],
      y: [24, 0],
      filter: ["blur(3px)", "blur(0px)"],
      transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
    });
  }, [inView, reduced, controls, delay]);
  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={controls}
      className={className}
    >
      {children}
    </motion.div>
  );
}
