import { useState, useCallback, useEffect, useRef } from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  Card,
  CardContent,
  CardActions,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Chip,
  Snackbar,
  Alert,
  Container,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditIcon from "@mui/icons-material/Edit";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import MovieIcon from "@mui/icons-material/Movie";
import AddIcon from "@mui/icons-material/Add";
import SportsIcon from "@mui/icons-material/Sports";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LayersIcon from "@mui/icons-material/Layers";
import type { SavedAnimation } from "../../services/animationStorage";
import {
  loadAllAnimations,
  deleteAnimation,
  renameAnimation,
} from "../../services/animationStorage";

/* ══════════════════════════════════════════
   Helpers
   ══════════════════════════════════════════ */
function formatDate(ts: number) {
  return new Date(ts).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDuration(keyframeCount: number, durationPerFrame: number) {
  const total = Math.max(0, keyframeCount - 1) * durationPerFrame;
  return `${total.toFixed(1)}s`;
}

/* ══════════════════════════════════════════
   Saved Animations Page
   ══════════════════════════════════════════ */
export default function SavedAnimationsPage() {
  const navigate = useNavigate();
  const [animations, setAnimations] = useState<SavedAnimation[]>([]);
  const [snack, setSnack] = useState<{ msg: string; severity: "success" | "info" | "error" } | null>(null);

  // Rename dialog
  const [renameOpen, setRenameOpen] = useState(false);
  const [renameTarget, setRenameTarget] = useState<SavedAnimation | null>(null);
  const [renameValue, setRenameValue] = useState("");

  // Delete confirmation dialog
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<SavedAnimation | null>(null);

  // Preview dialog
  const [previewTarget, setPreviewTarget] = useState<SavedAnimation | null>(null);

  const refresh = useCallback(() => {
    setAnimations(loadAllAnimations());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  /* ── Delete ── */
  const confirmDelete = useCallback((anim: SavedAnimation) => {
    setDeleteTarget(anim);
    setDeleteOpen(true);
  }, []);

  const handleDelete = useCallback(() => {
    if (!deleteTarget) return;
    deleteAnimation(deleteTarget.id);
    setDeleteOpen(false);
    setDeleteTarget(null);
    refresh();
    setSnack({ msg: "Animation deleted", severity: "info" });
  }, [deleteTarget, refresh]);

  /* ── Rename ── */
  const openRename = useCallback((anim: SavedAnimation) => {
    setRenameTarget(anim);
    setRenameValue(anim.name);
    setRenameOpen(true);
  }, []);

  const handleRename = useCallback(() => {
    if (!renameTarget || !renameValue.trim()) return;
    renameAnimation(renameTarget.id, renameValue.trim());
    setRenameOpen(false);
    setRenameTarget(null);
    refresh();
    setSnack({ msg: "Animation renamed", severity: "success" });
  }, [renameTarget, renameValue, refresh]);

  /* ── Load into editor ── */
  const handleLoad = useCallback(
    (anim: SavedAnimation) => {
      navigate("/formation-editor", { state: { loadAnimationId: anim.id } });
    },
    [navigate],
  );

  return (
    <Box sx={{ minHeight: "100vh", background: "#0a0e17", pt: 4, pb: 8 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 4 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <MovieIcon sx={{ color: "#00e676", fontSize: 36 }} />
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: "#fff" }}>
                Saved Animations
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {animations.length} animation{animations.length !== 1 ? "s" : ""} saved
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            component={Link}
            to="/formation-editor"
            sx={{
              background: "linear-gradient(135deg, #00e676, #448aff)",
              fontWeight: 700,
            }}
          >
            New Animation
          </Button>
        </Stack>

        {/* Empty state */}
        {animations.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Box
              sx={{
                textAlign: "center",
                py: 10,
                px: 4,
                borderRadius: 4,
                border: "1px dashed rgba(255,255,255,0.1)",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              <MovieIcon sx={{ fontSize: 80, color: "rgba(255,255,255,0.08)", mb: 2 }} />
              <Typography variant="h5" sx={{ color: "text.secondary", fontWeight: 700, mb: 1 }}>
                No saved animations yet
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", mb: 3, maxWidth: 400, mx: "auto" }}>
                Create your first animation in the 3D Formation Editor by adding keyframes and saving.
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                component={Link}
                to="/formation-editor"
                sx={{ background: "linear-gradient(135deg, #00e676, #448aff)" }}
              >
                Open Formation Editor
              </Button>
            </Box>
          </motion.div>
        )}

        {/* Animation cards grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
            gap: 3,
          }}
        >
          <AnimatePresence>
            {animations.map((anim, i) => (
              <motion.div
                key={anim.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card
                  sx={{
                    background: "rgba(15,20,30,0.95)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 3,
                    transition: "all 0.2s",
                    "&:hover": {
                      border: "1px solid rgba(0,230,118,0.25)",
                      transform: "translateY(-2px)",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                    },
                  }}
                >
                  {/* Visual header bar */}
                  <Box
                    sx={{
                      height: 6,
                      background: "linear-gradient(90deg, #00e676, #448aff)",
                      borderRadius: "12px 12px 0 0",
                    }}
                  />

                  <CardContent sx={{ pb: 1 }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "1rem", color: "#fff" }}>
                        {anim.name}
                      </Typography>
                      <Chip
                        label={anim.keyframes.length >= 2 ? "Playable" : "Draft"}
                        size="small"
                        sx={{
                          height: 22,
                          fontSize: "0.65rem",
                          fontWeight: 700,
                          background:
                            anim.keyframes.length >= 2
                              ? "rgba(0,230,118,0.12)"
                              : "rgba(255,255,255,0.05)",
                          color: anim.keyframes.length >= 2 ? "#00e676" : "text.secondary",
                          border: `1px solid ${anim.keyframes.length >= 2 ? "rgba(0,230,118,0.25)" : "rgba(255,255,255,0.08)"}`,
                        }}
                      />
                    </Stack>

                    {/* Meta info */}
                    <Stack spacing={0.8}>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <LayersIcon sx={{ fontSize: 14, color: "text.secondary" }} />
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          {anim.keyframes.length} keyframe{anim.keyframes.length !== 1 ? "s" : ""}
                        </Typography>
                        <Box sx={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(255,255,255,0.15)" }} />
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          {formatDuration(anim.keyframes.length, anim.durationPerFrame)} duration
                        </Typography>
                      </Stack>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <SportsIcon sx={{ fontSize: 14, color: "text.secondary" }} />
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          {anim.nodes.length} player{anim.nodes.length !== 1 ? "s" : ""}
                        </Typography>
                      </Stack>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <AccessTimeIcon sx={{ fontSize: 14, color: "text.secondary" }} />
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          {formatDate(anim.updatedAt)}
                        </Typography>
                      </Stack>
                    </Stack>

                    {/* Keyframe mini-strip */}
                    <Stack direction="row" spacing={0.3} sx={{ mt: 1.5, overflow: "hidden" }}>
                      {anim.keyframes.slice(0, 10).map((kf, ki) => (
                        <Box
                          key={kf.id}
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background:
                              ki === 0
                                ? "#00e676"
                                : ki === anim.keyframes.length - 1
                                  ? "#448aff"
                                  : "rgba(255,255,255,0.2)",
                            flexShrink: 0,
                          }}
                        />
                      ))}
                      {anim.keyframes.length > 10 && (
                        <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.6rem", lineHeight: 1 }}>
                          +{anim.keyframes.length - 10}
                        </Typography>
                      )}
                    </Stack>
                  </CardContent>

                  <CardActions sx={{ px: 2, pb: 1.5, justifyContent: "space-between" }}>
                    <Stack direction="row" spacing={0.5}>
                      <Tooltip title="Rename">
                        <IconButton size="small" onClick={() => openRename(anim)} sx={{ color: "text.secondary" }}>
                          <EditIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton size="small" onClick={() => confirmDelete(anim)} sx={{ color: "#ff5252" }}>
                          <DeleteOutlineIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Preview keyframes">
                        <IconButton size="small" onClick={() => setPreviewTarget(anim)} sx={{ color: "text.secondary" }}>
                          <PlayArrowIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                    </Stack>

                    <Button
                      variant="contained"
                      size="small"
                      startIcon={<OpenInNewIcon sx={{ fontSize: 16 }} />}
                      onClick={() => handleLoad(anim)}
                      sx={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        background: "linear-gradient(135deg, #00e676, #448aff)",
                      }}
                    >
                      Load &amp; Edit
                    </Button>
                  </CardActions>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </Box>
      </Container>

      {/* ── Delete confirmation ── */}
      <Dialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        PaperProps={{
          sx: {
            background: "#111827",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 3,
            minWidth: 340,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, color: "#fff" }}>
          Delete Animation
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Are you sure you want to delete <strong style={{ color: "#fff" }}>{deleteTarget?.name}</strong>?
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDeleteOpen(false)} sx={{ color: "text.secondary" }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleDelete}
            sx={{ background: "#ff5252", "&:hover": { background: "#d32f2f" } }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── Rename dialog ── */}
      <Dialog
        open={renameOpen}
        onClose={() => setRenameOpen(false)}
        PaperProps={{
          sx: {
            background: "#111827",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 3,
            minWidth: 380,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, color: "#fff" }}>
          Rename Animation
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            label="Animation Name"
            value={renameValue}
            onChange={(e) => setRenameValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleRename()}
            sx={{
              mt: 1,
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                "& fieldset": { borderColor: "rgba(255,255,255,0.15)" },
              },
              "& .MuiInputLabel-root": { color: "text.secondary" },
            }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setRenameOpen(false)} sx={{ color: "text.secondary" }}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleRename} disabled={!renameValue.trim()}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── Preview dialog ── */}
      <Dialog
        open={!!previewTarget}
        onClose={() => setPreviewTarget(null)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            background: "#111827",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 3,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, color: "#fff" }}>
          {previewTarget?.name} — Keyframes
        </DialogTitle>
        <DialogContent>
          {previewTarget && (
            <KeyframePreview animation={previewTarget} />
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setPreviewTarget(null)} sx={{ color: "text.secondary" }}>
            Close
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              if (previewTarget) handleLoad(previewTarget);
              setPreviewTarget(null);
            }}
            sx={{ background: "linear-gradient(135deg, #00e676, #448aff)" }}
          >
            Load in Editor
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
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

/* ══════════════════════════════════════════
   Internal: Keyframe Preview with auto-play
   ══════════════════════════════════════════ */
function KeyframePreview({ animation }: { animation: SavedAnimation }) {
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>>(0 as unknown as ReturnType<typeof setInterval>);

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const togglePlay = useCallback(() => {
    if (playing) {
      clearInterval(intervalRef.current);
      setPlaying(false);
    } else {
      setPlaying(true);
      setFrame(0);
      const dur = animation.durationPerFrame * 1000;
      intervalRef.current = setInterval(() => {
        setFrame((f) => {
          const next = f + 1;
          if (next >= animation.keyframes.length) {
            clearInterval(intervalRef.current);
            setPlaying(false);
            return 0;
          }
          return next;
        });
      }, dur);
    }
  }, [playing, animation]);

  const kf = animation.keyframes[frame];
  if (!kf) return null;

  const positionEntries = Object.entries(kf.positions);

  return (
    <Box>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
        <IconButton onClick={togglePlay} size="small" sx={{ color: playing ? "#ff5252" : "#00e676" }}>
          {playing ? <Box sx={{ width: 16, height: 16, background: "#ff5252", borderRadius: 0.5 }} /> : <PlayArrowIcon />}
        </IconButton>
        <Typography variant="body2" sx={{ color: "#fff", fontWeight: 700 }}>
          {kf.label}
        </Typography>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>
          ({frame + 1} / {animation.keyframes.length})
        </Typography>
      </Stack>

      {/* Mini pitch preview */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          paddingTop: "60%",
          background: "#1a5c2e",
          borderRadius: 2,
          border: "1px solid rgba(255,255,255,0.1)",
          overflow: "hidden",
        }}
      >
        {/* Center line */}
        <Box sx={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, background: "rgba(255,255,255,0.2)" }} />
        {/* Center circle */}
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 60,
            height: 60,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        />

        {/* Position dots */}
        {positionEntries.map(([idStr, pos]) => {
          const id = Number(idStr);
          // Map x from [-4, 4] and z from [-5, 5] to percentage
          const left = ((pos.x + 4) / 8) * 100;
          const top = ((pos.z + 5) / 10) * 100;
          const isBall = id === -1;

          // Find player node for color
          const node = animation.nodes.find((n) => n.player.id === id);
          const color = isBall
            ? "#ffffff"
            : node
              ? { GK: "#ffab40", DEF: "#42a5f5", MID: "#66bb6a", FWD: "#ef5350" }[node.player.position]
              : "#888";

          return (
            <Tooltip key={idStr} title={isBall ? "Ball" : node?.player.name ?? `ID ${id}`}>
              <Box
                sx={{
                  position: "absolute",
                  left: `${left}%`,
                  top: `${top}%`,
                  transform: "translate(-50%, -50%)",
                  width: isBall ? 8 : 12,
                  height: isBall ? 8 : 12,
                  borderRadius: "50%",
                  background: color,
                  border: `2px solid ${isBall ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.3)"}`,
                  boxShadow: `0 0 6px ${color}`,
                  transition: "all 0.3s ease",
                }}
              />
            </Tooltip>
          );
        })}
      </Box>

      {/* Frame navigation */}
      <Stack direction="row" spacing={0.5} sx={{ mt: 1.5, flexWrap: "wrap" }}>
        {animation.keyframes.map((kf2, i) => (
          <Chip
            key={kf2.id}
            label={kf2.label}
            size="small"
            onClick={() => { clearInterval(intervalRef.current); setPlaying(false); setFrame(i); }}
            sx={{
              height: 24,
              fontSize: "0.65rem",
              fontWeight: i === frame ? 700 : 500,
              background: i === frame ? "rgba(0,230,118,0.12)" : "rgba(255,255,255,0.04)",
              color: i === frame ? "#00e676" : "text.secondary",
              border: `1px solid ${i === frame ? "rgba(0,230,118,0.25)" : "rgba(255,255,255,0.06)"}`,
              cursor: "pointer",
            }}
          />
        ))}
      </Stack>
    </Box>
  );
}
