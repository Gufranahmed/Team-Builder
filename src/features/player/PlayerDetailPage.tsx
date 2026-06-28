import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Chip,
  Stack,
  CircularProgress,
  Button,
  Avatar,
  Divider,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import AssistantIcon from "@mui/icons-material/Assistant";
import StarIcon from "@mui/icons-material/Star";
import FlagIcon from "@mui/icons-material/Flag";
import CakeIcon from "@mui/icons-material/Cake";
import { motion } from "framer-motion";
import type { Player, Position } from "../../types/player";
import { usePlayerData } from "../../services/PlayerDataContext";
import FormIndicator from "./FormIndicator";
import MatchHistory from "./MatchHistory";
import CareerHistory from "./CareerHistory";
import StatsCharts from "./StatsCharts";
import { LazyParticleField } from "../../components/3d";

const POS_COLORS: Record<Position, string> = {
  GK: "#ffab40",
  DEF: "#42a5f5",
  MID: "#66bb6a",
  FWD: "#ef5350",
};

export default function PlayerDetailPage() {
  const { getPlayerById } = usePlayerData();
  const { id } = useParams<{ id: string }>();
  const [player, setPlayer] = useState<Player | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getPlayerById(Number(id))
      .then((p) => setPlayer(p ?? null))
      .finally(() => setLoading(false));
  }, [id, getPlayerById]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
        <CircularProgress sx={{ color: "primary.main" }} />
      </Box>
    );
  }

  if (!player) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h5">Player not found</Typography>
        <Button component={Link} to="/builder" sx={{ mt: 2 }}>
          Back to Builder
        </Button>
      </Container>
    );
  }

  const posColor = POS_COLORS[player.position];

  return (
    <>
    <LazyParticleField />
    <Container maxWidth="lg" sx={{ py: 4, position: "relative", zIndex: 1 }}>
      <Button
        component={Link}
        to="/builder"
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 3, color: "text.secondary" }}
      >
        Back to Builder
      </Button>

      {/* Hero card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: 4,
            background: `linear-gradient(135deg, rgba(17,24,39,0.95), rgba(17,24,39,0.8)), linear-gradient(135deg, ${posColor}15, transparent)`,
            border: `1px solid ${posColor}33`,
            mb: 4,
          }}
        >
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }}>
            <motion.div whileHover={{ scale: 1.05, rotate: 2 }} transition={{ type: "spring" }}>
              <Avatar
                src={player.image}
                alt={player.name}
                sx={{
                  width: 120,
                  height: 120,
                  border: `3px solid ${posColor}`,
                  boxShadow: `0 0 24px ${posColor}33`,
                }}
              />
            </motion.div>

            <Box sx={{ flex: 1 }}>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                <Typography variant="h3" sx={{ fontWeight: 800, fontSize: { xs: "1.8rem", md: "2.4rem" } }}>
                  {player.name}
                </Typography>
                <Chip
                  label={player.position}
                  sx={{
                    fontWeight: 800,
                    background: posColor,
                    color: "#fff",
                    boxShadow: `0 2px 8px ${posColor}55`,
                  }}
                />
              </Stack>

              <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
                <Chip icon={<FlagIcon />} label={`${player.nationality}`} size="small" variant="outlined" sx={{ borderColor: "rgba(255,255,255,0.12)" }} />
                <Chip icon={<CakeIcon />} label={`Age ${player.age}`} size="small" variant="outlined" sx={{ borderColor: "rgba(255,255,255,0.12)" }} />
                <Chip label={player.team} size="small" variant="outlined" sx={{ borderColor: "rgba(255,255,255,0.12)" }} />
                <Chip label={`£${player.price}M`} size="small" sx={{ fontWeight: 700, background: "#00e67622", color: "#00e676" }} />
              </Stack>

              {/* Key stats */}
              <Stack direction="row" spacing={3} sx={{ mb: 2 }}>
                <StatBox icon={<SportsSoccerIcon sx={{ fontSize: 18 }} />} label="Goals" value={player.goals} color="#00e676" />
                <StatBox icon={<AssistantIcon sx={{ fontSize: 18 }} />} label="Assists" value={player.assists} color="#448aff" />
                <StatBox icon={<StarIcon sx={{ fontSize: 18 }} />} label="Rating" value={player.rating} color="#ffab40" />
                <StatBox label="Pass %" value={`${player.passAccuracy}%`} color="#e0e6ed" />
                {player.cleanSheets != null && <StatBox label="Clean Sheets" value={player.cleanSheets} color="#66bb6a" />}
                {player.saves != null && <StatBox label="Saves" value={player.saves} color="#42a5f5" />}
                {player.tackles != null && <StatBox label="Tackles" value={player.tackles} color="#ef5350" />}
              </Stack>

              {/* Form */}
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Typography variant="body2" sx={{ fontWeight: 600, color: "text.secondary" }}>
                  Form:
                </Typography>
                <FormIndicator form={player.form} />
              </Stack>
            </Box>
          </Stack>
        </Box>
      </motion.div>

      {/* Strengths / Weaknesses */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 3,
            mb: 4,
          }}
        >
          <Box sx={{ p: 2.5, borderRadius: 3, background: "rgba(0,230,118,0.04)", border: "1px solid rgba(0,230,118,0.12)" }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: "#00e676" }}>
              Strengths
            </Typography>
            <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
              {player.strengths.map((s, i) => (
                <Chip key={i} label={s} size="small" sx={{ background: "rgba(0,230,118,0.1)", color: "#00e676", fontWeight: 600, fontSize: "0.72rem" }} />
              ))}
            </Stack>
          </Box>
          <Box sx={{ p: 2.5, borderRadius: 3, background: "rgba(255,82,82,0.04)", border: "1px solid rgba(255,82,82,0.12)" }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: "#ff5252" }}>
              Weaknesses
            </Typography>
            <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
              {player.weaknesses.map((w, i) => (
                <Chip key={i} label={w} size="small" sx={{ background: "rgba(255,82,82,0.1)", color: "#ff5252", fontWeight: 600, fontSize: "0.72rem" }} />
              ))}
            </Stack>
          </Box>
        </Box>
      </motion.div>

      <Divider sx={{ mb: 4, borderColor: "rgba(255,255,255,0.06)" }} />

      {/* Charts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <StatsCharts seasonStats={player.seasonStats} player={player} />
      </motion.div>

      <Divider sx={{ my: 4, borderColor: "rgba(255,255,255,0.06)" }} />

      {/* Match history + Career */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 4,
        }}
      >
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <MatchHistory matches={player.recentMatches} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <CareerHistory entries={player.careerHistory} />
        </motion.div>
      </Box>
    </Container>
    </>
  );
}

function StatBox({
  icon,
  label,
  value,
  color,
}: {
  icon?: React.ReactNode;
  label: string;
  value: number | string;
  color: string;
}) {
  return (
    <Box sx={{ textAlign: "center" }}>
      {icon && <Box sx={{ color, mb: 0.25 }}>{icon}</Box>}
      <Typography variant="h6" sx={{ fontWeight: 800, fontSize: "1.1rem", color }}>
        {value}
      </Typography>
      <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.65rem" }}>
        {label}
      </Typography>
    </Box>
  );
}
