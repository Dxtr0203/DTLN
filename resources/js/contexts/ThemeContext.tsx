import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface ThemeContextType {
  isDarkMode: boolean;
  setIsDarkMode: (isDark: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Debounce para evitar múltiples actualizaciones a localStorage
const debounce = (fn: Function, delay: number) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDarkMode, setIsDarkModeState] = useState(true);

  // Cargar preferencia del localStorage
  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) {
      setIsDarkModeState(JSON.parse(saved));
    }
  }, []);

  // Debounce para guardar en localStorage - evita múltiples writes
  const debouncedSave = useCallback(
    debounce((value: boolean) => {
      localStorage.setItem('darkMode', JSON.stringify(value));
    }, 300),
    []
  );

  // Función para actualizar tema
  const setIsDarkMode = useCallback((value: boolean) => {
    setIsDarkModeState(value);
    debouncedSave(value);
  }, [debouncedSave]);

  return (
    <ThemeContext.Provider value={{ isDarkMode, setIsDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme debe ser usado dentro de ThemeProvider');
  }
  return context;
}
