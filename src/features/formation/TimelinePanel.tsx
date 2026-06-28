import {
  Box,
  Typography,
  IconButton,
  Stack,
  Tooltip,
  Slider,
  Chip,
  Button,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import VideocamIcon from "@mui/icons-material/Videocam";
import UpdateIcon from "@mui/icons-material/Update";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import type { Keyframe } from "./useAnimationTimeline";

interface TimelinePanelProps {
  keyframes: Keyframe[];
  currentFrameIndex: number;
  isPlaying: boolean;
  playbackProgress: number;
  durationPerFrame: number;
  totalDuration: number;
  onGoToFrame: (index: number) => void;
  onAddKeyframe: () => void;
  onUpdateKeyframe: () => void;
  onDeleteKeyframe: (index: number) => void;
  onPlay: () => void;
  onPause: () => void;
  onScrub: (progress: number) => void;
  onDurationChange: (duration: number) => void;
  onExportVideo: () => void;
  isRecording: boolean;
}

export default function TimelinePanel({
  keyframes,
  currentFrameIndex,
  isPlaying,
  playbackProgress,
  durationPerFrame,
  totalDuration,
  onGoToFrame,
  onAddKeyframe,
  onUpdateKeyframe,
  onDeleteKeyframe,
  onPlay,
  onPause,
  onScrub,
  onDurationChange,
  onExportVideo,
  isRecording,
}: TimelinePanelProps) {
  const canDelete = keyframes.length > 1;
  const canPlay = keyframes.length >= 2;

  return (
    <Box
      sx={{
        borderTop: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(10,14,23,0.97)",
        backdropFilter: "blur(12px)",
        px: 2.5,
        py: 1.5,
        zIndex: 10,
      }}
    >
      {/* Row 1: Playback controls + keyframes strip */}
      <Stack direction="row" alignItems="center" spacing={1.5}>
        {/* Play/Pause */}
        <Tooltip title={isPlaying ? "Pause" : canPlay ? "Preview animation" : "Need 2+ keyframes"}>
          <span>
            <IconButton
              onClick={isPlaying ? onPause : onPlay}
              disabled={!canPlay && !isPlaying}
              sx={{
                color: isPlaying ? "#ff5252" : "#00e676",
                background: isPlaying ? "rgba(255,82,82,0.1)" : "rgba(0,230,118,0.1)",
                "&:hover": {
                  background: isPlaying ? "rgba(255,82,82,0.18)" : "rgba(0,230,118,0.18)",
                },
              }}
            >
              {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
            </IconButton>
          </span>
        </Tooltip>

        {/* Keyframe strip */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            px: 1.5,
            py: 0.8,
            borderRadius: 2,
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
            overflowX: "auto",
            minHeight: 44,
            "&::-webkit-scrollbar": { height: 4 },
            "&::-webkit-scrollbar-thumb": { background: "#1e3a5f", borderRadius: 2 },
          }}
        >
          {keyframes.map((kf, i) => {
            const isActive = i === currentFrameIndex;
            // Progress position of this keyframe on the timeline (0-1)
            const kfProgress = keyframes.length <= 1 ? 0 : i / (keyframes.length - 1);
            const isAtPlayhead = isPlaying && Math.abs(playbackProgress - kfProgress) < 0.05;

            return (
              <Tooltip key={kf.id} title={`${kf.label} — Click to jump`}>
                <Box
                  onClick={() => !isPlaying && onGoToFrame(i)}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    cursor: isPlaying ? "default" : "pointer",
                    px: 1,
                    py: 0.4,
                    borderRadius: 1.5,
                    minWidth: 56,
                    background: isActive
                      ? "rgba(0,230,118,0.12)"
                      : isAtPlayhead
                        ? "rgba(68,138,255,0.1)"
                        : "transparent",
                    border: `1px solid ${isActive ? "rgba(0,230,118,0.3)" : "transparent"}`,
                    transition: "all 0.15s",
                    "&:hover": !isPlaying ? { background: "rgba(255,255,255,0.05)" } : {},
                    position: "relative",
                  }}
                >
                  <FiberManualRecordIcon
                    sx={{
                      fontSize: 10,
                      color: isActive ? "#00e676" : isAtPlayhead ? "#448aff" : "rgba(255,255,255,0.25)",
                      mb: 0.2,
                    }}
                  />
                  <Typography
                    variant="caption"
                    sx={{
                      fontSize: "0.62rem",
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? "#00e676" : "text.secondary",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {kf.label}
                  </Typography>

                  {/* Connection line to next frame */}
                  {i < keyframes.length - 1 && (
                    <Box
                      sx={{
                        position: "absolute",
                        right: -8,
                        top: "50%",
                        width: 12,
                        height: 1,
                        background: "rgba(255,255,255,0.12)",
                      }}
                    />
                  )}
                </Box>
              </Tooltip>
            );
          })}
        </Box>

        {/* Actions */}
        <Stack direction="row" spacing={0.5}>
          <Tooltip title="Capture current positions as new keyframe">
            <IconButton
              onClick={onAddKeyframe}
              disabled={isPlaying}
              sx={{ color: "#00e676", fontSize: 20 }}
              size="small"
            >
              <AddIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Update current keyframe with new positions">
            <IconButton
              onClick={onUpdateKeyframe}
              disabled={isPlaying}
              sx={{ color: "#448aff", fontSize: 20 }}
              size="small"
            >
              <UpdateIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete current keyframe">
            <span>
              <IconButton
                onClick={() => onDeleteKeyframe(currentFrameIndex)}
                disabled={!canDelete || isPlaying}
                sx={{ color: "#ff5252", fontSize: 20 }}
                size="small"
              >
                <DeleteOutlineIcon />
              </IconButton>
            </span>
          </Tooltip>
        </Stack>
      </Stack>

      {/* Row 2: Scrubber + duration + export */}
      <Stack direction="row" alignItems="center" spacing={2} sx={{ mt: 1 }}>
        {/* Progress scrubber */}
        <Slider
          value={playbackProgress}
          min={0}
          max={1}
          step={0.002}
          onChange={(_, v) => !isPlaying && onScrub(v as number)}
          disabled={keyframes.length < 2}
          sx={{
            flex: 1,
            color: "#00e676",
            height: 4,
            "& .MuiSlider-thumb": {
              width: 14,
              height: 14,
              background: "#00e676",
              boxShadow: "0 0 8px rgba(0,230,118,0.4)",
            },
            "& .MuiSlider-rail": { background: "rgba(255,255,255,0.08)" },
          }}
        />

        {/* Time display */}
        <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.7rem", minWidth: 64, textAlign: "center" }}>
          {(playbackProgress * totalDuration).toFixed(1)}s / {totalDuration.toFixed(1)}s
        </Typography>

        {/* Duration control */}
        <Stack direction="row" alignItems="center" spacing={0.5}>
          <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.65rem", whiteSpace: "nowrap" }}>
            Speed:
          </Typography>
          {[0.5, 1, 1.5, 2.5].map((d) => (
            <Chip
              key={d}
              label={`${d}s`}
              size="small"
              onClick={() => onDurationChange(d)}
              sx={{
                height: 22,
                fontSize: "0.62rem",
                fontWeight: durationPerFrame === d ? 700 : 500,
                background: durationPerFrame === d ? "rgba(0,230,118,0.12)" : "rgba(255,255,255,0.04)",
                color: durationPerFrame === d ? "#00e676" : "text.secondary",
                border: `1px solid ${durationPerFrame === d ? "rgba(0,230,118,0.25)" : "rgba(255,255,255,0.06)"}`,
                cursor: "pointer",
              }}
            />
          ))}
        </Stack>

        {/* Export video */}
        <Button
          variant="contained"
          size="small"
          startIcon={isRecording ? <FiberManualRecordIcon sx={{ color: "#ff5252" }} /> : <VideocamIcon />}
          disabled={keyframes.length < 2 || isPlaying}
          onClick={onExportVideo}
          sx={{
            fontSize: "0.75rem",
            whiteSpace: "nowrap",
            background: isRecording
              ? "rgba(255,82,82,0.15)"
              : "linear-gradient(135deg, #448aff, #00e676)",
            color: isRecording ? "#ff5252" : "#fff",
            minWidth: 120,
          }}
        >
          {isRecording ? "Recording..." : "Export Video"}
        </Button>
      </Stack>
    </Box>
  );
}
