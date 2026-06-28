import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/* ── Stadium-like arc structure ── */
function StadiumArcs() {
  const groupRef = useRef<THREE.Group>(null);

  const arcs = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const curve = new THREE.EllipseCurve(
        0, 0,
        3 + i * 0.4, 1.5 + i * 0.2,
        0, Math.PI,
        false, 0
      );
      const points2D = curve.getPoints(60);
      const points3D = points2D.map(
        (p) => new THREE.Vector3(p.x, p.y, -i * 0.5)
      );
      return new THREE.BufferGeometry().setFromPoints(points3D);
    });
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
    }
  });

  const arcObjects = useMemo(() => {
    return arcs.map((geo, i) => {
      const mat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? "#00e676" : "#448aff",
        transparent: true,
        opacity: 0.12 - i * 0.015,
        blending: THREE.AdditiveBlending,
      });
      return new THREE.Line(geo, mat);
    });
  }, [arcs]);

  return (
    <group ref={groupRef} position={[0, -1.5, -2]}>
      {arcObjects.map((obj, i) => (
        <primitive key={i} object={obj} />
      ))}
    </group>
  );
}

/* ── Floating stat orbs ── */
function StatOrb({ position, color, size = 0.12 }: { position: [number, number, number]; color: string; size?: number }) {
  return (
    <Float speed={1.5 + Math.random()} floatIntensity={0.5} rotationIntensity={0}>
      <mesh position={position}>
        <sphereGeometry args={[size, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          transparent
          opacity={0.5}
        />
      </mesh>
    </Float>
  );
}

/* ── Pitch grid lines ── */
function PitchGrid() {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  const lines = useMemo(() => {
    const geos: THREE.BufferGeometry[] = [];
    // Horizontal
    for (let i = -3; i <= 3; i++) {
      const pts = [new THREE.Vector3(-4, i * 0.8, 0), new THREE.Vector3(4, i * 0.8, 0)];
      geos.push(new THREE.BufferGeometry().setFromPoints(pts));
    }
    // Vertical
    for (let i = -4; i <= 4; i++) {
      const pts = [new THREE.Vector3(i, -2.4, 0), new THREE.Vector3(i, 2.4, 0)];
      geos.push(new THREE.BufferGeometry().setFromPoints(pts));
    }
    // Center circle
    const circle = new THREE.EllipseCurve(0, 0, 1.2, 1.2, 0, Math.PI * 2, false, 0);
    const circPts = circle.getPoints(50).map((p) => new THREE.Vector3(p.x, p.y, 0));
    geos.push(new THREE.BufferGeometry().setFromPoints(circPts));
    return geos;
  }, []);

  const lineObjects = useMemo(() => {
    return lines.map((geo) => {
      const mat = new THREE.LineBasicMaterial({
        color: "#00e676",
        transparent: true,
        opacity: 0.06,
        blending: THREE.AdditiveBlending,
      });
      return new THREE.Line(geo, mat);
    });
  }, [lines]);

  return (
    <group ref={ref} position={[0, 0, -3]} rotation={[0.4, 0, 0]}>
      {lineObjects.map((obj, i) => (
        <primitive key={i} object={obj} />
      ))}
    </group>
  );
}

/* ── Exported scene for builder / detail pages ── */
export default function StadiumScene() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        opacity: 0.7,
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.15} />
        <pointLight position={[3, 3, 5]} intensity={0.3} color="#00e676" />

        <StadiumArcs />
        <PitchGrid />

        <StatOrb position={[-3, 2, -1]} color="#00e676" size={0.1} />
        <StatOrb position={[3.5, -1, -0.5]} color="#448aff" size={0.08} />
        <StatOrb position={[-2, -2.5, 0]} color="#ef5350" size={0.06} />
        <StatOrb position={[2, 2.5, -1.5]} color="#ffab40" size={0.09} />
        <StatOrb position={[0, -3, -1]} color="#66bb6a" size={0.07} />
      </Canvas>
    </div>
  );
}
