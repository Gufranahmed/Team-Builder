import type { Keyframe } from "../features/formation/useAnimationTimeline";
import type { PlayerNode } from "../components/3d/FormationEditor3D";

/* ══════════════════════════════════════════
   Saved Animation — serialisable shape
   ══════════════════════════════════════════ */
export interface SavedAnimation {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  presetIndex: number;
  durationPerFrame: number;
  ballX: number;
  ballZ: number;
  /** Serialised player node data (player + x,z) */
  nodes: PlayerNode[];
  /** All keyframes with position snapshots */
  keyframes: Keyframe[];
}

const STORAGE_KEY = "saved-animations";

/* ── Read ── */
export function loadAllAnimations(): SavedAnimation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedAnimation[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function loadAnimation(id: string): SavedAnimation | null {
  return loadAllAnimations().find((a) => a.id === id) ?? null;
}

/* ── Write ── */
function persist(animations: SavedAnimation[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(animations));
}

export function saveAnimation(anim: Omit<SavedAnimation, "id" | "createdAt" | "updatedAt">): SavedAnimation {
  const now = Date.now();
  const entry: SavedAnimation = {
    ...anim,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  };
  const all = loadAllAnimations();
  all.unshift(entry);
  persist(all);
  return entry;
}

export function updateAnimation(id: string, patch: Partial<Omit<SavedAnimation, "id" | "createdAt">>): SavedAnimation | null {
  const all = loadAllAnimations();
  const idx = all.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  all[idx] = { ...all[idx], ...patch, updatedAt: Date.now() };
  persist(all);
  return all[idx];
}

export function deleteAnimation(id: string): boolean {
  const all = loadAllAnimations();
  const filtered = all.filter((a) => a.id !== id);
  if (filtered.length === all.length) return false;
  persist(filtered);
  return true;
}

export function renameAnimation(id: string, name: string): SavedAnimation | null {
  return updateAnimation(id, { name });
}
