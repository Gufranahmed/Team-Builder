import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Tabs,
  Tab,
  Card,
  CardContent,
  Avatar,
  Chip,
  Stack,
  CircularProgress,
  InputAdornment,
} from "@mui/material";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SearchIcon from "@mui/icons-material/Search";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import AssistantIcon from "@mui/icons-material/Assistant";
import StarIcon from "@mui/icons-material/Star";
import { usePlayerData } from "../../services/PlayerDataContext";
import type { Player, Position } from "../../types/player";
import { LazyParticleField } from "../../components/3d";

const POS_COLORS: Record<Position, string> = {
  GK: "#ffab40",
  DEF: "#42a5f5",
  MID: "#66bb6a",
  FWD: "#ef5350",
};

const POSITIONS = ["ALL", "GK", "DEF", "MID", "FWD"] as const;

export default function PlayersPage() {
  const { getPlayers } = usePlayerData();
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [posFilter, setPosFilter] = useState("ALL");

  useEffect(() => {
    getPlayers()
      .then(setPlayers)
      .finally(() => setLoading(false));
  }, [getPlayers]);

  const filtered = players.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.team.toLowerCase().includes(search.toLowerCase());
    const matchesPos = posFilter === "ALL" || p.position === posFilter;
    return matchesSearch && matchesPos;
  });

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
        <CircularProgress sx={{ color: "primary.main" }} />
      </Box>
    );
  }

  return (
    <>
    <LazyParticleField />
    <Container maxWidth="lg" sx={{ py: 4, position: "relative", zIndex: 1 }}>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
          All Players
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
          Browse {players.length} elite players. Click any card to view full profile &amp; analytics.
        </Typography>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ sm: "center" }} sx={{ mb: 4 }}>
          <TextField
            placeholder="Search by name or team..."
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "text.secondary", fontSize: 20 }} />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              minWidth: 260,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                background: "rgba(17,24,39,0.6)",
              },
            }}
          />
          <Tabs
            value={posFilter}
            onChange={(_, v) => setPosFilter(v)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              minHeight: 36,
              "& .MuiTab-root": { minHeight: 36, textTransform: "none", fontWeight: 600, fontSize: "0.82rem" },
            }}
          >
            {POSITIONS.map((pos) => (
              <Tab
                key={pos}
                label={pos}
                value={pos}
                sx={{
                  color: pos === "ALL" ? "text.secondary" : POS_COLORS[pos as Position],
                }}
              />
            ))}
          </Tabs>
        </Stack>
      </motion.div>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "1fr 1fr 1fr",
            lg: "1fr 1fr 1fr 1fr",
          },
          gap: 2.5,
        }}
      >
        {filtered.map((player, i) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.03 }}
            whileHover={{ y: -6 }}
          >
            <Card
              component={Link}
              to={`/player/${player.id}`}
              sx={{
                height: "100%",
                textDecoration: "none",
                position: "relative",
                overflow: "visible",
                cursor: "pointer",
                transition: "box-shadow 0.25s, border-color 0.25s",
                "&:hover": {
                  boxShadow: `0 8px 32px ${POS_COLORS[player.position]}22`,
                  borderColor: `${POS_COLORS[player.position]}44`,
                },
              }}
            >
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

              <CardContent sx={{ display: "flex", gap: 2, alignItems: "center", py: 2.5 }}>
                <Avatar
                  src={player.image}
                  sx={{
                    width: 52,
                    height: 52,
                    border: `2px solid ${POS_COLORS[player.position]}44`,
                  }}
                />
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, fontSize: "0.95rem", lineHeight: 1.2 }}>
                    {player.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    {player.team} &middot; {player.nationality}
                  </Typography>

                  <Stack direction="row" spacing={1.5} sx={{ mt: 1 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
                      <SportsSoccerIcon sx={{ fontSize: 13, color: "text.secondary" }} />
                      <Typography variant="caption" sx={{ fontWeight: 700 }}>{player.goals}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
                      <AssistantIcon sx={{ fontSize: 13, color: "text.secondary" }} />
                      <Typography variant="caption" sx={{ fontWeight: 700 }}>{player.assists}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
                      <StarIcon sx={{ fontSize: 13, color: "#ffab40" }} />
                      <Typography variant="caption" sx={{ fontWeight: 700 }}>{player.rating}</Typography>
                    </Box>
                  </Stack>
                </Box>

                <Typography
                  sx={{ fontWeight: 800, fontSize: "1rem", color: "primary.main", whiteSpace: "nowrap" }}
                >
                  £{player.price}M
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </Box>

      {filtered.length === 0 && (
        <Typography textAlign="center" sx={{ color: "text.secondary", mt: 6 }}>
          No players match your search.
        </Typography>
      )}
    </Container>
    </>
  );
}
