import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppTheme } from '../types';

interface ThemeContextType {
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  toggleTheme: () => void;
  isWarrior: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<AppTheme>('professional');

  const setTheme = (newTheme: AppTheme) => {
    setThemeState(newTheme);
    if (newTheme === 'warrior') {
      document.documentElement.classList.add('warrior-theme');
    } else {
      document.documentElement.classList.remove('warrior-theme');
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'professional' ? 'warrior' : 'professional');
  };

  useEffect(() => {
    setTheme('professional');
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, isWarrior: theme === 'warrior' }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
