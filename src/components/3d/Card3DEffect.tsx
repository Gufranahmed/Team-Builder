import { useRef, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";

/* ── Interactive 3D Card that tilts on mouse move ── */
function TiltCard({
  onPointerMove,
  onPointerLeave,
  rotX,
  rotY,
}: {
  onPointerMove: (e: ThreeEvent<PointerEvent>) => void;
  onPointerLeave: () => void;
  rotX: number;
  rotY: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetRotX = useRef(0);
  const targetRotY = useRef(0);

  targetRotX.current = rotX;
  targetRotY.current = rotY;

  useFrame(() => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += (targetRotX.current - meshRef.current.rotation.x) * 0.1;
    meshRef.current.rotation.y += (targetRotY.current - meshRef.current.rotation.y) * 0.1;
  });

  return (
    <mesh
      ref={meshRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <planeGeometry args={[3.2, 4, 1, 1]} />
      <meshStandardMaterial
        color="#111827"
        emissive="#00e676"
        emissiveIntensity={0.03}
        transparent
        opacity={0.6}
        side={THREE.DoubleSide}
        roughness={0.4}
        metalness={0.6}
      />
    </mesh>
  );
}

/* ── Glow border ── */
function GlowBorder({ intensity }: { intensity: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (ref.current) {
      (ref.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.1 + intensity * 0.5;
    }
  });

  return (
    <mesh ref={ref} position={[0, 0, -0.01]}>
      <planeGeometry args={[3.35, 4.15]} />
      <meshStandardMaterial
        color="#000000"
        emissive="#00e676"
        emissiveIntensity={0.1}
        transparent
        opacity={0.2}
      />
    </mesh>
  );
}

export default function Card3DEffect({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (!e.point) return;
    setRot({ x: -e.point.y * 0.15, y: e.point.x * 0.15 });
    setHover(true);
  };

  const handlePointerLeave = () => {
    setRot({ x: 0, y: 0 });
    setHover(false);
  };

  return (
    <div
      style={{
        position: "relative",
        ...style,
      }}
    >
      <div style={{ position: "absolute", inset: -20, zIndex: 0, pointerEvents: "auto" }}>
        <Canvas
          camera={{ position: [0, 0, 4], fov: 45 }}
          dpr={[1, 1.5]}
          style={{ background: "transparent" }}
          gl={{ alpha: true }}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[2, 2, 3]} intensity={0.6} color="#00e676" />
          <TiltCard
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            rotX={rot.x}
            rotY={rot.y}
          />
          <GlowBorder intensity={hover ? 1 : 0} />
        </Canvas>
      </div>
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}
