import { Box, LinearProgress, Stack, Typography, Chip } from "@mui/material";
import type { Position } from "../../types/player";

interface BudgetBarProps {
  spent: number;
  max: number;
  squadSize: number;
  maxSquad: number;
  positionCount: Record<Position, number>;
  positionLimits: Record<Position, number>;
}

const POS_COLORS: Record<Position, string> = {
  GK: "#ffab40",
  DEF: "#42a5f5",
  MID: "#66bb6a",
  FWD: "#ef5350",
};

export default function BudgetBar({
  spent,
  max,
  squadSize,
  maxSquad,
  positionCount,
  positionLimits,
}: BudgetBarProps) {
  const pct = (spent / max) * 100;
  const overBudget = pct > 90;

  return (
    <Box
      sx={{
        p: 2.5,
        borderRadius: 3,
        background: "rgba(17,24,39,0.8)",
        border: "1px solid rgba(255,255,255,0.06)",
        backdropFilter: "blur(12px)",
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          Budget
        </Typography>
        <Typography
          variant="body2"
          sx={{ fontWeight: 700, color: overBudget ? "error.main" : "primary.main" }}
        >
          £{spent.toFixed(1)}M / £{max}M
        </Typography>
      </Stack>

      <LinearProgress
        variant="determinate"
        value={Math.min(pct, 100)}
        sx={{
          height: 8,
          borderRadius: 4,
          mb: 2,
          background: "rgba(255,255,255,0.06)",
          "& .MuiLinearProgress-bar": {
            borderRadius: 4,
            background: overBudget
              ? "linear-gradient(90deg, #ff5252, #ff1744)"
              : "linear-gradient(90deg, #00e676, #00c853)",
          },
        }}
      />

      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>
          Squad
        </Typography>
        <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 600 }}>
          {squadSize} / {maxSquad}
        </Typography>
      </Stack>

      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {(Object.keys(positionLimits) as Position[]).map((pos) => (
          <Chip
            key={pos}
            label={`${pos} ${positionCount[pos]}/${positionLimits[pos]}`}
            size="small"
            sx={{
              fontSize: "0.7rem",
              fontWeight: 700,
              background:
                positionCount[pos] >= positionLimits[pos]
                  ? `${POS_COLORS[pos]}22`
                  : "rgba(255,255,255,0.04)",
              color: POS_COLORS[pos],
              border: `1px solid ${POS_COLORS[pos]}33`,
            }}
          />
        ))}
      </Stack>
    </Box>
  );
}
