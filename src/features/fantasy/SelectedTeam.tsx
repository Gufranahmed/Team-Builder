import {
  Box,
  Typography,
  Stack,
  IconButton,
  Chip,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import type { Player, Position } from "../../types/player";

const POS_COLORS: Record<Position, string> = {
  GK: "#ffab40",
  DEF: "#42a5f5",
  MID: "#66bb6a",
  FWD: "#ef5350",
};

interface SelectedTeamProps {
  players: Player[];
  onRemove: (id: number) => void;
}

export default function SelectedTeam({ players, onRemove }: SelectedTeamProps) {
  if (players.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 4 }}>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          No players selected yet.
          <br />
          Add players from the list to get started.
        </Typography>
      </Box>
    );
  }

  const sorted = [...players].sort((a, b) => {
    const order: Position[] = ["GK", "DEF", "MID", "FWD"];
    return order.indexOf(a.position) - order.indexOf(b.position);
  });

  return (
    <Stack spacing={0.5}>
      {sorted.map((p) => (
        <Box
          key={p.id}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            py: 1,
            px: 1.5,
            borderRadius: 2,
            background: "rgba(255,255,255,0.02)",
            transition: "background 0.15s",
            "&:hover": {
              background: "rgba(255,255,255,0.05)",
            },
          }}
        >
          <Chip
            label={p.position}
            size="small"
            sx={{
              width: 40,
              fontSize: "0.6rem",
              fontWeight: 800,
              background: `${POS_COLORS[p.position]}22`,
              color: POS_COLORS[p.position],
              border: `1px solid ${POS_COLORS[p.position]}33`,
              height: 22,
            }}
          />
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography
              variant="body2"
              sx={{ fontWeight: 600, fontSize: "0.82rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
            >
              {p.name}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.68rem" }}>
              {p.team}
            </Typography>
          </Box>
          <Typography
            variant="body2"
            sx={{ fontWeight: 700, color: "primary.main", fontSize: "0.8rem", flexShrink: 0 }}
          >
            £{p.price}M
          </Typography>
          <IconButton size="small" onClick={() => onRemove(p.id)} sx={{ color: "text.secondary", "&:hover": { color: "error.main" } }}>
            <CloseIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Box>
      ))}
      <Divider sx={{ my: 1, borderColor: "rgba(255,255,255,0.06)" }} />
      <Stack direction="row" justifyContent="space-between" sx={{ px: 1.5 }}>
        <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 600 }}>
          Total spent
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 700, color: "primary.main" }}>
          £{players.reduce((s, p) => s + p.price, 0).toFixed(1)}M
        </Typography>
      </Stack>
    </Stack>
  );
}
