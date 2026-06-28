import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import LandingPage from "./features/landing/LandingPage";
import FantasyPage from "./features/fantasy/FantasyPage";
import PlayersPage from "./features/player/PlayersPage";
import PlayerDetailPage from "./features/player/PlayerDetailPage";
import FormationEditorPage from "./features/formation/FormationEditorPage";
import SavedAnimationsPage from "./features/formation/SavedAnimationsPage";

const HIDE_NAVBAR_PATHS = ["/formation-editor"];

export default function App() {
  const { pathname } = useLocation();
  const hideNavbar = HIDE_NAVBAR_PATHS.some((p) => pathname.startsWith(p));
  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/builder" element={<FantasyPage />} />
        <Route path="/players" element={<PlayersPage />} />
        <Route path="/player/:id" element={<PlayerDetailPage />} />
        <Route path="/formation-editor" element={<FormationEditorPage />} />
        <Route path="/animations" element={<SavedAnimationsPage />} />
      </Routes>
    </>
  );
}
