"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { useIntroDone } from "./intro-loader";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Apple-style hero: the whole hero is one card.
 * - Rises into place (from slightly below, tilted back) when the intro lifts.
 * - Pins while you scroll, shrinking into a rounded card that tips away in 3D.
 * - Leans gently toward the pointer as one piece.
 */
export function HeroStage({ children }: { children: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const introDone = useIntroDone();

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  const scale = useTransform(p, [0, 0.7], [1, 0.84]);
  const tiltBack = useTransform(p, [0, 0.7], [0, 12]);
  const radius = useTransform(p, [0, 0.25], [0, 40]);
  const lift = useTransform(p, [0, 0.7], [0, -40]);
  const dim = useTransform(p, [0.45, 0.9], [1, 0.35]);

  // Pointer lean (whole card, a few degrees).
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const leanY = useSpring(useTransform(mx, [-0.5, 0.5], [-3.5, 3.5]), { stiffness: 90, damping: 20 });
  const leanX = useSpring(useTransform(my, [-0.5, 0.5], [2.5, -2.5]), { stiffness: 90, damping: 20 });
  const rotateX = useTransform(() => tiltBack.get() + leanX.get());

  return (
    <section ref={section} className="relative h-[150svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ perspective: 1600 }}>
        <motion.div
          className="h-full w-full"
          style={
            reduce
              ? undefined
              : { scale, rotateX, rotateY: leanY, y: lift, opacity: dim, transformOrigin: "50% 30%" }
          }
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const b = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - b.left) / b.width - 0.5);
            my.set((e.clientY - b.top) / b.height - 0.5);
          }}
          onPointerLeave={() => {
            mx.set(0);
            my.set(0);
          }}
        >
          <motion.div
            className="relative h-full w-full overflow-hidden border border-line-2 bg-ink shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9)]"
            style={{ borderRadius: reduce ? 0 : radius }}
            initial={reduce ? false : { opacity: 0, y: 90, scale: 0.92, rotateX: 14 }}
            animate={introDone || reduce ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : undefined}
            transition={{ duration: 1.4, ease }}
          >
            {children}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
