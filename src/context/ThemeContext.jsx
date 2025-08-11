import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

const COLOR_OPTIONS = [
  { name: 'Azul', value: 'blue', color: '#1e40af' },
  { name: 'Rojo', value: 'red', color: '#dc2626' },
  { name: 'Verde', value: 'green', color: '#10b981' },
];

const COLOR_MAP = {
  blue: {
    '--primary-color': '#1e40af',
    '--secondary-color': '#3b82f6',
    '--primary-blue': '#1e40af',
    '--secondary-blue': '#3b82f6',
    '--dark-blue': '#1e3a8a',
    '--light-blue': '#dbeafe',
    '--accent-green': '#10b981',
  },
  red: {
    '--primary-color': '#dc2626',
    '--secondary-color': '#f87171',
    '--primary-blue': '#dc2626',
    '--secondary-blue': '#f87171',
    '--dark-blue': '#991b1b',
    '--light-blue': '#fecaca',
    '--accent-green': '#dc2626',
  },
  green: {
    '--primary-color': '#10b981',
    '--secondary-color': '#34d399',
    '--primary-blue': '#10b981',
    '--secondary-blue': '#34d399',
    '--dark-blue': '#047857',
    '--light-blue': '#d1fae5',
    '--accent-green': '#10b981',
  },
};

export const ThemeProvider = ({ children }) => {
  // Tema oscuro por defecto; respeta preferencia previa en localStorage
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [primaryColor, setPrimaryColor] = useState('blue');

  // Cargar preferencias de localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const savedColor = localStorage.getItem('primaryColor');
    if (savedTheme) setTheme(savedTheme);
    if (savedColor) setPrimaryColor(savedColor);
  }, []);

  // Aplicar tema y colores al documento
  useEffect(() => {
    const root = document.documentElement;
    
    // Aplicar tema
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Aplicar colores primarios
    const colorVars = COLOR_MAP[primaryColor] || COLOR_MAP.blue;
    Object.entries(colorVars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    localStorage.setItem('primaryColor', primaryColor);
  }, [theme, primaryColor]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  const changePrimaryColor = (color) => setPrimaryColor(color);

  // Función helper para obtener clases dinámicas
  const getThemeClass = (baseClass) => {
    return `${baseClass} ${baseClass}--${theme}`;
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        primaryColor,
        changePrimaryColor,
        colorOptions: COLOR_OPTIONS,
        getThemeClass,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe ser usado dentro de un ThemeProvider');
  }
  return context;
};
