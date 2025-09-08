import React, { createContext, useContext } from 'react';

export type AppType = 'dashboard' | 'email' | 'docs' | 'sheets' | 'drive' | 'calendar' | 'meet' | 'admin';

interface AppContextType {
  currentApp: AppType;
  setCurrentApp: (app: AppType) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children, value }: { children: React.ReactNode; value: AppContextType }) => {
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};