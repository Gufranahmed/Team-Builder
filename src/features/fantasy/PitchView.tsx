import { Box, Typography, Tooltip } from "@mui/material";
import type { Player, Position } from "../../types/player";

interface PitchViewProps {
  players: Player[];
  onRemove: (id: number) => void;
}

const POS_COLORS: Record<Position, string> = {
  GK: "#ffab40",
  DEF: "#42a5f5",
  MID: "#66bb6a",
  FWD: "#ef5350",
};

const ROW_ORDER: Position[] = ["FWD", "MID", "DEF", "GK"];

export default function PitchView({ players, onRemove }: PitchViewProps) {
  const grouped: Record<Position, Player[]> = { GK: [], DEF: [], MID: [], FWD: [] };
  for (const p of players) grouped[p.position].push(p);

  return (
    <Box
      sx={{
        width: "100%",
        borderRadius: 3,
        overflow: "hidden",
        background: "linear-gradient(180deg, #1a472a 0%, #15652a 30%, #1a472a 50%, #15652a 75%, #1a472a 100%)",
        border: "2px solid rgba(255,255,255,0.08)",
        py: 3,
        px: 2,
        position: "relative",
        minHeight: 380,
      }}
    >
      {/* Pitch markings */}
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "10%",
          right: "10%",
          height: 1,
          background: "rgba(255,255,255,0.12)",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 60,
          height: 60,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      />

      {ROW_ORDER.map((pos) => (
        <Box
          key={pos}
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: { xs: 1.5, sm: 3 },
            mb: pos !== "GK" ? 2.5 : 0,
            position: "relative",
            zIndex: 1,
          }}
        >
          {grouped[pos].length === 0 ? (
            <Box
              sx={{
                width: 50,
                height: 62,
                borderRadius: 2,
                border: `1px dashed ${POS_COLORS[pos]}55`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="caption"
                sx={{ color: `${POS_COLORS[pos]}88`, fontSize: "0.6rem", fontWeight: 700 }}
              >
                {pos}
              </Typography>
            </Box>
          ) : (
            grouped[pos].map((p) => (
              <Tooltip key={p.id} title={`${p.name} — Click to remove`} arrow>
                <Box
                  onClick={() => onRemove(p.id)}
                  sx={{
                    width: { xs: 50, sm: 56 },
                    textAlign: "center",
                    cursor: "pointer",
                    transition: "transform 0.2s",
                    "&:hover": { transform: "scale(1.12)" },
                    "&:hover .jersey": { boxShadow: `0 0 16px ${POS_COLORS[pos]}66` },
                  }}
                >
                  <Box
                    className="jersey"
                    sx={{
                      width: { xs: 38, sm: 44 },
                      height: { xs: 38, sm: 44 },
                      borderRadius: "50%",
                      background: `linear-gradient(135deg, ${POS_COLORS[pos]}, ${POS_COLORS[pos]}aa)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 0.5,
                      boxShadow: `0 4px 12px ${POS_COLORS[pos]}33`,
                      transition: "box-shadow 0.2s",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.7rem",
                        fontWeight: 800,
                        color: "#fff",
                        textShadow: "0 1px 2px rgba(0,0,0,0.5)",
                      }}
                    >
                      {p.rating.toFixed(1)}
                    </Typography>
                  </Box>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#fff",
                      fontWeight: 600,
                      fontSize: "0.6rem",
                      lineHeight: 1.2,
                      textShadow: "0 1px 4px rgba(0,0,0,0.6)",
                      display: "block",
                    }}
                  >
                    {p.name.length > 10 ? p.name.slice(0, 9) + "…" : p.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "rgba(255,255,255,0.55)",
                      fontSize: "0.5rem",
                      fontWeight: 600,
                    }}
                  >
                    £{p.price}M
                  </Typography>
                </Box>
              </Tooltip>
            ))
          )}
        </Box>
      ))}

      {players.length === 0 && (
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            textAlign: "center",
          }}
        >
          <Typography
            variant="body2"
            sx={{ color: "rgba(255,255,255,0.4)", fontWeight: 600 }}
          >
            Add players to see your formation
          </Typography>
        </Box>
      )}
    </Box>
  );
}
