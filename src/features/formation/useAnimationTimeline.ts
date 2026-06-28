import { useState, useCallback, useRef } from "react";
import type { PlayerNode } from "../../components/3d/FormationEditor3D";
import { BALL_ID } from "../../components/3d/FormationEditor3D";

/* ══════════════════════════════════════════
   Types
   ══════════════════════════════════════════ */
export interface Keyframe {
  id: number;
  label: string;
  /** Map of player ID → { x, z } position at this keyframe */
  positions: Record<number, { x: number; z: number }>;
}

export interface AnimationState {
  keyframes: Keyframe[];
  currentFrameIndex: number;
  isPlaying: boolean;
  playbackProgress: number; // 0–1 across all frames
  fps: number;
  durationPerFrame: number; // seconds per transition
}

/* ══════════════════════════════════════════
   Helpers – lerp between two keyframes
   ══════════════════════════════════════════ */
function lerpPositions(
  a: Record<number, { x: number; z: number }>,
  b: Record<number, { x: number; z: number }>,
  t: number,
): Record<number, { x: number; z: number }> {
  const result: Record<number, { x: number; z: number }> = {};
  for (const idStr of Object.keys(a)) {
    const id = Number(idStr);
    const posA = a[id];
    const posB = b[id] ?? posA;
    result[id] = {
      x: posA.x + (posB.x - posA.x) * t,
      z: posA.z + (posB.z - posA.z) * t,
    };
  }
  // Include players only in B
  for (const idStr of Object.keys(b)) {
    const id = Number(idStr);
    if (!(id in result)) result[id] = b[id];
  }
  return result;
}

/** Convert PlayerNode[] to a position snapshot, optionally including ball */
export function nodesToSnapshot(
  nodes: PlayerNode[],
  ball?: { x: number; z: number },
): Record<number, { x: number; z: number }> {
  const snap: Record<number, { x: number; z: number }> = {};
  for (const n of nodes) snap[n.player.id] = { x: n.x, z: n.z };
  if (ball) snap[BALL_ID] = { x: ball.x, z: ball.z };
  return snap;
}

/** Apply a position snapshot back onto PlayerNode[] */
export function applySnapshot(
  nodes: PlayerNode[],
  positions: Record<number, { x: number; z: number }>,
): PlayerNode[] {
  return nodes.map((n) => {
    const pos = positions[n.player.id];
    return pos ? { ...n, x: pos.x, z: pos.z } : n;
  });
}

/* ══════════════════════════════════════════
   Hook
   ══════════════════════════════════════════ */
export function useAnimationTimeline(initialNodes: PlayerNode[]) {
  const nextId = useRef(1);

  const [keyframes, setKeyframes] = useState<Keyframe[]>(() => [
    {
      id: nextId.current++,
      label: "Frame 1",
      positions: nodesToSnapshot(initialNodes),
    },
  ]);

  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const [durationPerFrame, setDurationPerFrame] = useState(1.5); // seconds

  /** Capture the current node positions as a new keyframe appended after the current index */
  const addKeyframe = useCallback(
    (nodes: PlayerNode[], ball?: { x: number; z: number }) => {
      const newFrame: Keyframe = {
        id: nextId.current++,
        label: `Frame ${nextId.current}`,
        positions: nodesToSnapshot(nodes, ball),
      };
      setKeyframes((prev) => {
        const copy = [...prev];
        copy.splice(currentFrameIndex + 1, 0, newFrame);
        return copy;
      });
      setCurrentFrameIndex((prev) => prev + 1);
    },
    [currentFrameIndex],
  );

  /** Update the positions of the current keyframe from current node positions */
  const updateKeyframe = useCallback(
    (nodes: PlayerNode[], ball?: { x: number; z: number }) => {
      setKeyframes((prev) =>
        prev.map((kf, i) =>
          i === currentFrameIndex
            ? { ...kf, positions: nodesToSnapshot(nodes, ball) }
            : kf,
        ),
      );
    },
    [currentFrameIndex],
  );

  /** Delete the keyframe at a given index (must keep at least 1) */
  const deleteKeyframe = useCallback(
    (index: number) => {
      setKeyframes((prev) => {
        if (prev.length <= 1) return prev;
        const copy = prev.filter((_, i) => i !== index);
        return copy;
      });
      setCurrentFrameIndex((prev) => Math.min(prev, Math.max(0, keyframes.length - 2)));
    },
    [keyframes.length],
  );

  /** Navigate to a keyframe and return the positions to apply */
  const goToFrame = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, keyframes.length - 1));
      setCurrentFrameIndex(clamped);
      return keyframes[clamped]?.positions ?? {};
    },
    [keyframes],
  );

  /** Get interpolated positions for a given normalized progress (0–1 across all frames) */
  const getInterpolatedPositions = useCallback(
    (progress: number): Record<number, { x: number; z: number }> => {
      if (keyframes.length <= 1) return keyframes[0]?.positions ?? {};

      const totalSegments = keyframes.length - 1;
      const segmentFloat = progress * totalSegments;
      const segIndex = Math.min(Math.floor(segmentFloat), totalSegments - 1);
      const t = segmentFloat - segIndex;

      return lerpPositions(
        keyframes[segIndex].positions,
        keyframes[segIndex + 1].positions,
        t,
      );
    },
    [keyframes],
  );

  /** Load a complete set of keyframes (e.g. from a saved animation) */
  const loadKeyframes = useCallback(
    (frames: Keyframe[], newDuration?: number) => {
      setKeyframes(frames);
      setCurrentFrameIndex(0);
      setPlaybackProgress(0);
      setIsPlaying(false);
      if (newDuration !== undefined) setDurationPerFrame(newDuration);
      // Ensure nextId is above all loaded IDs
      const maxId = frames.reduce((m, f) => Math.max(m, f.id), 0);
      nextId.current = maxId + 1;
    },
    [],
  );

  /** Total animation duration in seconds */
  const totalDuration = Math.max(0, (keyframes.length - 1)) * durationPerFrame;

  return {
    keyframes,
    currentFrameIndex,
    isPlaying,
    playbackProgress,
    durationPerFrame,
    totalDuration,
    setKeyframes,
    setCurrentFrameIndex,
    setIsPlaying,
    setPlaybackProgress,
    setDurationPerFrame,
    addKeyframe,
    updateKeyframe,
    deleteKeyframe,
    goToFrame,
    getInterpolatedPositions,
    loadKeyframes,
  };
}
