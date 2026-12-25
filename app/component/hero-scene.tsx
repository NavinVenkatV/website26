"use client";

import { Environment, Float, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type { Group, Mesh } from "three";

/** Liquid-chrome sculpture: a morphing blob inside two slow wireframe orbits. Follows the pointer. */
function Sculpture() {
  const group = useRef<Group>(null);
  const ringA = useRef<Mesh>(null);
  const ringB = useRef<Mesh>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    // Sit right of the name on wide screens, centred on phones.
    const wide = state.viewport.width > 7;
    const targetX = wide ? state.viewport.width * 0.3 : 0;
    const s = wide ? 0.95 : 0.75;
    g.scale.setScalar(g.scale.x + (s - g.scale.x) * 0.08);
    g.position.x += (targetX - g.position.x) * 0.08;
    // Ease toward the pointer.
    g.rotation.y += (state.pointer.x * 0.6 - g.rotation.y) * 0.05;
    g.rotation.x += (-state.pointer.y * 0.4 - g.rotation.x) * 0.05;
    if (ringA.current) ringA.current.rotation.z += delta * 0.12;
    if (ringB.current) ringB.current.rotation.x += delta * 0.08;
  });

  return (
    <group ref={group}>
      <Float speed={1.3} rotationIntensity={0.5} floatIntensity={0.9}>
        <mesh>
          <icosahedronGeometry args={[1.35, 64]} />
          <MeshDistortMaterial color="#d8cfe0" metalness={0.95} roughness={0.12} distort={0.38} speed={1.5} envMapIntensity={1.5} />
        </mesh>
      </Float>
      <mesh ref={ringA} rotation={[1.2, 0.3, 0]}>
        <torusGeometry args={[2.2, 0.006, 8, 160]} />
        <meshBasicMaterial color="#ff2a4f" transparent opacity={0.6} />
      </mesh>
      <mesh ref={ringB} rotation={[0.4, 1.1, 0.2]}>
        <torusGeometry args={[2.6, 0.004, 8, 160]} />
        <meshBasicMaterial color="#ff2bd6" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // Client-only component (loaded with ssr: false), so window is available here.
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    // Stop rendering when the hero is off screen, so scrolling the rest of the page stays smooth.
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={!visible ? "never" : reduced ? "demand" : "always"}
      >
        <Sculpture />
        {/* Studio light panels: the chrome reflects these as white streaks on black. */}
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={5} color="#ff1f3d" position={[0, 4, -3]} scale={[10, 1.5, 1]} />
          <Lightformer form="rect" intensity={2.5} color="#7a2cff" position={[-5, 0, -1]} rotation-y={Math.PI / 2} scale={[8, 1, 1]} />
          <Lightformer form="rect" intensity={3} color="#ff2bd6" position={[5, -1, -1]} rotation-y={-Math.PI / 2} scale={[8, 0.6, 1]} />
          <Lightformer form="ring" intensity={3} position={[0, 0, 5]} scale={2.5} />
          <Lightformer form="rect" intensity={1.2} position={[0, -4, 2]} rotation-x={-Math.PI / 2} scale={[12, 6, 1]} />
          <Lightformer form="rect" intensity={1.5} position={[-3, 3, 4]} scale={[3, 3, 1]} />
          <Lightformer form="circle" intensity={6} color="#ffffff" position={[3, 2, 3]} scale={0.8} />
        </Environment>
      </Canvas>
    </div>
  );
}
