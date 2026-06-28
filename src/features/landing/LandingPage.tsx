import { Box, Container, Typography, Button, Stack, Card, CardContent, Avatar, Rating } from "@mui/material";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import GroupsIcon from "@mui/icons-material/Groups";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import TuneIcon from "@mui/icons-material/Tune";
import BarChartIcon from "@mui/icons-material/BarChart";
import ShieldIcon from "@mui/icons-material/Shield";
import BoltIcon from "@mui/icons-material/Bolt";
import PersonSearchIcon from "@mui/icons-material/PersonSearch";
import BuildIcon from "@mui/icons-material/Build";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import AnimatedSection from "../../components/common/AnimatedSection";
import { LazyHeroBall } from "../../components/3d";

const FEATURES = [
  { icon: <GroupsIcon sx={{ fontSize: 40 }} />, title: "24+ Elite Players", desc: "Hand-picked squad of football's finest across every position." },
  { icon: <AutoAwesomeIcon sx={{ fontSize: 40 }} />, title: "Auto-Build AI", desc: "One-click optimal squad generation based on stats and budget." },
  { icon: <TuneIcon sx={{ fontSize: 40 }} />, title: "Smart Filters", desc: "Filter by position, search by name, sort by what matters." },
  { icon: <BarChartIcon sx={{ fontSize: 40 }} />, title: "Deep Analytics", desc: "Charts, radar graphs, and season-by-season performance data." },
  { icon: <ShieldIcon sx={{ fontSize: 40 }} />, title: "Position Rules", desc: "Enforced formation constraints keep your team balanced." },
  { icon: <BoltIcon sx={{ fontSize: 40 }} />, title: "Smooth Animations", desc: "Framer Motion powered interactions throughout the experience." },
];

const HOW_IT_WORKS = [
  { icon: <PersonSearchIcon sx={{ fontSize: 36 }} />, step: "01", title: "Browse Players", desc: "Explore 24+ elite players with detailed stats, form, and career data." },
  { icon: <BuildIcon sx={{ fontSize: 36 }} />, step: "02", title: "Build Your Squad", desc: "Add players by position within budget. Or let AI auto-generate your dream XI." },
  { icon: <EmojiEventsIcon sx={{ fontSize: 36 }} />, step: "03", title: "Analyze & Optimize", desc: "Review performance charts, compare players, and refine your team." },
];

const SHOWCASE_PLAYERS = [
  { name: "Haaland", team: "Man City", pos: "FWD", rating: 9.2, goals: 27 },
  { name: "De Bruyne", team: "Man City", pos: "MID", rating: 9.0, goals: 7 },
  { name: "Mbappé", team: "Real Madrid", pos: "FWD", rating: 9.1, goals: 22 },
  { name: "Salah", team: "Liverpool", pos: "FWD", rating: 9.0, goals: 19 },
  { name: "Bellingham", team: "Real Madrid", pos: "MID", rating: 8.9, goals: 12 },
];

const TESTIMONIALS = [
  { name: "Alex R.", role: "Fantasy League Champion", text: "The auto-build feature is incredible. Built a winning squad in seconds that I'd spent hours trying to figure out manually.", rating: 5 },
  { name: "Priya M.", role: "Football Analyst", text: "The player profiles are deeper than most paid platforms. The season-by-season charts are exactly what I needed.", rating: 5 },
  { name: "James T.", role: "Casual Fan", text: "Beautiful UI and so easy to use. I love the pitch formation view — makes it feel like a real football manager game.", rating: 4 },
];

const containerV = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const itemV = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function LandingPage() {
  return (
    <Box sx={{ overflow: "hidden" }}>
      {/* ═══ HERO ═══ */}
      <Box
        sx={{
          position: "relative",
          minHeight: "94vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          px: 2,
        }}
      >
        {/* 3D Soccer Ball Scene */}
        <LazyHeroBall />

        <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
          <Box sx={{ height: 40 }} />

          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "2.8rem", sm: "3.8rem", md: "5rem" },
                lineHeight: 1.05,
                mb: 3,
                background: "linear-gradient(135deg, #ffffff 0%, #00e676 50%, #448aff 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Build Your
              <br />
              Dream Squad
            </Typography>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
            <Typography variant="h6" sx={{ color: "text.secondary", maxWidth: 560, mx: "auto", mb: 5, fontWeight: 400, lineHeight: 1.6, fontSize: { xs: "1rem", md: "1.15rem" } }}>
              Assemble the ultimate fantasy football team with real player stats, deep analytics, smart budget management, and AI-powered squad generation.
            </Typography>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Button variant="contained" size="large" component={Link} to="/builder" sx={{ px: 5, py: 1.5, fontSize: "1.05rem", boxShadow: "0 0 32px rgba(0,230,118,0.3)" }}>
                  Start Building
                </Button>
              </motion.div>
              <Button variant="outlined" size="large" href="#features" sx={{ px: 5, py: 1.5, fontSize: "1.05rem", borderColor: "rgba(255,255,255,0.15)", color: "text.primary", "&:hover": { borderColor: "primary.main", background: "rgba(0,230,118,0.05)" } }}>
                Explore Features
              </Button>
            </Stack>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 0.5, duration: 0.6 }}>
            <Stack direction="row" spacing={{ xs: 3, md: 6 }} justifyContent="center" sx={{ mt: 8 }}>
              {[
                { value: "24+", label: "Players" },
                { value: "4", label: "Positions" },
                { value: "£100M", label: "Budget" },
                { value: "11", label: "Squad Slots" },
              ].map((s) => (
                <Box key={s.label} textAlign="center">
                  <Typography variant="h4" sx={{ fontWeight: 800, color: "primary.main", fontSize: { xs: "1.5rem", md: "2rem" } }}>
                    {s.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.8rem" }}>
                    {s.label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </motion.div>
        </Container>

        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)" }}
        >
          <Box sx={{ width: 24, height: 40, borderRadius: 12, border: "2px solid rgba(255,255,255,0.2)", display: "flex", justifyContent: "center", pt: 1 }}>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <Box sx={{ width: 4, height: 10, borderRadius: 2, background: "#00e676" }} />
            </motion.div>
          </Box>
        </motion.div>
      </Box>

      {/* ═══ FEATURES ═══ */}
      <Box id="features" sx={{ py: { xs: 8, md: 12 }, px: 2 }}>
        <Container maxWidth="lg">
          <AnimatedSection>
            <Typography variant="h3" textAlign="center" sx={{ mb: 2, fontSize: { xs: "2rem", md: "2.5rem" } }}>
              Everything You Need
            </Typography>
            <Typography textAlign="center" sx={{ color: "text.secondary", mb: 8, maxWidth: 500, mx: "auto" }}>
              A complete toolkit for crafting your perfect fantasy football squad.
            </Typography>
          </AnimatedSection>

          <motion.div variants={containerV} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" }, gap: 3 }}>
              {FEATURES.map((f, i) => (
                <motion.div key={i} variants={itemV}>
                  <Card sx={{ p: 1, height: "100%", cursor: "default", "&:hover": { transform: "translateY(-6px)", boxShadow: "0 12px 40px rgba(0,230,118,0.08)", borderColor: "rgba(0,230,118,0.2)" } }}>
                    <CardContent sx={{ textAlign: "center", py: 4 }}>
                      <Box sx={{ color: "primary.main", mb: 2 }}>{f.icon}</Box>
                      <Typography variant="h6" sx={{ mb: 1 }}>{f.title}</Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6 }}>{f.desc}</Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* ═══ HOW IT WORKS ═══ */}
      <Box sx={{ py: { xs: 8, md: 12 }, px: 2, background: "linear-gradient(180deg, transparent, rgba(68,138,255,0.02), transparent)" }}>
        <Container maxWidth="lg">
          <AnimatedSection>
            <Typography variant="h3" textAlign="center" sx={{ mb: 2, fontSize: { xs: "2rem", md: "2.5rem" } }}>
              How It Works
            </Typography>
            <Typography textAlign="center" sx={{ color: "text.secondary", mb: 8, maxWidth: 500, mx: "auto" }}>
              Three simple steps to your dream team.
            </Typography>
          </AnimatedSection>

          <motion.div variants={containerV} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" }, gap: 4 }}>
              {HOW_IT_WORKS.map((step, i) => (
                <motion.div key={i} variants={itemV}>
                  <Box sx={{ textAlign: "center", position: "relative" }}>
                    <Box sx={{ display: "inline-flex", p: 2.5, borderRadius: 4, background: "rgba(0,230,118,0.06)", border: "1px solid rgba(0,230,118,0.12)", mb: 3, position: "relative" }}>
                      <Box sx={{ color: "primary.main" }}>{step.icon}</Box>
                      <Typography sx={{ position: "absolute", top: -10, right: -10, width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg, #00e676, #00c853)", color: "#0a0e17", fontWeight: 800, fontSize: "0.75rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {step.step}
                      </Typography>
                    </Box>
                    <Typography variant="h6" sx={{ mb: 1 }}>{step.title}</Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6, maxWidth: 280, mx: "auto" }}>{step.desc}</Typography>
                  </Box>
                </motion.div>
              ))}
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* ═══ PLAYER SHOWCASE ═══ */}
      <Box sx={{ py: { xs: 8, md: 12 }, px: 2 }}>
        <Container maxWidth="lg">
          <AnimatedSection>
            <Typography variant="h3" textAlign="center" sx={{ mb: 2, fontSize: { xs: "2rem", md: "2.5rem" } }}>
              Featured Players
            </Typography>
            <Typography textAlign="center" sx={{ color: "text.secondary", mb: 8, maxWidth: 500, mx: "auto" }}>
              A glimpse at the world-class talent in your squad pool.
            </Typography>
          </AnimatedSection>

          <Box sx={{ display: "flex", gap: 2.5, overflowX: "auto", pb: 2, scrollSnapType: "x mandatory", "&::-webkit-scrollbar": { height: 6 }, "&::-webkit-scrollbar-thumb": { background: "#1e3a5f", borderRadius: 3 } }}>
            {SHOWCASE_PLAYERS.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8, scale: 1.03 }}
                style={{ scrollSnapAlign: "start", flexShrink: 0 }}
              >
                <Card sx={{ width: 200, p: 2, textAlign: "center", cursor: "pointer", "&:hover": { borderColor: "rgba(0,230,118,0.3)", boxShadow: "0 8px 32px rgba(0,230,118,0.1)" } }}>
                  <Avatar
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(p.name)}&background=111827&color=00e676&size=128&bold=true&font-size=0.36`}
                    sx={{ width: 64, height: 64, mx: "auto", mb: 1.5, border: "2px solid rgba(0,230,118,0.3)" }}
                  />
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, fontSize: "0.95rem" }}>{p.name}</Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>{p.team} &middot; {p.pos}</Typography>
                  <Stack direction="row" justifyContent="center" spacing={2} sx={{ mt: 1.5 }}>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 800, color: "#00e676" }}>{p.goals}</Typography>
                      <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.6rem" }}>Goals</Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 800, color: "#ffab40" }}>{p.rating}</Typography>
                      <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.6rem" }}>Rating</Typography>
                    </Box>
                  </Stack>
                </Card>
              </motion.div>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ═══ TESTIMONIALS ═══ */}
      <Box sx={{ py: { xs: 8, md: 12 }, px: 2, background: "linear-gradient(180deg, transparent, rgba(0,230,118,0.02), transparent)" }}>
        <Container maxWidth="lg">
          <AnimatedSection>
            <Typography variant="h3" textAlign="center" sx={{ mb: 2, fontSize: { xs: "2rem", md: "2.5rem" } }}>
              What Users Say
            </Typography>
            <Typography textAlign="center" sx={{ color: "text.secondary", mb: 8, maxWidth: 500, mx: "auto" }}>
              Trusted by fantasy managers worldwide.
            </Typography>
          </AnimatedSection>

          <motion.div variants={containerV} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" }, gap: 3 }}>
              {TESTIMONIALS.map((t, i) => (
                <motion.div key={i} variants={itemV}>
                  <Card sx={{ p: 3, height: "100%", "&:hover": { transform: "translateY(-4px)", boxShadow: "0 8px 28px rgba(0,0,0,0.2)" } }}>
                    <Rating value={t.rating} readOnly size="small" sx={{ mb: 2, "& .MuiRating-iconFilled": { color: "#ffab40" } }} />
                    <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, mb: 3, fontStyle: "italic" }}>
                      &ldquo;{t.text}&rdquo;
                    </Typography>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Avatar sx={{ width: 36, height: 36, background: "linear-gradient(135deg, #00e676, #448aff)", fontSize: "0.8rem", fontWeight: 700 }}>
                        {t.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 700, fontSize: "0.82rem" }}>{t.name}</Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.68rem" }}>{t.role}</Typography>
                      </Box>
                    </Stack>
                  </Card>
                </motion.div>
              ))}
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* ═══ CTA ═══ */}
      <Box sx={{ py: { xs: 8, md: 10 }, textAlign: "center", px: 2, position: "relative" }}>
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
          style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,230,118,0.08) 0%, transparent 60%)", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}
        />
        <AnimatedSection>
          <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1 }}>
            <Typography variant="h3" sx={{ mb: 2, fontSize: { xs: "2rem", md: "2.5rem" } }}>
              Ready to Build?
            </Typography>
            <Typography sx={{ color: "text.secondary", mb: 4 }}>
              Jump in and start assembling the ultimate squad. No signup required.
            </Typography>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button variant="contained" size="large" component={Link} to="/builder" sx={{ px: 6, py: 1.5, fontSize: "1.1rem", boxShadow: "0 0 40px rgba(0,230,118,0.3)" }}>
                Launch Team Builder
              </Button>
            </motion.div>
          </Container>
        </AnimatedSection>
      </Box>

      {/* ═══ FOOTER ═══ */}
      <Box component="footer" sx={{ py: 4, textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          TeamBuilder &copy; {new Date().getFullYear()} — Built with React, MUI, Framer Motion &amp; passion for football.
        </Typography>
      </Box>
    </Box>
  );
}
