import React, { createContext, useState } from "react";

export const DashboardContext = createContext();

export const DashboardProvider = ({ children, initialView = "Mentorship" }) => {
  const [currentView, setCurrentView] = useState(initialView);
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <DashboardContext.Provider value={{ currentView, setCurrentView, selectedItem, setSelectedItem }}>
      {children}
    </DashboardContext.Provider>
  );
};