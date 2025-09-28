import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import SettingsPage from "@/pages/SettingsPage";
import NotificationsPage from "@/pages/NotificationsPage";
import HelpPage from "@/pages/HelpPage";
import AboutPage from "@/pages/AboutPage";
import UsageRecordsPage from "@/pages/UsageRecordsPage";
import FaultRepairRecordsPage from "@/pages/FaultRepairRecordsPage";
import VerificationRecordsPage from "@/pages/VerificationRecordsPage";
import { useState } from "react";
import { AuthContext } from '@/contexts/authContext';
import { Empty } from "@/components/Empty";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, logout }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/usage-records" element={<UsageRecordsPage />} />
        <Route path="/fault-repair-records" element={<FaultRepairRecordsPage />} />
        <Route path="/verification-records" element={<VerificationRecordsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<Empty />} />
      </Routes>
    </AuthContext.Provider>
  );
}
