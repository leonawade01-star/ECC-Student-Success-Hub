/**
 * File: ThemeContext.js
 * Author(s): Leona Wade
 * Contribution: Manages global Dark/Light theme using Context API and AsyncStorage.
 */

import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const saved = await AsyncStorage.getItem('eccTheme');
        if (saved !== null) {
          setDarkMode(JSON.parse(saved));
        }
      } catch (error) {
        console.log('Error loading theme');
      }
    };
    loadTheme();
  }, []);

  const toggleDarkMode = async (newValue) => {
    try {
      setDarkMode(newValue);
      await AsyncStorage.setItem('eccTheme', JSON.stringify(newValue));
    } catch (error) {
      console.log('Error saving theme');
    }
  };

  const colors = darkMode
    ? {
        background: '#121212',
        card: '#1E1E1E',
        text: '#FFFFFF',
        subtext: '#B0B0B0',
        primary: '#4DA8DA',
        border: '#333333',
        danger: '#CF6679',
        success: '#81C784',
      }
    : {
        background: '#F5F7FA',
        card: '#FFFFFF',
        text: '#1A1A1A',
        subtext: '#555555',
        primary: '#004A99',
        border: '#DDDDDD',
        danger: '#DC2626',
        success: '#198754',
      };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}
