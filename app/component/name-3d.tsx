"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

function Letters({
  text,
  className,
  depth,
}: {
  text: string;
  className?: string;
  depth: number;
}) {
  return (
    <span
      className={`block ${className ?? ""}`}
      style={{ transform: `translateZ(${depth}px)`, transformStyle: "preserve-3d" }}
    >
      {text.split("").map((ch, i) => (
        <span
          key={`${ch}-${i}`}
          className="inline-block"
          style={{ transform: `translateZ(${(i % 5) * 6}px)` }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

/** `still`: no hover tilt or float of its own (used when a parent animates the whole hero). */
export function Name3D({ first, last, still = false }: { first: string; last: string; still?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [14, -14]), { stiffness: 140, damping: 18 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-18, 18]), { stiffness: 140, damping: 18 });
  const shadowX = useTransform(px, [-0.5, 0.5], [18, -18]);
  const shadowY = useTransform(py, [-0.5, 0.5], [22, 6]);
  const shadow = useMotionTemplate`${shadowX}px ${shadowY}px 0 rgb(255 255 255 / 0.14)`;

  const onMove = (e: React.MouseEvent) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    px.set((e.clientX - box.left) / box.width - 0.5);
    py.set((e.clientY - box.top) / box.height - 0.5);
  };

  const reset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <h1
      ref={ref}
      onMouseMove={still ? undefined : onMove}
      onMouseLeave={still ? undefined : reset}
      className="relative z-10 w-fit cursor-default font-serif whitespace-nowrap text-[22vw] uppercase leading-[0.84] tracking-[0.01em] text-paper sm:text-[17vw] lg:text-[13rem]"
      style={{ perspective: 900 }}
    >
      <motion.span
        className="relative block"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={reduce || still ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.span
          aria-hidden
          className="text-outline pointer-events-none absolute inset-0 opacity-15"
          style={{ transform: "translateZ(-36px)", textShadow: shadow }}
        >
          <span className="block">{first}</span>
          <span className="block">
            {last}
            <span>.</span>
          </span>
        </motion.span>
        <Letters text={first} depth={36} className="rgb-split" />
        <span className="neon block" style={{ transform: "translateZ(12px)", transformStyle: "preserve-3d" }}>
          {last.split("").map((ch, i) => (
            <span key={`${ch}-${i}`} className="inline-block" style={{ transform: `translateZ(${(i % 5) * 6}px)` }}>
              {ch}
            </span>
          ))}
          <span className="inline-block text-ember">.</span>
        </span>
      </motion.span>
    </h1>
  );
}
