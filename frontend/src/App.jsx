import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import PlayerDashboard from "./pages/player/PlayerDashboard";
import Profile from "./pages/player/Profile";
import Evaluation from "./pages/player/Evaluation";
import TrialStatus from "./pages/player/TrialStatus";
import Announcements from "./pages/player/Announcements";

import AdminDashboard from "./pages/admin/AdminDashboard";
import Players from "./pages/admin/Players";
import PlayerReview from "./pages/admin/PlayerReview";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Player */}
        <Route path="/player" element={<PlayerDashboard />} />
        <Route path="/player/profile" element={<Profile />} />
        <Route path="/player/evaluation" element={<Evaluation />} />
        <Route path="/player/trial-status" element={<TrialStatus />} />
        <Route path="/player/announcements" element={<Announcements />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/players" element={<Players />} />
        <Route path="/admin/player-review" element={<PlayerReview />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;