import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { OrbitControls, Html, Environment } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import type { Player, Position } from "../../types/player";

/* ════════════════════════════════════════════
   Types
   ════════════════════════════════════════════ */
export interface PlayerNode {
  player: Player;
  x: number;
  z: number;
}

/** Special ID used for the ball in position maps */
export const BALL_ID = -1;

export interface FormationPreset {
  label: string;
  positions: Record<Position, [number, number][]>;
}

/* ════════════════════════════════════════════
   Formation presets (x, z on pitch plane)
   ════════════════════════════════════════════ */
export const FORMATION_PRESETS: FormationPreset[] = [
  {
    label: "4-3-3",
    positions: {
      GK:  [[0, 4.2]],
      DEF: [[-2.4, 2.5], [-0.8, 2.2], [0.8, 2.2], [2.4, 2.5]],
      MID: [[-1.6, 0], [0, -0.3], [1.6, 0]],
      FWD: [[-2, -2.5], [0, -3], [2, -2.5]],
    },
  },
  {
    label: "4-4-2",
    positions: {
      GK:  [[0, 4.2]],
      DEF: [[-2.4, 2.5], [-0.8, 2.2], [0.8, 2.2], [2.4, 2.5]],
      MID: [[-2.4, 0], [-0.8, -0.2], [0.8, -0.2], [2.4, 0]],
      FWD: [[-1.2, -2.8], [1.2, -2.8]],
    },
  },
  {
    label: "3-5-2",
    positions: {
      GK:  [[0, 4.2]],
      DEF: [[-1.8, 2.3], [0, 2.5], [1.8, 2.3]],
      MID: [[-2.8, 0.2], [-1.2, -0.4], [0, 0.2], [1.2, -0.4], [2.8, 0.2]],
      FWD: [[-1, -2.8], [1, -2.8]],
    },
  },
  {
    label: "4-2-3-1",
    positions: {
      GK:  [[0, 4.2]],
      DEF: [[-2.4, 2.5], [-0.8, 2.2], [0.8, 2.2], [2.4, 2.5]],
      MID: [[-0.8, 0.6], [0.8, 0.6], [-2, -1.2], [0, -1.4]],
      FWD: [[2, -1.2], [0, -3]],
    },
  },
];

/* ════════════════════════════════════════════
   Colors
   ════════════════════════════════════════════ */
const POS_COLORS: Record<Position, string> = {
  GK: "#ffab40",
  DEF: "#42a5f5",
  MID: "#66bb6a",
  FWD: "#ef5350",
};

/* ════════════════════════════════════════════
   3D Pitch ground
   ════════════════════════════════════════════ */
function Pitch() {
  const pitchLines = useMemo(() => {
    const lines: THREE.Line[] = [];
    const mat = new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.35 });

    const addLine = (pts: THREE.Vector3[]) => {
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      lines.push(new THREE.Line(geo, mat));
    };

    // Outer boundary
    const hw = 4, hh = 5;
    addLine([
      new THREE.Vector3(-hw, 0.01, -hh),
      new THREE.Vector3(hw, 0.01, -hh),
      new THREE.Vector3(hw, 0.01, hh),
      new THREE.Vector3(-hw, 0.01, hh),
      new THREE.Vector3(-hw, 0.01, -hh),
    ]);

    // Halfway line
    addLine([new THREE.Vector3(-hw, 0.01, 0), new THREE.Vector3(hw, 0.01, 0)]);

    // Center circle
    const cc: THREE.Vector3[] = [];
    for (let a = 0; a <= Math.PI * 2; a += 0.1) {
      cc.push(new THREE.Vector3(Math.cos(a) * 1.2, 0.01, Math.sin(a) * 1.2));
    }
    addLine(cc);

    // Penalty areas
    for (const zDir of [-1, 1]) {
      addLine([
        new THREE.Vector3(-2, 0.01, zDir * hh),
        new THREE.Vector3(-2, 0.01, zDir * (hh - 1.8)),
        new THREE.Vector3(2, 0.01, zDir * (hh - 1.8)),
        new THREE.Vector3(2, 0.01, zDir * hh),
      ]);
    }

    return lines;
  }, []);

  return (
    <>
      {/* Grass */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 12]} />
        <meshStandardMaterial color="#1a5c2e" roughness={0.9} />
      </mesh>
      {/* Grass stripes */}
      {[-4, -2, 0, 2, 4].map((z) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, z]}>
          <planeGeometry args={[10, 2]} />
          <meshStandardMaterial color="#1d6632" roughness={0.9} transparent opacity={0.5} />
        </mesh>
      ))}
      {/* Lines */}
      {pitchLines.map((obj, i) => (
        <primitive key={i} object={obj} />
      ))}
    </>
  );
}

/* ════════════════════════════════════════════
   Goal nets (simplified posts)
   ════════════════════════════════════════════ */
function GoalPosts() {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#ffffff", metalness: 0.6, roughness: 0.3 }), []);
  const postGeo = useMemo(() => new THREE.CylinderGeometry(0.04, 0.04, 1.2, 8), []);
  const barGeo = useMemo(() => new THREE.CylinderGeometry(0.04, 0.04, 2.4, 8), []);

  return (
    <>
      {[5, -5].map((z) => (
        <group key={z} position={[0, 0, z]}>
          <mesh geometry={postGeo} material={mat} position={[-1.2, 0.6, 0]} castShadow />
          <mesh geometry={postGeo} material={mat} position={[1.2, 0.6, 0]} castShadow />
          <mesh geometry={barGeo} material={mat} position={[0, 1.2, 0]} rotation={[0, 0, Math.PI / 2]} castShadow />
        </group>
      ))}
    </>
  );
}

/* ════════════════════════════════════════════
   Shared orbit controls ref context
   ════════════════════════════════════════════ */
let _orbitRef: React.RefObject<OrbitControlsImpl | null> = { current: null };

function setOrbitEnabled(enabled: boolean) {
  if (_orbitRef.current) _orbitRef.current.enabled = enabled;
}

/* ════════════════════════════════════════════
   Procedural Humanoid Player Model
   ════════════════════════════════════════════ */
function HumanoidModel({ color, isActive }: { color: string; isActive: boolean }) {
  const threeColor = useMemo(() => new THREE.Color(color), [color]);
  const skinColor = useMemo(() => new THREE.Color("#f5d0a9"), []);
  const shoeColor = useMemo(() => new THREE.Color("#1a1a2e"), []);
  const shortsColor = useMemo(() => new THREE.Color(color).multiplyScalar(0.6), [color]);

  return (
    <group>
      {/* Head */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color={skinColor} roughness={0.6} />
      </mesh>

      {/* Torso / Jersey */}
      <mesh position={[0, 0.48, 0]} castShadow>
        <boxGeometry args={[0.22, 0.3, 0.12]} />
        <meshStandardMaterial
          color={threeColor}
          emissive={threeColor}
          emissiveIntensity={isActive ? 0.4 : 0.05}
          roughness={0.5}
        />
      </mesh>
      {/* Jersey number stripe */}
      <mesh position={[0, 0.5, 0.065]}>
        <planeGeometry args={[0.08, 0.12]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.6} />
      </mesh>

      {/* Shorts */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[0.2, 0.12, 0.11]} />
        <meshStandardMaterial color={shortsColor} roughness={0.6} />
      </mesh>

      {/* Left leg */}
      <mesh position={[-0.055, 0.12, 0]} castShadow>
        <boxGeometry args={[0.06, 0.2, 0.06]} />
        <meshStandardMaterial color={skinColor} roughness={0.6} />
      </mesh>
      {/* Right leg */}
      <mesh position={[0.055, 0.12, 0]} castShadow>
        <boxGeometry args={[0.06, 0.2, 0.06]} />
        <meshStandardMaterial color={skinColor} roughness={0.6} />
      </mesh>

      {/* Left shoe */}
      <mesh position={[-0.055, 0.02, 0.015]} castShadow>
        <boxGeometry args={[0.065, 0.04, 0.09]} />
        <meshStandardMaterial color={shoeColor} roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Right shoe */}
      <mesh position={[0.055, 0.02, 0.015]} castShadow>
        <boxGeometry args={[0.065, 0.04, 0.09]} />
        <meshStandardMaterial color={shoeColor} roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Left arm */}
      <mesh position={[-0.16, 0.48, 0]} castShadow>
        <boxGeometry args={[0.05, 0.24, 0.05]} />
        <meshStandardMaterial color={threeColor} roughness={0.5} />
      </mesh>
      {/* Right arm */}
      <mesh position={[0.16, 0.48, 0]} castShadow>
        <boxGeometry args={[0.05, 0.24, 0.05]} />
        <meshStandardMaterial color={threeColor} roughness={0.5} />
      </mesh>
    </group>
  );
}

/* ════════════════════════════════════════════
   Draggable Player Marker (humanoid)
   ════════════════════════════════════════════ */
function PlayerMarker({
  node,
  isActive,
  onDragStart,
  onDragEnd,
  onSelect,
}: {
  node: PlayerNode;
  isActive: boolean;
  onDragStart: () => void;
  onDragEnd: (x: number, z: number) => void;
  onSelect: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const isDragging = useRef(false);
  const { raycaster, camera, pointer } = useThree();
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []);
  const [hovered, setHovered] = useState(false);

  const color = POS_COLORS[node.player.position];

  useFrame(() => {
    if (!isDragging.current || !groupRef.current) return;
    raycaster.setFromCamera(pointer, camera);
    const intersection = new THREE.Vector3();
    raycaster.ray.intersectPlane(plane, intersection);
    if (intersection) {
      const cx = THREE.MathUtils.clamp(intersection.x, -3.8, 3.8);
      const cz = THREE.MathUtils.clamp(intersection.z, -4.8, 4.8);
      groupRef.current.position.x = cx;
      groupRef.current.position.z = cz;
    }
  });

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    isDragging.current = true;
    setOrbitEnabled(false); // Disable orbit while dragging
    onDragStart();
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (isDragging.current && groupRef.current) {
      isDragging.current = false;
      setOrbitEnabled(true); // Re-enable orbit
      onDragEnd(groupRef.current.position.x, groupRef.current.position.z);
    }
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (!isDragging.current) onSelect();
  };

  useFrame((state) => {
    if (!groupRef.current) return;
    const targetY = hovered || isActive ? 0.08 : 0;
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.1;
    // Gentle idle sway for active player
    if (isActive) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    } else {
      groupRef.current.rotation.y *= 0.9; // Ease back to 0
    }
  });

  return (
    <group
      ref={groupRef}
      name={`player-marker-${node.player.id}`}
      position={[node.x, 0, node.z]}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClick={handleClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <HumanoidModel color={color} isActive={isActive} />

      {/* Ground selection ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[0.22, 0.28, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isActive ? 0.8 : hovered ? 0.4 : 0}
          transparent
          opacity={isActive ? 0.8 : hovered ? 0.5 : 0}
        />
      </mesh>

      {/* Player name billboard */}
      <Html
        position={[0, 0.9, 0]}
        center
        distanceFactor={6}
        style={{ pointerEvents: "none", userSelect: "none" }}
      >
        <div
          style={{
            background: "rgba(10,14,23,0.9)",
            color: "#fff",
            padding: "2px 8px",
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 700,
            whiteSpace: "nowrap",
            border: `1px solid ${color}55`,
            backdropFilter: "blur(4px)",
          }}
        >
          {node.player.name}
          <span style={{ marginLeft: 4, color, fontSize: 9 }}>{node.player.position}</span>
        </div>
      </Html>
    </group>
  );
}

/* ════════════════════════════════════════════
   Draggable Soccer Ball
   ════════════════════════════════════════════ */
function SoccerBall({
  x,
  z,
  isActive,
  onDragStart,
  onDragEnd,
  onSelect,
}: {
  x: number;
  z: number;
  isActive: boolean;
  onDragStart: () => void;
  onDragEnd: (x: number, z: number) => void;
  onSelect: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const isDragging = useRef(false);
  const { raycaster, camera, pointer } = useThree();
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!groupRef.current) return;
    // Drag movement
    if (isDragging.current) {
      raycaster.setFromCamera(pointer, camera);
      const intersection = new THREE.Vector3();
      raycaster.ray.intersectPlane(plane, intersection);
      if (intersection) {
        groupRef.current.position.x = THREE.MathUtils.clamp(intersection.x, -3.8, 3.8);
        groupRef.current.position.z = THREE.MathUtils.clamp(intersection.z, -4.8, 4.8);
      }
    }
    // Bounce/hover
    const targetY = hovered || isActive ? 0.2 : 0.1;
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.1;
    // Spin
    groupRef.current.children[0].rotation.y = state.clock.elapsedTime * (isActive ? 3 : 0.5);
    groupRef.current.children[0].rotation.x = state.clock.elapsedTime * 0.3;
  });

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    isDragging.current = true;
    setOrbitEnabled(false);
    onDragStart();
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (isDragging.current && groupRef.current) {
      isDragging.current = false;
      setOrbitEnabled(true);
      onDragEnd(groupRef.current.position.x, groupRef.current.position.z);
    }
  };

  return (
    <group
      ref={groupRef}
      name={`player-marker-${BALL_ID}`}
      position={[x, 0.1, z]}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClick={(e) => { e.stopPropagation(); onSelect(); }}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Ball */}
      <mesh castShadow>
        <icosahedronGeometry args={[0.1, 2]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive={isActive ? "#00e676" : "#ffffff"}
          emissiveIntensity={isActive ? 0.4 : 0.05}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
      {/* Pentagon patches */}
      <mesh>
        <icosahedronGeometry args={[0.102, 1]} />
        <meshStandardMaterial color="#222222" wireframe transparent opacity={0.3} />
      </mesh>

      {/* Ground shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.09, 0]}>
        <circleGeometry args={[0.12, 16]} />
        <meshStandardMaterial color="#000000" transparent opacity={0.15} />
      </mesh>

      {/* Label */}
      <Html
        position={[0, 0.28, 0]}
        center
        distanceFactor={6}
        style={{ pointerEvents: "none", userSelect: "none" }}
      >
        <div
          style={{
            background: "rgba(10,14,23,0.85)",
            color: "#fff",
            padding: "1px 6px",
            borderRadius: 4,
            fontSize: 9,
            fontWeight: 700,
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          ⚽ Ball
        </div>
      </Html>
    </group>
  );
}

/* ════════════════════════════════════════════
   Directional Movement Arrows
   Shows paths between keyframe positions
   ════════════════════════════════════════════ */
function MovementArrows({
  currentPositions,
  nextPositions,
}: {
  currentPositions: Record<number, { x: number; z: number }>;
  nextPositions: Record<number, { x: number; z: number }> | null;
}) {
  const arrows = useMemo(() => {
    if (!nextPositions) return [];
    const arr: { from: THREE.Vector3; to: THREE.Vector3; color: string; id: number }[] = [];
    for (const idStr of Object.keys(currentPositions)) {
      const id = Number(idStr);
      const from = currentPositions[id];
      const to = nextPositions[id];
      if (!from || !to) continue;
      const dx = to.x - from.x;
      const dz = to.z - from.z;
      if (Math.sqrt(dx * dx + dz * dz) < 0.15) continue; // Skip tiny movements
      arr.push({
        from: new THREE.Vector3(from.x, 0.05, from.z),
        to: new THREE.Vector3(to.x, 0.05, to.z),
        color: id === BALL_ID ? "#ffffff" : "#00e676",
        id,
      });
    }
    return arr;
  }, [currentPositions, nextPositions]);

  return (
    <group>
      {arrows.map((a) => (
        <ArrowLine key={a.id} from={a.from} to={a.to} color={a.color} />
      ))}
    </group>
  );
}

function ArrowLine({ from, to, color }: { from: THREE.Vector3; to: THREE.Vector3; color: string }) {
  const { line, cone } = useMemo(() => {
    const dir = to.clone().sub(from);
    const len = dir.length();
    const arrowLen = Math.min(0.2, len * 0.25);

    // Shaft (line from -> slightly before to)
    const shaftEnd = to.clone().sub(dir.clone().normalize().multiplyScalar(arrowLen));
    const lineGeo = new THREE.BufferGeometry().setFromPoints([from, shaftEnd]);
    const lineMat = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.5,
    });
    const lineObj = new THREE.Line(lineGeo, lineMat);

    // Arrowhead cone
    const coneGeo = new THREE.ConeGeometry(0.06, arrowLen, 8);
    const coneMat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.3,
      transparent: true,
      opacity: 0.7,
    });
    const coneMesh = new THREE.Mesh(coneGeo, coneMat);

    // Position and orient cone at the tip
    const midTip = shaftEnd.clone().add(to).multiplyScalar(0.5);
    coneMesh.position.copy(midTip);
    const axis = new THREE.Vector3(0, 1, 0);
    const dirNorm = dir.normalize();
    coneMesh.quaternion.setFromUnitVectors(axis, dirNorm);

    return { line: lineObj, cone: coneMesh };
  }, [from, to, color]);

  return (
    <>
      <primitive object={line} />
      <primitive object={cone} />
    </>
  );
}

/* ════════════════════════════════════════════
   Capture scene ref from inside Canvas
   ════════════════════════════════════════════ */
function SceneCapture({ onScene }: { onScene: (scene: THREE.Scene) => void }) {
  const { scene } = useThree();
  useMemo(() => onScene(scene), [scene, onScene]);
  return null;
}

/* ════════════════════════════════════════════
   Animation controller — drives player markers
   and ball during playback by lerping positions
   ════════════════════════════════════════════ */
function AnimationController({
  nodes,
  animPositions,
  isPlaying,
}: {
  nodes: PlayerNode[];
  animPositions: Record<number, { x: number; z: number }> | null;
  isPlaying: boolean;
}) {
  const { scene } = useThree();

  useFrame(() => {
    if (!isPlaying || !animPositions) return;
    // Players
    for (const node of nodes) {
      const target = animPositions[node.player.id];
      if (!target) continue;
      const group = scene.getObjectByName(`player-marker-${node.player.id}`);
      if (group) {
        group.position.x += (target.x - group.position.x) * 0.12;
        group.position.z += (target.z - group.position.z) * 0.12;
      }
    }
    // Ball
    const ballTarget = animPositions[BALL_ID];
    if (ballTarget) {
      const ballGroup = scene.getObjectByName(`player-marker-${BALL_ID}`);
      if (ballGroup) {
        ballGroup.position.x += (ballTarget.x - ballGroup.position.x) * 0.12;
        ballGroup.position.z += (ballTarget.z - ballGroup.position.z) * 0.12;
      }
    }
  });

  return null;
}

/* ════════════════════════════════════════════
   Capture canvas ref for video recording
   ════════════════════════════════════════════ */
function CanvasCapture({ onCanvas }: { onCanvas: (gl: THREE.WebGLRenderer) => void }) {
  const { gl } = useThree();
  useMemo(() => onCanvas(gl), [gl, onCanvas]);
  return null;
}

/* ════════════════════════════════════════════
   OrbitControls wrapper — stores ref for drag isolation
   ════════════════════════════════════════════ */
function OrbitControlsWithRef() {
  const ref = useRef<OrbitControlsImpl>(null);
  useMemo(() => { _orbitRef = ref; }, []);
  return (
    <OrbitControls
      ref={ref}
      enablePan={false}
      minPolarAngle={0.3}
      maxPolarAngle={Math.PI / 2.3}
      minDistance={5}
      maxDistance={16}
    />
  );
}

/* ════════════════════════════════════════════
   Scene wrapper (internal — used by the page)
   ════════════════════════════════════════════ */
export function FormationScene({
  nodes,
  activeId,
  onDragStart,
  onDragEnd,
  onSelect,
  onSceneReady,
  animPositions,
  isAnimating,
  onCanvasReady,
  ballX,
  ballZ,
  onBallDragStart,
  onBallDragEnd,
  onBallSelect,
  nextKeyframePositions,
}: {
  nodes: PlayerNode[];
  activeId: number | null;
  onDragStart: (id: number) => void;
  onDragEnd: (id: number, x: number, z: number) => void;
  onSelect: (id: number) => void;
  onSceneReady?: (scene: THREE.Scene) => void;
  animPositions?: Record<number, { x: number; z: number }> | null;
  isAnimating?: boolean;
  onCanvasReady?: (gl: THREE.WebGLRenderer) => void;
  ballX?: number;
  ballZ?: number;
  onBallDragStart?: () => void;
  onBallDragEnd?: (x: number, z: number) => void;
  onBallSelect?: () => void;
  nextKeyframePositions?: Record<number, { x: number; z: number }> | null;
}) {
  // Build current positions map for arrows
  const currentPositions = useMemo(() => {
    const pos: Record<number, { x: number; z: number }> = {};
    for (const n of nodes) pos[n.player.id] = { x: n.x, z: n.z };
    if (ballX !== undefined && ballZ !== undefined) pos[BALL_ID] = { x: ballX, z: ballZ };
    return pos;
  }, [nodes, ballX, ballZ]);

  return (
    <Canvas
      shadows
      camera={{ position: [0, 9, 7], fov: 45 }}
      dpr={[1, 2]}
      style={{ background: "#0a0e17" }}
      gl={{ preserveDrawingBuffer: true }}
    >
      {onSceneReady && <SceneCapture onScene={onSceneReady} />}
      {onCanvasReady && <CanvasCapture onCanvas={onCanvasReady} />}
      <AnimationController
        nodes={nodes}
        animPositions={animPositions ?? null}
        isPlaying={!!isAnimating}
      />
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[5, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-3, 6, -3]} intensity={0.3} color="#448aff" />
      <pointLight position={[3, 6, 3]} intensity={0.3} color="#00e676" />

      <Pitch />
      <GoalPosts />

      {nodes.map((n) => (
        <PlayerMarker
          key={n.player.id}
          node={n}
          isActive={activeId === n.player.id}
          onDragStart={() => onDragStart(n.player.id)}
          onDragEnd={(x, z) => onDragEnd(n.player.id, x, z)}
          onSelect={() => onSelect(n.player.id)}
        />
      ))}

      {/* Soccer Ball */}
      <SoccerBall
        x={ballX ?? 0}
        z={ballZ ?? 0}
        isActive={activeId === BALL_ID}
        onDragStart={onBallDragStart ?? (() => {})}
        onDragEnd={onBallDragEnd ?? (() => {})}
        onSelect={onBallSelect ?? (() => {})}
      />

      {/* Movement Arrows to next keyframe */}
      <MovementArrows
        currentPositions={currentPositions}
        nextPositions={nextKeyframePositions ?? null}
      />

      <OrbitControlsWithRef />
      <Environment preset="night" />
    </Canvas>
  );
}

/* ════════════════════════════════════════════
   Export scene to GLB
   ════════════════════════════════════════════ */
export function exportSceneToGLB(scene: THREE.Scene): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const exporter = new GLTFExporter();
    exporter.parse(
      scene,
      (result) => resolve(result as ArrayBuffer),
      (err) => reject(err),
      { binary: true },
    );
  });
}
