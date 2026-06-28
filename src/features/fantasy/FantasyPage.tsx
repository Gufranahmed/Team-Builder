import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Button,
  Typography,
  Stack,
  CircularProgress,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { motion } from "framer-motion";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import ViewInArIcon from "@mui/icons-material/ViewInAr";
import { usePlayerData } from "../../services/PlayerDataContext";
import type { Player } from "../../types/player";
import PlayerList from "./PlayerList";
import SelectedTeam from "./SelectedTeam";
import PitchView from "./PitchView";
import BudgetBar from "./BudgetBar";
import { useFantasy } from "./useFantasy";
import { LazyStadiumScene } from "../../components/3d";

export default function FantasyPage() {
  const { getPlayers } = usePlayerData();
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const fantasy = useFantasy();
  const theme = useTheme();
  const isMd = useMediaQuery(theme.breakpoints.up("md"));

  useEffect(() => {
    getPlayers()
      .then(setPlayers)
      .finally(() => setLoading(false));
  }, [getPlayers]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
        <CircularProgress sx={{ color: "primary.main" }} />
      </Box>
    );
  }

  return (
    <>
    <LazyStadiumScene />
    <Container maxWidth="xl" sx={{ py: 4, position: "relative", zIndex: 1 }}>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", sm: "center" }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
            Squad Builder
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Pick your dream XI within budget. Position limits are enforced.
          </Typography>
        </Box>

        <Stack direction="row" spacing={1.5}>
          <Button
            variant="contained"
            startIcon={<AutoFixHighIcon />}
            onClick={() => fantasy.generateBestTeam(players)}
            sx={{ whiteSpace: "nowrap" }}
          >
            Auto Build
          </Button>
          <Button
            variant="contained"
            component={RouterLink}
            to="/formation-editor"
            state={{ players: fantasy.selected }}
            disabled={fantasy.selected.length === 0}
            startIcon={<ViewInArIcon />}
            sx={{
              whiteSpace: "nowrap",
              background: "linear-gradient(135deg, #448aff, #00e676)",
              "&:hover": { background: "linear-gradient(135deg, #5c9bff, #2dff8e)" },
            }}
          >
            3D Editor
          </Button>
          <Button
            variant="outlined"
            startIcon={<DeleteSweepIcon />}
            onClick={fantasy.clearTeam}
            disabled={fantasy.selected.length === 0}
            sx={{
              borderColor: "rgba(255,255,255,0.12)",
              color: "text.secondary",
              "&:hover": { borderColor: "error.main", color: "error.main" },
            }}
          >
            Clear
          </Button>
        </Stack>
      </Stack>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.15 }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 340px" },
          gap: 4,
          alignItems: "start",
        }}
      >
        {/* Left — Player list */}
        <Box>
          <PlayerList
            players={players}
            onAdd={fantasy.addPlayer}
            canAdd={fantasy.canAdd}
            isSelected={fantasy.isSelected}
          />
        </Box>

        {/* Right — Sidebar */}
        <Box
          sx={{
            position: isMd ? "sticky" : "static",
            top: 80,
          }}
        >
          <Stack spacing={3}>
            <BudgetBar
              spent={fantasy.totalSpent}
              max={fantasy.maxBudget}
              squadSize={fantasy.selected.length}
              maxSquad={fantasy.maxSquad}
              positionCount={fantasy.positionCount}
              positionLimits={fantasy.positionLimits}
            />

            <Box
              sx={{
                borderRadius: 3,
                background: "rgba(17,24,39,0.8)",
                border: "1px solid rgba(255,255,255,0.06)",
                overflow: "hidden",
              }}
            >
              <Box sx={{ p: 2, pb: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  Formation
                </Typography>
              </Box>
              <PitchView players={fantasy.selected} onRemove={fantasy.removePlayer} />
            </Box>

            <Box
              sx={{
                borderRadius: 3,
                background: "rgba(17,24,39,0.8)",
                border: "1px solid rgba(255,255,255,0.06)",
                p: 2.5,
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5 }}>
                Squad List
              </Typography>
              <SelectedTeam players={fantasy.selected} onRemove={fantasy.removePlayer} />
            </Box>
          </Stack>
        </Box>
      </Box>
      </motion.div>
    </Container>
    </>
  );
}
