import { Box, Typography, Chip, Stack } from "@mui/material";
import type { CareerEntry } from "../../types/player";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import { motion } from "framer-motion";

export default function CareerHistory({ entries }: { entries: CareerEntry[] }) {
  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
        Career History
      </Typography>
      <Box sx={{ position: "relative", pl: 3 }}>
        {/* Timeline line */}
        <Box
          sx={{
            position: "absolute",
            left: 8,
            top: 8,
            bottom: 8,
            width: 2,
            background: "linear-gradient(180deg, #00e676, #448aff)",
            borderRadius: 1,
          }}
        />

        {entries.map((entry, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.12, ease: "easeOut" }}
          >
            <Box
              sx={{
                position: "relative",
                mb: 3,
                pl: 2,
                "&::before": {
                  content: '""',
                  position: "absolute",
                  left: -19,
                  top: 8,
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: entry.to === null ? "#00e676" : "#448aff",
                  border: "2px solid #0a0e17",
                  boxShadow: `0 0 8px ${entry.to === null ? "#00e67666" : "#448aff66"}`,
                },
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, fontSize: "0.95rem" }}>
                  {entry.club}
                </Typography>
                {entry.to === null && (
                  <Chip label="Current" size="small" sx={{ height: 20, fontSize: "0.65rem", fontWeight: 700, background: "#00e67622", color: "#00e676" }} />
                )}
              </Stack>

              <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 1 }}>
                {entry.from} — {entry.to ?? "Present"} &middot; {entry.appearances} apps &middot; {entry.goals} goals
              </Typography>

              {entry.trophies.length > 0 && (
                <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                  {entry.trophies.map((t, j) => (
                    <Chip
                      key={j}
                      icon={<EmojiEventsIcon sx={{ fontSize: 14 }} />}
                      label={t}
                      size="small"
                      sx={{
                        fontSize: "0.65rem",
                        fontWeight: 600,
                        height: 24,
                        background: "rgba(255,171,64,0.1)",
                        color: "#ffab40",
                        border: "1px solid rgba(255,171,64,0.2)",
                        "& .MuiChip-icon": { color: "#ffab40" },
                      }}
                    />
                  ))}
                </Stack>
              )}
            </Box>
          </motion.div>
        ))}
      </Box>
    </Box>
  );
}
