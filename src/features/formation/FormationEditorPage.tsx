import { useState, useCallback, useRef, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  Chip,
  IconButton,
  Tooltip,
  Divider,
  Avatar,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SaveIcon from "@mui/icons-material/Save";
import DownloadIcon from "@mui/icons-material/Download";
import ViewInArIcon from "@mui/icons-material/ViewInAr";
import GridOnIcon from "@mui/icons-material/GridOn";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import MovieIcon from "@mui/icons-material/Movie";
import SaveAsIcon from "@mui/icons-material/SaveAs";
import type { Player, Position } from "../../types/player";
import * as THREE from "three";
import {
  FormationScene,
  exportSceneToGLB,
  FORMATION_PRESETS,
  BALL_ID,
} from "../../components/3d/FormationEditor3D";
import type { PlayerNode } from "../../components/3d/FormationEditor3D";
import {
  useAnimationTimeline,
  applySnapshot,
} from "./useAnimationTimeline";
import TimelinePanel from "./TimelinePanel";
import { useVideoExport } from "./useVideoExport";
import {
  loadAnimation,
  saveAnimation,
  updateAnimation,
} from "../../services/animationStorage";

const POS_COLORS: Record<Position, string> = {
  GK: "#ffab40",
  DEF: "#42a5f5",
  MID: "#66bb6a",
  FWD: "#ef5350",
};

const STORAGE_KEY = "formation-editor-save";
const AUTOSAVE_KEY = "formation-editor-autosave";

/* ══════════════════════════════════════════
   Helpers
   ══════════════════════════════════════════ */
function assignFormation(
  players: Player[],
  presetIndex: number,
): PlayerNode[] {
  const preset = FORMATION_PRESETS[presetIndex];
  const grouped: Record<Position, Player[]> = { GK: [], DEF: [], MID: [], FWD: [] };
  for (const p of players) grouped[p.position].push(p);

  const nodes: PlayerNode[] = [];
  for (const pos of ["GK", "DEF", "MID", "FWD"] as Position[]) {
    const slots = preset.positions[pos];
    grouped[pos].forEach((player, i) => {
      const slot = slots[i % slots.length];
      nodes.push({ player, x: slot[0], z: slot[1] });
    });
  }
  return nodes;
}

/* ══════════════════════════════════════════
   Page Component
   ══════════════════════════════════════════ */
export default function FormationEditorPage() {
  const location = useLocation();
  const passedPlayers: Player[] = (location.state as { players?: Player[]; loadAnimationId?: string })?.players ?? [];
  const loadAnimationId: string | undefined = (location.state as { loadAnimationId?: string })?.loadAnimationId;

  // Track currently-loaded saved animation (for "Update" vs "Save As New")
  const [currentAnimId, setCurrentAnimId] = useState<string | null>(null);
  const [currentAnimName, setCurrentAnimName] = useState<string>("");

  const [nodes, setNodes] = useState<PlayerNode[]>(() => {
    // 1. If loading a saved animation
    if (loadAnimationId) {
      const saved = loadAnimation(loadAnimationId);
      if (saved?.nodes?.length) return saved.nodes;
    }
    // 2. Try loading autosave
    try {
      const auto = localStorage.getItem(AUTOSAVE_KEY);
      if (auto && passedPlayers.length === 0) {
        const parsed = JSON.parse(auto) as { nodes: PlayerNode[]; presetIndex: number };
        if (parsed.nodes?.length) return parsed.nodes;
      }
    } catch { /* ignore */ }
    // 3. Try loading formation save
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && passedPlayers.length === 0) {
        const parsed = JSON.parse(saved) as { nodes: PlayerNode[]; presetIndex: number };
        if (parsed.nodes?.length) return parsed.nodes;
      }
    } catch { /* ignore */ }
    return assignFormation(passedPlayers, 0);
  });

  const [presetIndex, setPresetIndex] = useState(() => {
    if (loadAnimationId) {
      const saved = loadAnimation(loadAnimationId);
      if (saved) return saved.presetIndex;
    }
    return 0;
  });
  const [activeId, setActiveId] = useState<number | null>(null);
  const [ballX, setBallX] = useState(() => {
    if (loadAnimationId) {
      const saved = loadAnimation(loadAnimationId);
      if (saved) return saved.ballX;
    }
    return 0;
  });
  const [ballZ, setBallZ] = useState(() => {
    if (loadAnimationId) {
      const saved = loadAnimation(loadAnimationId);
      if (saved) return saved.ballZ;
    }
    return 0;
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [snack, setSnack] = useState<{ msg: string; severity: "success" | "info" | "error" } | null>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const glRef = useRef<THREE.WebGLRenderer | null>(null);

  const handleSceneReady = useCallback((scene: THREE.Scene) => {
    sceneRef.current = scene;
  }, []);

  const handleCanvasReady = useCallback((gl: THREE.WebGLRenderer) => {
    glRef.current = gl;
  }, []);

  // Animation timeline
  const timeline = useAnimationTimeline(nodes);
  const animFrameRef = useRef(0);
  const [animPositions, setAnimPositions] = useState<Record<number, { x: number; z: number }> | null>(null);

  // Video export
  const videoExport = useVideoExport();

  // Save animation dialog
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [saveDialogName, setSaveDialogName] = useState("");

  // Load saved animation keyframes on mount
  useEffect(() => {
    if (loadAnimationId) {
      const saved = loadAnimation(loadAnimationId);
      if (saved) {
        setCurrentAnimId(saved.id);
        setCurrentAnimName(saved.name);
        if (saved.keyframes.length > 0) {
          timeline.loadKeyframes(saved.keyframes, saved.durationPerFrame);
        }
      }
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-persist working state on every significant change
  useEffect(() => {
    if (nodes.length === 0) return;
    try {
      localStorage.setItem(
        AUTOSAVE_KEY,
        JSON.stringify({ nodes, presetIndex, ballX, ballZ, keyframes: timeline.keyframes, durationPerFrame: timeline.durationPerFrame }),
      );
    } catch { /* quota exceeded — ignore */ }
  }, [nodes, presetIndex, ballX, ballZ, timeline.keyframes, timeline.durationPerFrame]);

  // If navigated with players, reset nodes
  useEffect(() => {
    if (passedPlayers.length > 0) {
      setNodes(assignFormation(passedPlayers, presetIndex));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Drag handlers ── */
  const handleDragStart = useCallback((id: number) => {
    setActiveId(id);
  }, []);

  const handleDragEnd = useCallback((id: number, x: number, z: number) => {
    setNodes((prev) =>
      prev.map((n) => (n.player.id === id ? { ...n, x, z } : n)),
    );
    setActiveId(null);
  }, []);

  const handleSelect = useCallback((id: number) => {
    setActiveId((prev) => (prev === id ? null : id));
  }, []);

  /* ── Ball drag handlers ── */
  const handleBallDragStart = useCallback(() => {
    setActiveId(BALL_ID);
  }, []);

  const handleBallDragEnd = useCallback((x: number, z: number) => {
    setBallX(x);
    setBallZ(z);
    setActiveId(null);
  }, []);

  const handleBallSelect = useCallback(() => {
    setActiveId((prev) => (prev === BALL_ID ? null : BALL_ID));
  }, []);

  /* ── Apply formation preset ── */
  const applyPreset = useCallback(
    (index: number) => {
      setPresetIndex(index);
      setNodes((prev) => {
        const players = prev.map((n) => n.player);
        return assignFormation(players, index);
      });
      setSnack({ msg: `Applied ${FORMATION_PRESETS[index].label} formation`, severity: "info" });
    },
    [],
  );

  /* ── Reset positions ── */
  const resetPositions = useCallback(() => {
    setNodes((prev) => {
      const players = prev.map((n) => n.player);
      return assignFormation(players, presetIndex);
    });
    setSnack({ msg: "Positions reset to default", severity: "info" });
  }, [presetIndex]);

  /* ── Save to localStorage ── */
  const handleSave = useCallback(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ nodes, presetIndex }),
      );
      setSnack({ msg: "Formation saved!", severity: "success" });
    } catch {
      setSnack({ msg: "Failed to save", severity: "error" });
    }
  }, [nodes, presetIndex]);

  /* ── Export to GLB ── */
  const handleExport = useCallback(async () => {
    try {
      if (!sceneRef.current) throw new Error("Scene not ready");

      const buffer = await exportSceneToGLB(sceneRef.current);
      const blob = new Blob([buffer], { type: "model/gltf-binary" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `formation-${FORMATION_PRESETS[presetIndex].label}.glb`;
      a.click();
      URL.revokeObjectURL(url);
      setSnack({ msg: "3D model exported as GLB!", severity: "success" });
    } catch (err) {
      console.error(err);
      setSnack({ msg: "Export failed — see console for details", severity: "error" });
    }
  }, [presetIndex]);

  /* ═══ Save / Update animation ═══ */
  const handleSaveAnimationOpen = useCallback(() => {
    setSaveDialogName(currentAnimName || `Animation ${new Date().toLocaleDateString()}`);
    setSaveDialogOpen(true);
  }, [currentAnimName]);

  const handleSaveAnimationConfirm = useCallback(() => {
    const name = saveDialogName.trim();
    if (!name) return;
    const data = {
      name,
      presetIndex,
      durationPerFrame: timeline.durationPerFrame,
      ballX,
      ballZ,
      nodes,
      keyframes: timeline.keyframes,
    };
    const entry = saveAnimation(data);
    setCurrentAnimId(entry.id);
    setCurrentAnimName(entry.name);
    setSaveDialogOpen(false);
    setSnack({ msg: `Animation "${name}" saved!`, severity: "success" });
  }, [saveDialogName, presetIndex, timeline.durationPerFrame, ballX, ballZ, nodes, timeline.keyframes]);

  const handleUpdateAnimation = useCallback(() => {
    if (!currentAnimId) {
      handleSaveAnimationOpen();
      return;
    }
    updateAnimation(currentAnimId, {
      name: currentAnimName,
      presetIndex,
      durationPerFrame: timeline.durationPerFrame,
      ballX,
      ballZ,
      nodes,
      keyframes: timeline.keyframes,
    });
    setSnack({ msg: `"${currentAnimName}" updated!`, severity: "success" });
  }, [currentAnimId, currentAnimName, presetIndex, timeline.durationPerFrame, ballX, ballZ, nodes, timeline.keyframes, handleSaveAnimationOpen]);

  /* ═══ Animation playback loop ═══ */
  const playbackStartRef = useRef(0);

  useEffect(() => {
    if (!timeline.isPlaying) {
      cancelAnimationFrame(animFrameRef.current);
      return;
    }

    const totalDur = timeline.totalDuration * 1000; // ms
    if (totalDur === 0) {
      timeline.setIsPlaying(false);
      return;
    }

    playbackStartRef.current = performance.now() - timeline.playbackProgress * totalDur;

    const tick = () => {
      const elapsed = performance.now() - playbackStartRef.current;
      let progress = elapsed / totalDur;

      if (progress >= 1) {
        progress = 1;
        timeline.setPlaybackProgress(1);
        setAnimPositions(timeline.getInterpolatedPositions(1));
        timeline.setIsPlaying(false);
        // Stop recording if active
        if (videoExport.isRecording) {
          videoExport.stopRecording(`formation-animation-${Date.now()}.webm`);
        }
        return;
      }

      timeline.setPlaybackProgress(progress);
      setAnimPositions(timeline.getInterpolatedPositions(progress));
      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [timeline.isPlaying]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ─── Timeline action handlers ─── */
  const handlePlay = useCallback(() => {
    timeline.setPlaybackProgress(0);
    timeline.setIsPlaying(true);
  }, [timeline]);

  const handlePause = useCallback(() => {
    timeline.setIsPlaying(false);
    setAnimPositions(null);
  }, [timeline]);

  const handleScrub = useCallback(
    (progress: number) => {
      timeline.setPlaybackProgress(progress);
      setAnimPositions(timeline.getInterpolatedPositions(progress));
    },
    [timeline],
  );

  const handleGoToFrame = useCallback(
    (index: number) => {
      const positions = timeline.goToFrame(index);
      setNodes((prev) => applySnapshot(prev, positions));
      // Apply ball position from keyframe
      const ballPos = positions[BALL_ID];
      if (ballPos) {
        setBallX(ballPos.x);
        setBallZ(ballPos.z);
      }
      setAnimPositions(null);
    },
    [timeline],
  );

  const handleAddKeyframe = useCallback(() => {
    timeline.addKeyframe(nodes, { x: ballX, z: ballZ });
    setSnack({ msg: `Keyframe ${timeline.keyframes.length + 1} captured!`, severity: "success" });
  }, [timeline, nodes, ballX, ballZ]);

  const handleUpdateKeyframe = useCallback(() => {
    timeline.updateKeyframe(nodes, { x: ballX, z: ballZ });
    setSnack({ msg: `${timeline.keyframes[timeline.currentFrameIndex].label} updated`, severity: "info" });
  }, [timeline, nodes, ballX, ballZ]);

  const handleDeleteKeyframe = useCallback(
    (index: number) => {
      timeline.deleteKeyframe(index);
      setSnack({ msg: "Keyframe deleted", severity: "info" });
    },
    [timeline],
  );

  const handleExportVideo = useCallback(() => {
    if (timeline.keyframes.length < 2) return;
    const canvas = glRef.current?.domElement;
    if (!canvas) {
      setSnack({ msg: "Canvas not ready", severity: "error" });
      return;
    }
    // Start recording then start playback
    videoExport.startRecording(canvas);
    timeline.setPlaybackProgress(0);
    timeline.setIsPlaying(true);
    setSnack({ msg: "Recording started — animation will play and export", severity: "info" });
  }, [timeline, videoExport]);

  /* ── Active player info ── */
  const activeNode = nodes.find((n) => n.player.id === activeId);

  /* ── Next keyframe positions for arrows ── */
  const nextKeyframePositions = (() => {
    if (timeline.isPlaying) return null;
    const nextIdx = timeline.currentFrameIndex + 1;
    if (nextIdx >= timeline.keyframes.length) return null;
    return timeline.keyframes[nextIdx].positions;
  })();

  return (
    <Box sx={{ height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden", background: "#0a0e17" }}>
      {/* ── Top bar ── */}
      <Box
        sx={{
          px: 2,
          py: 1,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(10,14,23,0.95)",
          backdropFilter: "blur(12px)",
          zIndex: 10,
        }}
      >
        <Tooltip title="Back to Builder">
          <IconButton component={Link} to="/builder" sx={{ color: "text.secondary" }}>
            <ArrowBackIcon />
          </IconButton>
        </Tooltip>

        <ViewInArIcon sx={{ color: "primary.main", fontSize: 28 }} />
        <Typography variant="h6" sx={{ fontWeight: 800, fontSize: "1.1rem", flexGrow: 1 }}>
          3D Formation Editor
          {currentAnimName && (
            <Typography
              component="span"
              sx={{ ml: 1.5, fontSize: "0.8rem", fontWeight: 500, color: "text.secondary" }}
            >
              — {currentAnimName}
            </Typography>
          )}
        </Typography>

        <Stack direction="row" spacing={1}>
          {FORMATION_PRESETS.map((p, i) => (
            <Chip
              key={p.label}
              label={p.label}
              size="small"
              onClick={() => applyPreset(i)}
              sx={{
                fontWeight: 700,
                fontSize: "0.75rem",
                background: i === presetIndex ? "rgba(0,230,118,0.15)" : "rgba(255,255,255,0.05)",
                color: i === presetIndex ? "#00e676" : "text.secondary",
                border: `1px solid ${i === presetIndex ? "rgba(0,230,118,0.3)" : "rgba(255,255,255,0.08)"}`,
                cursor: "pointer",
                "&:hover": { background: "rgba(0,230,118,0.1)" },
              }}
            />
          ))}
        </Stack>

        <Divider orientation="vertical" flexItem sx={{ mx: 1, borderColor: "rgba(255,255,255,0.08)" }} />

        <Tooltip title="Reset positions">
          <IconButton onClick={resetPositions} sx={{ color: "text.secondary" }}>
            <RestartAltIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Save formation">
          <IconButton onClick={handleSave} sx={{ color: "#00e676" }}>
            <SaveIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Export as 3D model (.glb)">
          <IconButton onClick={handleExport} sx={{ color: "#448aff" }}>
            <DownloadIcon />
          </IconButton>
        </Tooltip>

        <Divider orientation="vertical" flexItem sx={{ mx: 0.5, borderColor: "rgba(255,255,255,0.08)" }} />

        {/* Animation save buttons */}
        {currentAnimId ? (
          <>
            <Tooltip title={`Update "${currentAnimName}"`}>
              <IconButton onClick={handleUpdateAnimation} sx={{ color: "#00e676" }}>
                <MovieIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Save as new animation">
              <IconButton onClick={handleSaveAnimationOpen} sx={{ color: "#448aff" }}>
                <SaveAsIcon />
              </IconButton>
            </Tooltip>
          </>
        ) : (
          <Tooltip title="Save animation">
            <IconButton onClick={handleSaveAnimationOpen} sx={{ color: "#b388ff" }}>
              <MovieIcon />
            </IconButton>
          </Tooltip>
        )}
        <Tooltip title="Saved animations">
          <IconButton component={Link} to="/animations" sx={{ color: "text.secondary" }}>
            <MovieIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>

        <Tooltip title={sidebarOpen ? "Hide panel" : "Show panel"}>
          <IconButton onClick={() => setSidebarOpen((o) => !o)} sx={{ color: "text.secondary" }}>
            <GridOnIcon />
          </IconButton>
        </Tooltip>
      </Box>

      {/* ── Main area ── */}
      <Box sx={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* 3D Canvas */}
        <Box ref={canvasContainerRef} sx={{ flex: 1, position: "relative" }}>
          {nodes.length > 0 ? (
            <FormationScene
              nodes={nodes}
              activeId={activeId}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onSelect={handleSelect}
              onSceneReady={handleSceneReady}
              onCanvasReady={handleCanvasReady}
              animPositions={animPositions}
              isAnimating={timeline.isPlaying || animPositions !== null}
              ballX={ballX}
              ballZ={ballZ}
              onBallDragStart={handleBallDragStart}
              onBallDragEnd={handleBallDragEnd}
              onBallSelect={handleBallSelect}
              nextKeyframePositions={nextKeyframePositions}
            />
          ) : (
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", flexDirection: "column", gap: 2 }}>
              <ViewInArIcon sx={{ fontSize: 64, color: "rgba(255,255,255,0.1)" }} />
              <Typography sx={{ color: "text.secondary" }}>
                No players in your squad. Build a team first.
              </Typography>
              <Button variant="contained" component={Link} to="/builder">
                Go to Builder
              </Button>
            </Box>
          )}

          {/* Floating instructions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            style={{ position: "absolute", bottom: 16, left: 16, zIndex: 5 }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                px: 2,
                py: 1,
                borderRadius: 2,
                background: "rgba(10,14,23,0.85)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(8px)",
              }}
            >
              <InfoOutlinedIcon sx={{ fontSize: 16, color: "text.secondary" }} />
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                Drag to reposition &middot; Click to select &middot; Use timeline below to add keyframes &amp; animate
              </Typography>
            </Box>
          </motion.div>
        </Box>

        {/* ── Side panel ── */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 280, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{ overflow: "hidden", borderLeft: "1px solid rgba(255,255,255,0.06)", flexShrink: 0 }}
            >
              <Box
                sx={{
                  width: 280,
                  height: "100%",
                  overflowY: "auto",
                  background: "rgba(15,20,30,0.95)",
                  p: 2,
                }}
              >
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                    Squad ({nodes.length})
                  </Typography>
                  <IconButton size="small" onClick={() => setSidebarOpen(false)}>
                    <ChevronLeftIcon sx={{ fontSize: 18, color: "text.secondary" }} />
                  </IconButton>
                </Stack>

                {/* Active player detail */}
                <AnimatePresence>
                  {activeNode && (
                    <motion.div
                      key="active"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <Box
                        sx={{
                          mb: 2,
                          p: 2,
                          borderRadius: 2,
                          background: `linear-gradient(135deg, ${POS_COLORS[activeNode.player.position]}15, transparent)`,
                          border: `1px solid ${POS_COLORS[activeNode.player.position]}33`,
                        }}
                      >
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <Avatar
                            src={activeNode.player.image}
                            sx={{ width: 40, height: 40, border: `2px solid ${POS_COLORS[activeNode.player.position]}` }}
                          />
                          <Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: "0.85rem" }}>
                              {activeNode.player.name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: "text.secondary" }}>
                              {activeNode.player.team} &middot; {activeNode.player.position}
                            </Typography>
                          </Box>
                        </Stack>
                        <Stack direction="row" spacing={2} sx={{ mt: 1.5 }}>
                          <MiniStat label="Goals" value={activeNode.player.goals} color="#00e676" />
                          <MiniStat label="Assists" value={activeNode.player.assists} color="#448aff" />
                          <MiniStat label="Rating" value={activeNode.player.rating} color="#ffab40" />
                        </Stack>
                        <Typography variant="caption" sx={{ color: "text.secondary", mt: 1, display: "block" }}>
                          Position: x={activeNode.x.toFixed(1)}, z={activeNode.z.toFixed(1)}
                        </Typography>
                      </Box>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Divider sx={{ mb: 1.5, borderColor: "rgba(255,255,255,0.06)" }} />

                {/* Player list */}
                <Stack spacing={0.5}>
                  {(["GK", "DEF", "MID", "FWD"] as Position[]).map((pos) => {
                    const posNodes = nodes.filter((n) => n.player.position === pos);
                    if (posNodes.length === 0) return null;
                    return (
                      <Box key={pos}>
                        <Typography
                          variant="caption"
                          sx={{ fontWeight: 700, color: POS_COLORS[pos], fontSize: "0.68rem", ml: 0.5, mb: 0.5, display: "block" }}
                        >
                          {pos}
                        </Typography>
                        {posNodes.map((n) => (
                          <Box
                            key={n.player.id}
                            onClick={() => handleSelect(n.player.id)}
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              px: 1.5,
                              py: 0.8,
                              borderRadius: 1.5,
                              cursor: "pointer",
                              background: activeId === n.player.id ? `${POS_COLORS[pos]}12` : "transparent",
                              border: `1px solid ${activeId === n.player.id ? `${POS_COLORS[pos]}33` : "transparent"}`,
                              transition: "all 0.15s",
                              "&:hover": { background: "rgba(255,255,255,0.03)" },
                            }}
                          >
                            <Box
                              sx={{
                                width: 8,
                                height: 8,
                                borderRadius: "50%",
                                background: POS_COLORS[pos],
                                boxShadow: activeId === n.player.id ? `0 0 8px ${POS_COLORS[pos]}` : "none",
                              }}
                            />
                            <Typography variant="body2" sx={{ fontSize: "0.8rem", fontWeight: activeId === n.player.id ? 700 : 500, flex: 1 }}>
                              {n.player.name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.68rem" }}>
                              £{n.player.price}M
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    );
                  })}
                </Stack>

                <Divider sx={{ my: 2, borderColor: "rgba(255,255,255,0.06)" }} />

                {/* Actions */}
                <Stack spacing={1}>
                  <Button
                    variant="contained"
                    startIcon={<SaveIcon />}
                    fullWidth
                    onClick={handleSave}
                    sx={{ fontSize: "0.82rem" }}
                  >
                    Save Formation
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<DownloadIcon />}
                    fullWidth
                    onClick={handleExport}
                    sx={{
                      fontSize: "0.82rem",
                      borderColor: "rgba(68,138,255,0.3)",
                      color: "#448aff",
                      "&:hover": { borderColor: "#448aff", background: "rgba(68,138,255,0.05)" },
                    }}
                  >
                    Export 3D Model (.glb)
                  </Button>
                </Stack>
              </Box>
            </motion.div>
          )}
        </AnimatePresence>
      </Box>

      {/* ── Animation Timeline ── */}
      {nodes.length > 0 && (
        <TimelinePanel
          keyframes={timeline.keyframes}
          currentFrameIndex={timeline.currentFrameIndex}
          isPlaying={timeline.isPlaying}
          playbackProgress={timeline.playbackProgress}
          durationPerFrame={timeline.durationPerFrame}
          totalDuration={timeline.totalDuration}
          onGoToFrame={handleGoToFrame}
          onAddKeyframe={handleAddKeyframe}
          onUpdateKeyframe={handleUpdateKeyframe}
          onDeleteKeyframe={handleDeleteKeyframe}
          onPlay={handlePlay}
          onPause={handlePause}
          onScrub={handleScrub}
          onDurationChange={timeline.setDurationPerFrame}
          onExportVideo={handleExportVideo}
          isRecording={videoExport.isRecording}
        />
      )}

      {/* ── Save Animation Dialog ── */}
      <Dialog
        open={saveDialogOpen}
        onClose={() => setSaveDialogOpen(false)}
        PaperProps={{
          sx: {
            background: "#111827",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 3,
            minWidth: 400,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, color: "#fff" }}>
          Save Animation
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
            {timeline.keyframes.length} keyframe{timeline.keyframes.length !== 1 ? "s" : ""} &middot;{" "}
            {nodes.length} players &middot; {timeline.durationPerFrame}s per frame
          </Typography>
          <TextField
            autoFocus
            fullWidth
            label="Animation Name"
            value={saveDialogName}
            onChange={(e) => setSaveDialogName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSaveAnimationConfirm()}
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                "& fieldset": { borderColor: "rgba(255,255,255,0.15)" },
              },
              "& .MuiInputLabel-root": { color: "text.secondary" },
            }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setSaveDialogOpen(false)} sx={{ color: "text.secondary" }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSaveAnimationConfirm}
            disabled={!saveDialogName.trim()}
            sx={{ background: "linear-gradient(135deg, #00e676, #448aff)" }}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar notifications */}
      <Snackbar
        open={!!snack}
        autoHideDuration={3000}
        onClose={() => setSnack(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snack?.severity ?? "info"}
          onClose={() => setSnack(null)}
          sx={{ background: "rgba(17,24,39,0.95)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          {snack?.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
}

function MiniStat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <Box sx={{ textAlign: "center" }}>
      <Typography variant="body2" sx={{ fontWeight: 800, color, fontSize: "0.9rem" }}>
        {value}
      </Typography>
      <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.6rem" }}>
        {label}
      </Typography>
    </Box>
  );
}
