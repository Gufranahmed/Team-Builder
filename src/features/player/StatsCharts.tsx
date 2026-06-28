import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";
import type { SeasonStat, Player } from "../../types/player";

interface Props {
  seasonStats: SeasonStat[];
  player: Player;
}

export default function StatsCharts({ seasonStats, player }: Props) {
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.down("sm"));
  const chartH = isSm ? 220 : 280;

  const radarData = [
    { stat: "Goals", value: Math.min(player.goals / 30 * 100, 100) },
    { stat: "Assists", value: Math.min(player.assists / 15 * 100, 100) },
    { stat: "Rating", value: (player.rating / 10) * 100 },
    { stat: "Pass Acc", value: player.passAccuracy },
    { stat: "Price", value: (player.price / 14) * 100 },
  ];

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
        Performance Analytics
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
          mb: 3,
        }}
      >
        {/* Season goals/assists line chart */}
        <Box
          sx={{
            p: 2,
            borderRadius: 3,
            background: "rgba(17,24,39,0.6)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600, color: "text.secondary" }}>
            Goals & Assists by Season
          </Typography>
          <ResponsiveContainer width="100%" height={chartH}>
            <LineChart data={seasonStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="season" tick={{ fill: "#8892a4", fontSize: 11 }} />
              <YAxis tick={{ fill: "#8892a4", fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  background: "#1a2235",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Line type="monotone" dataKey="goals" stroke="#00e676" strokeWidth={2.5} dot={{ r: 4, fill: "#00e676" }} />
              <Line type="monotone" dataKey="assists" stroke="#448aff" strokeWidth={2.5} dot={{ r: 4, fill: "#448aff" }} />
            </LineChart>
          </ResponsiveContainer>
        </Box>

        {/* Radar chart */}
        <Box
          sx={{
            p: 2,
            borderRadius: 3,
            background: "rgba(17,24,39,0.6)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600, color: "text.secondary" }}>
            Player Attributes
          </Typography>
          <ResponsiveContainer width="100%" height={chartH}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="stat" tick={{ fill: "#8892a4", fontSize: 11 }} />
              <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
              <Radar
                dataKey="value"
                stroke="#00e676"
                fill="#00e676"
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </Box>
      </Box>

      {/* Rating trend + appearances bar chart */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
        }}
      >
        <Box
          sx={{
            p: 2,
            borderRadius: 3,
            background: "rgba(17,24,39,0.6)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600, color: "text.secondary" }}>
            Rating Trend
          </Typography>
          <ResponsiveContainer width="100%" height={chartH}>
            <LineChart data={seasonStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="season" tick={{ fill: "#8892a4", fontSize: 11 }} />
              <YAxis domain={[6, 10]} tick={{ fill: "#8892a4", fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  background: "#1a2235",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Line type="monotone" dataKey="rating" stroke="#ffab40" strokeWidth={2.5} dot={{ r: 4, fill: "#ffab40" }} />
            </LineChart>
          </ResponsiveContainer>
        </Box>

        <Box
          sx={{
            p: 2,
            borderRadius: 3,
            background: "rgba(17,24,39,0.6)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600, color: "text.secondary" }}>
            Appearances by Season
          </Typography>
          <ResponsiveContainer width="100%" height={chartH}>
            <BarChart data={seasonStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="season" tick={{ fill: "#8892a4", fontSize: 11 }} />
              <YAxis tick={{ fill: "#8892a4", fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  background: "#1a2235",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Bar dataKey="appearances" fill="#448aff" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </Box>
    </Box>
  );
}
