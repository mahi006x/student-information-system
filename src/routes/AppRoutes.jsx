import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Students from "../pages/Students";
import Attendance from "../pages/Attendance";
import Results from "../pages/Results";
import Placements from "../pages/Placements";
import Faculty from "../pages/Faculty";
import Profile from "../pages/Profile";
import Settings from "../pages/Settings";
import Login from "../pages/Login";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/students" element={<Students />} />
      <Route path="/attendance" element={<Attendance />} />
      <Route path="/results" element={<Results />} />
      <Route path="/placements" element={<Placements />} />
      <Route path="/faculty" element={<Faculty />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}