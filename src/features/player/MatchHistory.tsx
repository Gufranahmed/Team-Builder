import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";
import type { MatchRecord } from "../../types/player";
import { motion } from "framer-motion";

function resultColor(result: string) {
  if (result.includes("W")) return "#00e676";
  if (result.includes("D")) return "#ffab40";
  return "#ff5252";
}

export default function MatchHistory({ matches }: { matches: MatchRecord[] }) {
  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
        Recent Matches
      </Typography>
      <TableContainer
        sx={{
          borderRadius: 2,
          border: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(17,24,39,0.5)",
        }}
      >
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, color: "text.secondary", fontSize: "0.75rem" }}>Date</TableCell>
              <TableCell sx={{ fontWeight: 700, color: "text.secondary", fontSize: "0.75rem" }}>Opponent</TableCell>
              <TableCell sx={{ fontWeight: 700, color: "text.secondary", fontSize: "0.75rem" }}>Result</TableCell>
              <TableCell align="center" sx={{ fontWeight: 700, color: "text.secondary", fontSize: "0.75rem" }}>G</TableCell>
              <TableCell align="center" sx={{ fontWeight: 700, color: "text.secondary", fontSize: "0.75rem" }}>A</TableCell>
              <TableCell align="center" sx={{ fontWeight: 700, color: "text.secondary", fontSize: "0.75rem" }}>Rating</TableCell>
              <TableCell align="center" sx={{ fontWeight: 700, color: "text.secondary", fontSize: "0.75rem" }}>Min</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {matches.map((m, i) => (
              <motion.tr
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                style={{ display: "table-row" }}
              >
                <TableCell sx={{ fontSize: "0.78rem", borderColor: "rgba(255,255,255,0.04)" }}>
                  {new Date(m.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                </TableCell>
                <TableCell sx={{ fontSize: "0.78rem", fontWeight: 600, borderColor: "rgba(255,255,255,0.04)" }}>
                  {m.opponent}
                </TableCell>
                <TableCell sx={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  <Chip
                    label={m.result}
                    size="small"
                    sx={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      height: 22,
                      color: "#fff",
                      background: `${resultColor(m.result)}22`,
                      borderColor: `${resultColor(m.result)}44`,
                      border: "1px solid",
                    }}
                  />
                </TableCell>
                <TableCell align="center" sx={{ fontSize: "0.78rem", fontWeight: 700, borderColor: "rgba(255,255,255,0.04)" }}>
                  {m.goals}
                </TableCell>
                <TableCell align="center" sx={{ fontSize: "0.78rem", fontWeight: 700, borderColor: "rgba(255,255,255,0.04)" }}>
                  {m.assists}
                </TableCell>
                <TableCell align="center" sx={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  <Chip
                    label={m.rating.toFixed(1)}
                    size="small"
                    sx={{
                      fontSize: "0.7rem",
                      fontWeight: 800,
                      height: 22,
                      color: m.rating >= 8 ? "#00e676" : m.rating >= 7 ? "#ffab40" : "#ff5252",
                      background: "rgba(255,255,255,0.04)",
                    }}
                  />
                </TableCell>
                <TableCell align="center" sx={{ fontSize: "0.78rem", color: "text.secondary", borderColor: "rgba(255,255,255,0.04)" }}>
                  {m.minutesPlayed}'
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
