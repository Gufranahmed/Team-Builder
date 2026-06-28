import { Box, TextField, Tabs, Tab, InputAdornment, Typography } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import PlayerCard from "../../components/common/PlayerCard";
import type { Player, Position } from "../../types/player";
import { useState, useMemo } from "react";

const POSITIONS: (Position | "ALL")[] = ["ALL", "GK", "DEF", "MID", "FWD"];

interface PlayerListProps {
  players: Player[];
  onAdd: (p: Player) => void;
  canAdd: (p: Player) => boolean;
  isSelected: (id: number) => boolean;
}

export default function PlayerList({ players, onAdd, canAdd, isSelected }: PlayerListProps) {
  const [search, setSearch] = useState("");
  const [posFilter, setPosFilter] = useState<Position | "ALL">("ALL");

  const filtered = useMemo(() => {
    let list = players;
    if (posFilter !== "ALL") list = list.filter((p) => p.position === posFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.team.toLowerCase().includes(q),
      );
    }
    return list;
  }, [players, posFilter, search]);

  return (
    <Box>
      <TextField
        placeholder="Search players or teams…"
        size="small"
        fullWidth
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "text.secondary" }} />
              </InputAdornment>
            ),
          },
        }}
        sx={{
          mb: 2,
          "& .MuiOutlinedInput-root": {
            background: "rgba(17,24,39,0.6)",
            borderRadius: 2.5,
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "primary.main",
            },
          },
        }}
      />

      <Tabs
        value={posFilter}
        onChange={(_: unknown, v: Position | "ALL") => setPosFilter(v)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          mb: 3,
          minHeight: 36,
          "& .MuiTab-root": {
            minHeight: 36,
            py: 0,
            fontSize: "0.8rem",
            fontWeight: 600,
            textTransform: "none",
          },
        }}
      >
        {POSITIONS.map((pos) => (
          <Tab key={pos} label={pos === "ALL" ? "All Positions" : pos} value={pos} />
        ))}
      </Tabs>

      {filtered.length === 0 && (
        <Typography
          variant="body2"
          sx={{ color: "text.secondary", textAlign: "center", py: 4 }}
        >
          No players found.
        </Typography>
      )}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          },
          gap: 2,
        }}
      >
        {filtered.map((p) => (
          <Box key={p.id}>
            <PlayerCard
              player={p}
              onAdd={() => onAdd(p)}
              disabled={!canAdd(p)}
              selected={isSelected(p.id)}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
