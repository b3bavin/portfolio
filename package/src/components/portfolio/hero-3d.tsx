import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useHasMounted } from "@/hooks/use-has-mounted";

const COUNT = 600;

function Particles() {
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const vel = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
      vel[i * 3] = (Math.random() - 0.5) * 0.002;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.002;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.001;
    }
    return { positions: pos, velocities: vel };
  }, []);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const geo = mesh.geometry as THREE.BufferGeometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    const t = clock.getElapsedTime();
    for (let i = 0; i < COUNT; i++) {
      const ix = i * 3;
      arr[ix] += velocities[ix] + Math.sin(t * 0.3 + i) * 0.0003;
      arr[ix + 1] += velocities[ix + 1] + Math.cos(t * 0.2 + i) * 0.0003;
      arr[ix + 2] += velocities[ix + 2];

      // mouse influence (soft pull)
      const mx = mouseRef.current.x * 6;
      const my = mouseRef.current.y * 6;
      const dx = arr[ix] - mx;
      const dy = arr[ix + 1] - my;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 3 && dist > 0.01) {
        const force = (1 - dist / 3) * 0.0005;
        arr[ix] -= (dx / dist) * force;
        arr[ix + 1] -= (dy / dist) * force;
      }

      // wrap
      if (arr[ix] > 6) arr[ix] = -6;
      if (arr[ix] < -6) arr[ix] = 6;
      if (arr[ix + 1] > 6) arr[ix + 1] = -6;
      if (arr[ix + 1] < -6) arr[ix + 1] = 6;
    }
    posAttr.needsUpdate = true;
  });

  // mouse tracker
  useFrame(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#ff4444"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")));
  } catch {
    return false;
  }
}

export function Hero3D() {
  const mounted = useHasMounted();

  if (!mounted || (typeof window !== "undefined" && !hasWebGL())) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Particles />
      </Canvas>
    </div>
  );
}
