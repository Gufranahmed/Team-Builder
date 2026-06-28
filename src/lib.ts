// ──────────────────────────────────────────
//  @courtside/team-builder — public API
//  Import only what you need in your app:
//
//    import { PlayerCard, FantasyPage, useFantasy } from "@courtside/team-builder";
//    import type { Player, Position } from "@courtside/team-builder";
// ──────────────────────────────────────────

// ── Types ────────────────────────────────
export type {
  Position,
  FormResult,
  MatchRecord,
  CareerEntry,
  SeasonStat,
  Player,
} from "./types/player";

export type {
  CourtsideUser,
  CourtsideTeam,
  CourtsideActivity,
  CourtsideTag,
  CourtsideConnect,
  CourtsideAvatar,
  CourtsideOtherDetails,
  CourtsideAddress,
} from "./types/courtside";

// ── Theme ────────────────────────────────
export { default as theme } from "./theme";

// ── Services ─────────────────────────────
export { getPlayers, getPlayerById } from "./services/mockApi";
export {
  PlayerDataProvider,
  usePlayerData,
} from "./services/PlayerDataContext";
export {
  courtsideUserToPlayer,
  courtsideUsersToPlayers,
} from "./services/courtsideAdapter";
export type { PlayerDataSource } from "./services/PlayerDataContext";
export {
  loadAllAnimations,
  loadAnimation,
  saveAnimation,
  updateAnimation,
  deleteAnimation,
  renameAnimation,
} from "./services/animationStorage";
export type { SavedAnimation } from "./services/animationStorage";

// ── Common components ────────────────────
export { default as AnimatedSection } from "./components/common/AnimatedSection";
export { default as Navbar } from "./components/common/Navbar";
export { default as PlayerCard } from "./components/common/PlayerCard";

// ── 3D components ────────────────────────
export { default as Card3DEffect } from "./components/3d/Card3DEffect";
export { default as HeroBall3D } from "./components/3d/HeroBall3D";
export { default as ParticleField } from "./components/3d/ParticleField";
export { default as StadiumScene } from "./components/3d/StadiumScene";
export {
  LazyHeroBall,
  LazyParticleField,
  LazyStadiumScene,
  LazyCard3D,
} from "./components/3d";
export {
  FormationScene,
  exportSceneToGLB,
  BALL_ID,
  FORMATION_PRESETS,
} from "./components/3d/FormationEditor3D";
export type { PlayerNode, FormationPreset } from "./components/3d/FormationEditor3D";

// ── Fantasy feature ──────────────────────
export { default as FantasyPage } from "./features/fantasy/FantasyPage";
export { default as BudgetBar } from "./features/fantasy/BudgetBar";
export { default as PitchView } from "./features/fantasy/PitchView";
export { default as PlayerList } from "./features/fantasy/PlayerList";
export { default as SelectedTeam } from "./features/fantasy/SelectedTeam";
export { useFantasy } from "./features/fantasy/useFantasy";

// ── Player feature ───────────────────────
export { default as PlayersPage } from "./features/player/PlayersPage";
export { default as PlayerDetailPage } from "./features/player/PlayerDetailPage";
export { default as FormIndicator } from "./features/player/FormIndicator";
export { default as CareerHistory } from "./features/player/CareerHistory";
export { default as MatchHistory } from "./features/player/MatchHistory";
export { default as StatsCharts } from "./features/player/StatsCharts";

// ── Formation feature ────────────────────
export { default as FormationEditorPage } from "./features/formation/FormationEditorPage";
export { default as SavedAnimationsPage } from "./features/formation/SavedAnimationsPage";
export { default as TimelinePanel } from "./features/formation/TimelinePanel";
export { useAnimationTimeline, nodesToSnapshot, applySnapshot } from "./features/formation/useAnimationTimeline";
export type { Keyframe, AnimationState } from "./features/formation/useAnimationTimeline";
export { useVideoExport } from "./features/formation/useVideoExport";

// ── Landing feature ──────────────────────
export { default as LandingPage } from "./features/landing/LandingPage";

// ── Full app (with routing) ──────────────
export { default as TeamBuilderApp } from "./App";
