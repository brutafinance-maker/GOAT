import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AppContextType {
  currentModule: string;
  setCurrentModule: (module: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  globalNotice: string | null;
  setGlobalNotice: (notice: string | null) => void;
  navigateTo: (module: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentModule, setCurrentModule] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [globalNotice, setGlobalNotice] = useState<string | null>(
    "Preparem-se para o Intermed 2026! Inscrições abertas em breve."
  );

  const navigateTo = (module: string) => {
    setCurrentModule(module);
    setSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const value = {
    currentModule,
    setCurrentModule,
    sidebarOpen,
    setSidebarOpen,
    theme,
    toggleTheme,
    globalNotice,
    setGlobalNotice,
    navigateTo,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
