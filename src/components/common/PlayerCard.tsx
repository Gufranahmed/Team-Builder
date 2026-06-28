import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  Box,
  Chip,
} from "@mui/material";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Player, Position } from "../../types/player";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import AssistantIcon from "@mui/icons-material/Assistant";
import StarIcon from "@mui/icons-material/Star";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

const POS_COLORS: Record<Position, string> = {
  GK: "#ffab40",
  DEF: "#42a5f5",
  MID: "#66bb6a",
  FWD: "#ef5350",
};

interface PlayerCardProps {
  player: Player;
  onAdd: () => void;
  disabled: boolean;
  selected: boolean;
}

export default function PlayerCard({ player, onAdd, disabled, selected }: PlayerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: selected ? 0 : -6 }}
      style={{ height: "100%" }}
    >
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "visible",
        opacity: selected ? 0.5 : 1,
        transition: "box-shadow 0.25s, border-color 0.25s",
        "&:hover": selected
          ? {}
          : {
              boxShadow: `0 8px 32px ${POS_COLORS[player.position]}18`,
              borderColor: `${POS_COLORS[player.position]}44`,
            },
      }}
    >
      {/* Position badge */}
      <Chip
        label={player.position}
        size="small"
        sx={{
          position: "absolute",
          top: -10,
          right: 12,
          fontWeight: 800,
          fontSize: "0.7rem",
          background: POS_COLORS[player.position],
          color: "#fff",
          height: 22,
          boxShadow: `0 2px 8px ${POS_COLORS[player.position]}55`,
        }}
      />

      <CardContent sx={{ flexGrow: 1, pt: 2.5 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "1rem", mb: 0.25 }}>
          {player.name}
        </Typography>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>
          {player.team}
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
          <Box sx={{ textAlign: "center" }}>
            <SportsSoccerIcon sx={{ fontSize: 16, color: "text.secondary", mb: 0.25 }} />
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {player.goals}
            </Typography>
          </Box>
          <Box sx={{ textAlign: "center" }}>
            <AssistantIcon sx={{ fontSize: 16, color: "text.secondary", mb: 0.25 }} />
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {player.assists}
            </Typography>
          </Box>
          <Box sx={{ textAlign: "center" }}>
            <StarIcon sx={{ fontSize: 16, color: "#ffab40", mb: 0.25 }} />
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {player.rating}
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 2 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              fontSize: "1.05rem",
              color: "primary.main",
            }}
          >
            £{player.price}M
          </Typography>

          <Button
            variant={selected ? "outlined" : "contained"}
            size="small"
            onClick={onAdd}
            disabled={disabled || selected}
            sx={{
              minWidth: 80,
              fontSize: "0.78rem",
              ...(selected && {
                borderColor: "rgba(255,255,255,0.15)",
                color: "text.secondary",
              }),
            }}
          >
            {selected ? "Added" : "Add"}
          </Button>
        </Stack>

        <Button
          component={Link}
          to={`/player/${player.id}`}
          size="small"
          endIcon={<OpenInNewIcon sx={{ fontSize: 14 }} />}
          sx={{
            mt: 1.5,
            fontSize: "0.72rem",
            color: "text.secondary",
            "&:hover": { color: "primary.main" },
          }}
        >
          View Profile
        </Button>
      </CardContent>
    </Card>
    </motion.div>
  );
}
