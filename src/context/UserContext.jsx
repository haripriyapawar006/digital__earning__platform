import React, { createContext, useContext, useState } from "react";

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within UserProvider");
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [points, setPoints] = useState(450);
  const [badges, setBadges] = useState(3);
  const [weeklyGoal, setWeeklyGoal] = useState({ completed: 7, total: 10 });
  const [progress, setProgress] = useState({
    Mathematics: 85,
    Science: 70,
    English: 92,
    "Social Studies": 65,
    Hindi: 78,
    "Computer Science": 55,
  });
  const [downloadedContent, setDownloadedContent] = useState([
    { id: 1, title: "Algebra Basics", subject: "Mathematics", type: "video", duration: "15 min", downloaded: true },
    { id: 2, title: "Chemical Reactions", subject: "Science", type: "pdf", size: "2.4 MB", downloaded: true },
    { id: 3, title: "Grammar Rules", subject: "English", type: "video", duration: "20 min", downloaded: true },
  ]);

  const updateProgress = (subject, value) => {
    setProgress((prev) => ({ ...prev, [subject]: value }));
  };

  const addPoints = (amount) => setPoints((prev) => prev + amount);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        points,
        setPoints,
        addPoints,
        badges,
        setBadges,
        weeklyGoal,
        setWeeklyGoal,
        progress,
        updateProgress,
        downloadedContent,
        setDownloadedContent,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
