"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MathUtils } from "three";
import { usePathname } from "next/navigation";

const poses = {
  hero: { x: 1.7, y: 0.05, z: 0, scale: 1.15, spread: 0.1 },
  intro: { x: 1.9, y: -0.2, z: -0.6, scale: 1.3, spread: 0.32 },
  work: { x: 2.45, y: 0.25, z: -1.8, scale: 0.78, spread: 0.12 },
  technology: { x: 1.8, y: 0.1, z: -0.7, scale: 1.1, spread: 0.5 },
  contact: { x: 1.65, y: -0.15, z: -0.5, scale: 0.94, spread: 0 },
  playground: { x: 2.1, y: 0.2, z: -1, scale: 0.9, spread: 0.45 },
};

function Sculpture({ stage }) {
  const root = useRef();
  const inner = useRef();
  const rings = useRef([]);
  const pointer = useRef({ x: 0, y: 0 });
  const velocity = useRef(0);
  const [mobile, setMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 768,
  );
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const points = useMemo(() => {
    const positions = new Float32Array(90 * 3);
    for (let i = 0; i < 90; i++) {
      const a = i * 2.39996;
      const h = 1 - (i / 89) * 2;
      const r = Math.sqrt(1 - h * h) * (2.0 + ((i * 37) % 13) / 25);
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = h * 2.2;
      positions[i * 3 + 2] = Math.sin(a) * r;
    }
    return positions;
  }, []);

  useEffect(() => {
    const move = (e) => {
      pointer.current.x = (e.clientX / innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / innerHeight - 0.5) * 2;
    };
    const scroll = () => {
      velocity.current = Math.min(
        1,
        Math.abs(window.scrollY - (scroll.last || 0)) / 90,
      );
      scroll.last = window.scrollY;
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  useFrame((state, delta) => {
    if (document.hidden || !root.current) return;
    const pose = poses[stage] || poses.hero;
    const d = Math.min(delta, 0.05);
    const scale = mobile ? pose.scale * 0.48 : pose.scale;
    root.current.position.x = MathUtils.damp(
      root.current.position.x,
      mobile ? pose.x * 0.55 : pose.x,
      2.2,
      d,
    );
    root.current.position.y = MathUtils.damp(
      root.current.position.y,
      mobile ? pose.y + 0.65 : pose.y,
      2.2,
      d,
    );
    root.current.position.z = MathUtils.damp(
      root.current.position.z,
      pose.z,
      2.2,
      d,
    );
    root.current.scale.setScalar(
      MathUtils.damp(root.current.scale.x, scale, 2.2, d),
    );
    root.current.rotation.x = MathUtils.damp(
      root.current.rotation.x,
      -pointer.current.y * 0.12,
      1.7,
      d,
    );
    root.current.rotation.y = MathUtils.damp(
      root.current.rotation.y,
      pointer.current.x * 0.2,
      1.7,
      d,
    );
    inner.current.rotation.y += d * (0.11 + velocity.current * 0.2);
    inner.current.rotation.x += d * 0.045;
    velocity.current = MathUtils.damp(velocity.current, 0, 3, d);
    rings.current.forEach((ring, i) => {
      if (ring) ring.rotation.z += d * (i % 2 ? -0.055 : 0.055);
    });
    const spread = MathUtils.damp(
      rings.current[0]?.position.z || 0,
      pose.spread,
      2,
      d,
    );
    rings.current.forEach((ring, i) => {
      if (ring) ring.position.z = spread * (i - 1);
    });
  });

  return (
    <group ref={root}>
      <group ref={inner}>
        <mesh>
          <icosahedronGeometry args={[1.05, mobile ? 1 : 2]} />
          <meshPhysicalMaterial
            color="#bdcce2"
            metalness={0.85}
            roughness={0.19}
            clearcoat={1}
            clearcoatRoughness={0.18}
            flatShading
          />
        </mesh>
        <mesh scale={1.06}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial
            color="#75a9ff"
            wireframe
            transparent
            opacity={0.23}
          />
        </mesh>
        <mesh scale={0.59} rotation={[0.35, 0.4, 0.15]}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial
            color="#8dd5ed"
            wireframe
            transparent
            opacity={0.56}
          />
        </mesh>
      </group>
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          ref={(node) => {
            rings.current[i] = node;
          }}
          rotation={[0.65 + i * 0.5, 0.4 + i * 0.7, i * 0.35]}
        >
          <torusGeometry args={[1.5 + i * 0.21, 0.006 + i * 0.002, 4, 104]} />
          <meshBasicMaterial
            color={i === 1 ? "#87d5eb" : "#7baaff"}
            transparent
            opacity={i === 1 ? 0.46 : 0.31}
          />
        </mesh>
      ))}
      {!mobile && (
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[points, 3]} />
          </bufferGeometry>
          <pointsMaterial
            color="#9bb8e2"
            size={0.018}
            sizeAttenuation
            transparent
            opacity={0.53}
          />
        </points>
      )}
    </group>
  );
}

export default function KineticCore() {
  const pathname = usePathname();
  const [stage, setStage] = useState(
    pathname === "/labs" ? "playground" : "hero",
  );
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setStage(pathname === "/labs" ? "playground" : "hero");
  }, [pathname]);
  useEffect(() => {
    const update = (e) => setStage(e.detail.stage);
    window.addEventListener("core:stage", update);
    return () => window.removeEventListener("core:stage", update);
  }, []);
  return (
    <div
      className={`kinetic-canvas ${ready ? "is-ready" : ""}`}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0, 6], fov: 45 }}
        onCreated={() => setReady(true)}
      >
        <ambientLight intensity={1.15} />
        <directionalLight
          position={[-3, 4, 5]}
          intensity={2.2}
          color="#afcfff"
        />
        <pointLight
          position={[3, -3, 3]}
          intensity={12}
          distance={8}
          color="#367cff"
        />
        <Sculpture stage={stage} />
      </Canvas>
    </div>
  );
}
