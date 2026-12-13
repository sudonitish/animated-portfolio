'use client';

import { useCallback, useState, useEffect } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { handleTerminalCommand } from '@/data/terminal/terminal-commands';
import Terminal from '@/components/features/Terminal';
import Hero from '@/components/features/Hero';
import FloatingNav from '@/components/features/FloatingNav';
import Contact from '@/components/features/Contact';
import Projects from '@/components/features/Projects';
import Skills from '@/components/features/Skills';
import About from '@/components/features/About';
import Achievements from '@/components/features/ProfessionalWork';
import dynamic from 'next/dynamic';

const Matrix = dynamic(() => import('@/components/backgrounds/Matrix'), { ssr: false });
const ParticleBackground = dynamic(() => import('@/components/backgrounds/ParticleBackground'), { ssr: false });
const ObsidianBackground = dynamic(() => import('@/components/backgrounds/ObsidianBackground'), { ssr: false });
const WaveBackground = dynamic(() => import('@/components/backgrounds/WaveBackground'), { ssr: false });
const NeonDreamBackground = dynamic(() => import('@/components/backgrounds/NeonDreamBackground'), { ssr: false });
const OrbsBackground = dynamic(() => import('@/components/backgrounds/OrbsBackground'), { ssr: false });
const SunsetGlowBackground = dynamic(() => import('@/components/backgrounds/SunsetGlowBackground'), { ssr: false });
const ArcticFrostBackground = dynamic(() => import('@/components/backgrounds/ArcticFrostBackground'), { ssr: false });
const GridBackground = dynamic(() => import('@/components/backgrounds/GridBackground'), { ssr: false });
const LightMinimalistBackground = dynamic(() => import('@/components/backgrounds/LightMinimalistBackground'), { ssr: false });
const LightWarmBackground = dynamic(() => import('@/components/backgrounds/LightWarmBackground'), { ssr: false });
const LightCoolBackground = dynamic(() => import('@/components/backgrounds/LightCoolBackground'), { ssr: false });

export default function Portfolio() {
    const { currentTheme, setTheme } = useTheme();
    const [terminalVisible, setTerminalVisible] = useState(false);
    const [activeBackground, setActiveBackground] = useState(currentTheme.backgroundId);

    const backgrounds = [
        ParticleBackground,
        Matrix,
        ObsidianBackground,
        WaveBackground,        // 3
        NeonDreamBackground,   // 4
        OrbsBackground,        // 5
        SunsetGlowBackground,  // 6
        ArcticFrostBackground, // 7
        GridBackground,        // 8
        LightMinimalistBackground, // 9
        LightWarmBackground,   // 10
        LightCoolBackground,   // 11
    ];

    const ActiveComponent = backgrounds[activeBackground];

    const handleCommand = useCallback((command: string) => {
        const output = handleTerminalCommand(command);
        if (command.toLowerCase() === 'exit') {
            setTerminalVisible(false);
        }
        return output;
    }, []);

    useEffect(() => {
        const handleToggleTerminal = () => setTerminalVisible(prev => !prev);
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey && e.key === '`') {
                e.preventDefault();
                setTerminalVisible(prev => !prev);
            }
        };
        const handleBackgroundChange = (e: CustomEvent) => {
            setActiveBackground(e.detail);
        };
        const handleThemeChange = (e: CustomEvent) => {
            // Theme changes also include background change
            setActiveBackground(e.detail.backgroundId);
        };
        const handleTerminalThemeChange = (e: CustomEvent) => {
            // Terminal theme change - use ThemeContext
            setTheme(e.detail);
        };

        document.addEventListener('toggleTerminal', handleToggleTerminal);
        document.addEventListener('keydown', handleKeyDown);
        window.addEventListener('backgroundChange', handleBackgroundChange as EventListener);
        window.addEventListener('themeChange', handleThemeChange as EventListener);
        window.addEventListener('terminalThemeChange', handleTerminalThemeChange as EventListener);

        return () => {
            document.removeEventListener('toggleTerminal', handleToggleTerminal);
            document.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('backgroundChange', handleBackgroundChange as EventListener);
            window.removeEventListener('themeChange', handleThemeChange as EventListener);
            window.removeEventListener('terminalThemeChange', handleTerminalThemeChange as EventListener);
        };
    }, [setTheme]);


    return (
        <main className="min-h-screen relative text-theme-foreground overflow-x-hidden">
            {/* Background fallback layer - visible while canvas loads */}
            <div
                className="fixed inset-0 pointer-events-none"
                style={{
                    backgroundColor: 'var(--color-background)',
                    transition: 'background-color 0.3s ease',
                    zIndex: -20
                }}
            />

            {/* Canvas background layer */}
            <div
                key={activeBackground}
                className="absolute inset-0"
                style={{ zIndex: -10 }}
            >
                <ActiveComponent />
            </div>
            <FloatingNav terminalVisible={terminalVisible} />

            {!terminalVisible ? (
                <div>

                    <div>
                        <Hero />
                    </div>
                    <div>
                        <About />
                    </div>
                    <div>
                        <Achievements />
                    </div>
                    <div>
                        <Skills />
                    </div>
                    <div>
                        <Projects />
                    </div>
                    <div>
                        <Contact />
                    </div>
                </div>
            ) : (
                <Terminal key="terminal" onCommand={handleCommand} isVisible={true} />
            )}

        </main>
    );
}