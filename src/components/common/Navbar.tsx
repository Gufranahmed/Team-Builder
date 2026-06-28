import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  useScrollTrigger,
  Slide,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";

function HideOnScroll({ children }: { children: React.ReactElement }) {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Build Team", to: "/builder" },
  { label: "Players", to: "/players" },
  { label: "Animations", to: "/animations" },
];

export default function Navbar() {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <HideOnScroll>
        <AppBar
          position="fixed"
          elevation={0}
          sx={{
            background: "rgba(10,14,23,0.85)",
            backdropFilter: "blur(16px)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <Container maxWidth="lg">
            <Toolbar disableGutters sx={{ gap: 1 }}>
              <SportsSoccerIcon
                sx={{
                  color: "primary.main",
                  fontSize: 32,
                  mr: 1,
                  filter: "drop-shadow(0 0 6px rgba(0,230,118,0.4))",
                }}
              />
              <Typography
                variant="h6"
                component={Link}
                to="/"
                sx={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 800,
                  background: "linear-gradient(135deg, #00e676, #448aff)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  textDecoration: "none",
                  mr: 4,
                  fontSize: "1.4rem",
                }}
              >
                TeamBuilder
              </Typography>

              {/* Desktop nav */}
              <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1, flexGrow: 1 }}>
                {NAV_LINKS.map((link) => (
                  <Button
                    key={link.to}
                    component={Link}
                    to={link.to}
                    sx={{
                      color: location.pathname === link.to ? "primary.main" : "text.secondary",
                      fontWeight: location.pathname === link.to ? 700 : 500,
                      position: "relative",
                      "&::after": location.pathname === link.to
                        ? {
                            content: '""',
                            position: "absolute",
                            bottom: 4,
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: 20,
                            height: 2,
                            borderRadius: 1,
                            background: "primary.main",
                          }
                        : {},
                    }}
                  >
                    {link.label}
                  </Button>
                ))}
              </Box>

              <Box sx={{ flexGrow: 1, display: { xs: "block", md: "none" } }} />

              {/* CTA */}
              <Button
                variant="contained"
                component={Link}
                to="/builder"
                sx={{ display: { xs: "none", md: "flex" } }}
              >
                Start Building
              </Button>

              {/* Mobile menu */}
              <IconButton
                sx={{ display: { xs: "flex", md: "none" }, color: "text.primary" }}
                onClick={() => setDrawerOpen(true)}
              >
                <MenuIcon />
              </IconButton>
            </Toolbar>
          </Container>
        </AppBar>
      </HideOnScroll>
      <Toolbar />

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 260,
            background: "#111827",
            borderLeft: "1px solid rgba(255,255,255,0.06)",
          },
        }}
      >
        <List sx={{ mt: 2 }}>
          {NAV_LINKS.map((link) => (
            <ListItemButton
              key={link.to}
              component={Link}
              to={link.to}
              selected={location.pathname === link.to}
              onClick={() => setDrawerOpen(false)}
            >
              <ListItemText primary={link.label} />
            </ListItemButton>
          ))}
          <Box sx={{ px: 2, mt: 2 }}>
            <Button
              variant="contained"
              fullWidth
              component={Link}
              to="/builder"
              onClick={() => setDrawerOpen(false)}
            >
              Start Building
            </Button>
          </Box>
        </List>
      </Drawer>
    </>
  );
}
