import React, { createContext, useState, useContext, useEffect } from 'react';

// Create a global context for managing the application's visual theme
const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Check local storage for an existing theme preference, defaulting to the custom 'cyber-dark'
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'cyber-dark');

  // Toggle function between Cyberpunk Neon and Minimal Stark setups
  const toggleTheme = () => {
    const nextTheme = theme === 'cyber-dark' ? 'minimal-light' : 'cyber-dark';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  };

  // Keep the root HTML class attributes synchronized to allow Tailwind theme targets to respond
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('cyber-dark', 'minimal-light');
    root.classList.add(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to quickly access theme state inside downstream UI modules
export const useTheme = () => useContext(ThemeContext);