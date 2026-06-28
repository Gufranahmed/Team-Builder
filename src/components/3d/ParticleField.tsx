import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* ── Floating particle cloud with depth-based glow ── */
function FloatingParticles({ count = 200, areaSize = 20 }: { count?: number; areaSize?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * areaSize;
      arr[i * 3 + 1] = (Math.random() - 0.5) * areaSize;
      arr[i * 3 + 2] = (Math.random() - 0.5) * areaSize * 0.5;
    }
    return arr;
  }, [count, areaSize]);

  const speeds = useMemo(() => {
    const arr = new Float32Array(count);
    for (let i = 0; i < count; i++) arr[i] = Math.random() * 0.5 + 0.2;
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const posAttr = ref.current.geometry.attributes.position;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const speed = speeds[i];
      const ix = i * 3;
      posAttr.setY(ix / 3, posAttr.getY(ix / 3) + Math.sin(t * speed + i) * 0.002);
      posAttr.setX(ix / 3, posAttr.getX(ix / 3) + Math.cos(t * speed * 0.5 + i) * 0.001);
    }
    posAttr.needsUpdate = true;
    ref.current.rotation.y = t * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00e676"
        transparent
        opacity={0.35}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ── Glowing energy lines ── */
function EnergyLines({ count = 12 }: { count?: number }) {
  const groupRef = useRef<THREE.Group>(null);

  const lines = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const points: THREE.Vector3[] = [];
      const segments = 40;
      const radius = 4 + Math.random() * 4;
      const offset = Math.random() * Math.PI * 2;
      const tilt = (Math.random() - 0.5) * 1.5;
      for (let j = 0; j <= segments; j++) {
        const t = (j / segments) * Math.PI * 2;
        points.push(
          new THREE.Vector3(
            Math.cos(t + offset) * radius,
            Math.sin(t * 2 + offset) * tilt + (Math.random() - 0.5) * 0.5,
            Math.sin(t + offset) * radius * 0.6
          )
        );
      }
      const geo = new THREE.BufferGeometry().setFromPoints(points);
      return { geo, color: i % 3 === 0 ? "#448aff" : i % 3 === 1 ? "#00e676" : "#ef535055", speed: 0.1 + Math.random() * 0.2, key: i };
    });
  }, [count]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.03;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.02) * 0.1;
    }
  });

  const lineObjects = useMemo(() => {
    return lines.map((l) => {
      const mat = new THREE.LineBasicMaterial({
        color: l.color,
        transparent: true,
        opacity: 0.08,
        blending: THREE.AdditiveBlending,
      });
      return new THREE.Line(l.geo, mat);
    });
  }, [lines]);

  return (
    <group ref={groupRef}>
      {lineObjects.map((obj, i) => (
        <primitive key={i} object={obj} />
      ))}
    </group>
  );
}

/* ── Exported reusable background ── */
export default function ParticleField({ className }: { className?: string }) {
  return (
    <div
      className={className}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      >
        <FloatingParticles count={150} areaSize={18} />
        <EnergyLines count={10} />
      </Canvas>
    </div>
  );
}
