import { Box, Tooltip } from "@mui/material";
import type { FormResult } from "../../types/player";
import { motion } from "framer-motion";

const COLORS: Record<FormResult, string> = {
  W: "#00e676",
  D: "#ffab40",
  L: "#ff5252",
};

const LABELS: Record<FormResult, string> = {
  W: "Win",
  D: "Draw",
  L: "Loss",
};

export default function FormIndicator({ form }: { form: FormResult[] }) {
  return (
    <Box sx={{ display: "flex", gap: 0.75 }}>
      {form.map((r, i) => (
        <Tooltip key={i} title={LABELS[r]} arrow>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 400 }}
          >
            <Box
              sx={{
                width: 28,
                height: 28,
                borderRadius: 1.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.7rem",
                fontWeight: 800,
                color: "#fff",
                background: COLORS[r],
                boxShadow: `0 2px 8px ${COLORS[r]}44`,
                cursor: "default",
              }}
            >
              {r}
            </Box>
          </motion.div>
        </Tooltip>
      ))}
    </Box>
  );
}
