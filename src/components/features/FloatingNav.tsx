'use client';

import { useState, useEffect, useRef } from 'react';
import { Briefcase, Code, Rocket, Mail, Palette, Atom, Waves, Gem, Zap, Sunset, Terminal, Snowflake, Box, Sun, Wind, Aperture, Grid3x3 } from 'lucide-react';
import GlassCard from '../tools/GlassCard';
import { useTheme } from '@/context/ThemeContext';
import { THEMES, THEME_CATEGORIES } from '@/data/config/themes';

export default function FloatingNav({ terminalVisible }: { terminalVisible: boolean }) {
  const [isVisible, setIsVisible] = useState(false);
  const [showThemeSwitcher, setShowThemeSwitcher] = useState(false);
  const { themeName, setTheme, availableThemes } = useTheme();
  const themePanelRef = useRef<HTMLDivElement>(null);
  const [activeBackground, setActiveBackground] = useState(() => {
    // Initialize from current theme on mount
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('portfolio-theme');
      if (savedTheme && THEMES[savedTheme]) {
        return THEMES[savedTheme].backgroundId;
      }
    }
    return 0;
  });

  /*
    Mapping MUST match 'backgroundId' in src/data/themes.ts:
    0: Particles
    1: Matrix
    2: Obsidian (Geometric)
    3: Waves
    4: Neon Dream
    5: Orbs
    6: Sunset Glow
    7: Arctic Frost
    8: Grid
    9: Minimalist
    10: Warm
    11: Cool
  */
  const backgrounds = [
    { name: "Dark Particles", icon: Atom, color: "from-blue-500 to-cyan-500" }, // 0
    { name: "Dark Matrix", icon: Terminal, color: "from-green-500 to-emerald-500" }, // 1
    { name: "Obsidian", icon: Gem, color: "from-purple-500 to-pink-500" }, // 2
    { name: "Dark Waves", icon: Waves, color: "from-orange-500 to-red-500" }, // 3
    { name: "Neon Dream", icon: Zap, color: "from-pink-500 to-purple-600" }, // 4
    { name: "Orbs", icon: Aperture, color: "from-blue-500 to-indigo-500" }, // 5
    { name: "Sunset Glow", icon: Sunset, color: "from-orange-500 to-red-600" }, // 6
    { name: "Arctic Frost", icon: Snowflake, color: "from-blue-400 to-cyan-500" }, // 7
    { name: "Grid", icon: Grid3x3, color: "from-teal-400 to-emerald-500" }, // 8
    { name: "Light Minimalist", icon: Box, color: "from-blue-300 to-blue-400" }, // 9
    { name: "Light Warm", icon: Sun, color: "from-amber-400 to-orange-400" }, // 10
    { name: "Light Cool", icon: Wind, color: "from-cyan-400 to-blue-400" }, // 11
  ];

  useEffect(() => {
    // Standard observer setup function
    let observer: IntersectionObserver | null = null;
    let intervalId: NodeJS.Timeout | null = null;

    if (terminalVisible) {
      // If terminal is visible, strictly hide nav and ensure no observer is running
      setIsVisible(false);
    } else {
      // Terminal closed - we need to observe the Hero section
      const checkAndAttach = () => {
        const heroSection = document.getElementById('hero');
        if (heroSection) {
          observer = new IntersectionObserver(
            ([entry]) => {
              // Show nav only if Hero is NOT intersecting (scrolled past)
              setIsVisible(!entry.isIntersecting);
            },
            { threshold: 0.1 }
          );
          observer.observe(heroSection);
          return true; // Attached
        }
        return false; // Not found yet
      };

      // Try attaching immediately
      if (!checkAndAttach()) {
        // If not found (e.g. remounting delay), poll briefly
        intervalId = setInterval(() => {
          if (checkAndAttach()) {
            if (intervalId) clearInterval(intervalId);
            intervalId = null;
          }
        }, 100);
      }
    }

    return () => {
      if (observer) observer.disconnect();
      if (intervalId) clearInterval(intervalId);
    };
  }, [terminalVisible]);

  const navItems = [
    { name: 'About', id: 'about', icon: Briefcase },
    { name: 'Achieve', id: 'achievements', icon: Gem },
    { name: 'Skills', id: 'skills', icon: Code },
    { name: 'Projects', id: 'projects', icon: Rocket },
    { name: 'Contact', id: 'contact', icon: Mail }
  ];

  // Pass background state to parent
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('backgroundChange', { detail: activeBackground }));
  }, [activeBackground]);

  // Close theme panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (themePanelRef.current && !themePanelRef.current.contains(event.target as Node)) {
        setShowThemeSwitcher(false);
      }
    };

    if (showThemeSwitcher) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showThemeSwitcher]);

  // Get theme color
  const getThemeColor = (name: string) => {
    const theme = THEMES[name];
    if (!theme) return "from-slate-500 to-slate-600";

    const accentColor = theme.colors.accent;
    // Return a Tailwind gradient based on accent color
    if (accentColor.includes("10b981") || accentColor.includes("2d6a4f")) return "from-green-500 to-emerald-500";
    if (accentColor.includes("0891b2")) return "from-cyan-500 to-blue-500";
    if (accentColor.includes("7c3aed")) return "from-purple-500 to-indigo-500";
    if (accentColor.includes("d97706")) return "from-amber-500 to-orange-500";
    if (accentColor.includes("ff00ff")) return "from-pink-500 to-purple-500";
    if (accentColor.includes("ff006e")) return "from-pink-500 to-yellow-500";
    if (accentColor.includes("ff6b35")) return "from-orange-500 to-red-500";
    if (accentColor.includes("0284c7")) return "from-blue-400 to-cyan-400";
    if (accentColor.includes("0369a1")) return "from-cyan-400 to-blue-400";
    if (accentColor.includes("3b82f6")) return "from-blue-400 to-cyan-400";
    if (accentColor.includes("f59e0b")) return "from-amber-400 to-orange-400";
    return "from-slate-500 to-slate-600";
  };

  return (
    <>
      {isVisible && !terminalVisible && (
        <div
          ref={themePanelRef}
          className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300"
        >
          <GlassCard className="p-2">
            <div className="flex gap-1 sm:gap-2 flex-nowrap justify-center w-full max-w-[95vw] overflow-x-auto md:overflow-visible no-scrollbar">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-2 py-2 sm:px-4 rounded-xl text-theme-subheading hover:text-theme-accent hover:bg-white/[0.05] transition-all text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2 justify-center hover:scale-105 active:scale-95"
                    aria-label={item.name}
                  >
                    <IconComponent size={16} />
                    <span className="hidden md:inline">{item.name}</span>
                  </button>
                );
              })}

              {/* Theme Switcher Button */}
              <button
                onClick={() => {
                  setShowThemeSwitcher(!showThemeSwitcher);
                }}
                className={`px-2 py-2 sm:px-4 rounded-xl transition-all text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2 justify-center hover:scale-105 active:scale-95 ${showThemeSwitcher ? 'text-theme-accent bg-white/10' : 'text-theme-subheading hover:text-theme-accent hover:bg-white/[0.05]'
                  }`}
                title="Change Theme"
                aria-label="Change Theme"
              >
                <Palette size={16} />
                <span className="hidden md:inline">Theme</span>
              </button>
            </div>

            {/* Theme Switcher */}
            {showThemeSwitcher && (
              <div
                className="mt-2 pt-2 border-t border-white/10 origin-top overflow-hidden transition-all duration-200"
              >
                <div className="max-h-[60vh] overflow-y-auto overflow-x-hidden pr-2 w-full space-y-3 scrollbar-thin">
                  {/* Dark Themes Group */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider px-2 py-1" style={{ color: 'var(--color-accent)' }}>Dark Themes</p>
                    <div className="flex flex-wrap md:grid md:grid-cols-2 gap-2">
                      {availableThemes.filter(name => THEME_CATEGORIES.dark.includes(name)).map((name) => {
                        const theme = THEMES[name];
                        const bgIcon = backgrounds[theme?.backgroundId || 0];
                        return (
                          <button
                            key={name}
                            onClick={() => {
                              setTheme(name);
                              setActiveBackground(theme?.backgroundId || 0);
                              setShowThemeSwitcher(false);
                            }}
                            className={`px-2 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2 hover:scale-105 active:scale-95 ${themeName === name
                              ? `bg-gradient-to-r ${getThemeColor(name)} text-white`
                              : "text-theme-bodyText hover:text-theme-foreground bg-white/5 hover:bg-white/10"
                              }`}
                            title={theme?.name || name}
                            aria-label={`Select ${theme?.name || name} Theme`}
                          >
                            {bgIcon?.icon && <bgIcon.icon size={14} />}
                            <span className="truncate hidden md:inline">{theme?.name || name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Light Themes Group */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider px-2 py-1" style={{ color: 'var(--color-accent)' }}>Light Themes</p>
                    <div className="flex flex-wrap md:grid md:grid-cols-2 gap-2">
                      {availableThemes.filter(name => THEME_CATEGORIES.light.includes(name)).map((name) => {
                        const theme = THEMES[name];
                        const bgIcon = backgrounds[theme?.backgroundId || 0];
                        return (
                          <button
                            key={name}
                            onClick={() => {
                              setTheme(name);
                              setActiveBackground(theme?.backgroundId || 0);
                              setShowThemeSwitcher(false);
                            }}
                            className={`px-2 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2 hover:scale-105 active:scale-95 ${themeName === name
                              ? `bg-gradient-to-r ${getThemeColor(name)} text-white`
                              : "text-theme-bodyText hover:text-theme-foreground bg-white/5 hover:bg-white/10"
                              }`}
                            title={theme?.name || name}
                            aria-label={`Select ${theme?.name || name} Theme`}
                          >
                            {bgIcon?.icon && <bgIcon.icon size={14} />}
                            <span className="truncate hidden md:inline">{theme?.name || name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </GlassCard>
        </div>
      )}
    </>
  );
}