"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-100, 100], [2, -2]), {
    stiffness: 120,
    damping: 18,
    mass: 0.7,
  });
  const rotateY = useSpring(useTransform(mouseX, [-100, 100], [-2, 2]), {
    stiffness: 120,
    damping: 18,
    mass: 0.7,
  });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section
      id="inicio"
      ref={ref}
      className="brand-hero"
      aria-label="SC WebStudio"
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        mouseX.set((event.clientX - bounds.left - bounds.width / 2) / 5);
        mouseY.set((event.clientY - bounds.top - bounds.height / 2) / 5);
      }}
      onPointerLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
    >
      <motion.div
        style={
          reduced
            ? {}
            : { opacity, y, rotateX, rotateY, transformPerspective: 1200 }
        }
        className="hero-statement"
      >
        <p aria-label="Imagine It. Experience It. Digitalize It.">
          {["Imagine It.", "Experience It.", "Digitalize It."].map(
            (line, index) => (
              <motion.span
                key={line}
                aria-hidden="true"
                initial={false}
                animate={
                  reduced
                    ? {}
                    : {
                        opacity: [0.7, 1],
                        y: [24, 0],
                        filter: ["blur(8px)", "blur(0px)"],
                      }
                }
                transition={{
                  duration: 0.9,
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
              </motion.span>
            ),
          )}
        </p>
      </motion.div>
      <a
        href="#estudio"
        className="hero-scroll"
        aria-label="Descubre cómo podemos ayudarte"
      >
        <span>Desliza para descubrir</span>
        <motion.span
          aria-hidden="true"
          animate={reduced ? {} : { y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown size={18} />
        </motion.span>
      </a>
    </section>
  );
}
