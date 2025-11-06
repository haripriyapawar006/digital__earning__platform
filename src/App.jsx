import React, { useState } from "react";
import { UserProvider } from "./context/UserContext";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import LessonsPage from "./pages/LessonsPage";
import ProgressPage from "./pages/ProgressPage";
import OfflineContentPage from "./pages/OfflineContentPage";

const App = () => {
  const [page, setPage] = useState("landing");

  const renderPage = () => {
    switch (page) {
      case "landing": return <LandingPage onNavigate={setPage} />;
      case "login": return <LoginPage onNavigate={setPage} />;
      case "dashboard": return <Dashboard onNavigate={setPage} />;
      case "lessons": return <LessonsPage onNavigate={setPage} />;
      case "progress": return <ProgressPage onNavigate={setPage} />;
      case "offline": return <OfflineContentPage onNavigate={setPage} />;
      default: return <LandingPage onNavigate={setPage} />;
    }
  };

  return <UserProvider>{renderPage()}</UserProvider>;
};

export default App;
