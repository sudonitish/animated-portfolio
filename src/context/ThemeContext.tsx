'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { THEMES, DEFAULT_THEME, type Theme } from '@/data/config/themes';

interface ThemeContextType {
    currentTheme: Theme;
    themeName: string;
    setTheme: (themeName: string) => void;
    availableThemes: string[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [themeName, setThemeName] = useState(DEFAULT_THEME);

    const applyTheme = React.useCallback((name: string) => {
        if (typeof document === 'undefined') return;
        const theme = THEMES[name];
        if (!theme) return;

        requestAnimationFrame(() => {
            const root = document.documentElement;
            Object.entries(theme.colors).forEach(([key, value]) => {
                root.style.setProperty(`--color-${key}`, value);
                const rgb = hexToRgb(value);
                if (rgb) {
                    root.style.setProperty(`--color-${key}-rgb`, rgb);
                }
            });

            if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('themeChange', { detail: { themeName: name, backgroundId: theme.backgroundId } }));
            }
        });
    }, []);

    // Load saved theme from localStorage on mount
    useEffect(() => {
        const savedTheme = localStorage.getItem('portfolio-theme');
        if (savedTheme && THEMES[savedTheme]) {
            setThemeName(savedTheme);
            applyTheme(savedTheme);
        } else {
            applyTheme(DEFAULT_THEME);
        }
    }, [applyTheme]);

    const hexToRgb = (hex: string) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : null;
    };

    const handleSetTheme = (name: string) => {
        if (THEMES[name]) {
            setThemeName(name);
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem('portfolio-theme', name);
            }
            applyTheme(name);
        }
    };

    const currentTheme = THEMES[themeName] || THEMES[DEFAULT_THEME];

    return (
        <ThemeContext.Provider value={{ currentTheme, themeName, setTheme: handleSetTheme, availableThemes: Object.keys(THEMES) }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
