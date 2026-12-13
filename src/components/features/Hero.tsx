'use client';

import { personalInfo } from '@/data/profile/personal-info';
import GlassCard from '../tools/GlassCard';
import { useState, useEffect, useRef } from 'react';
import { Download, Terminal, Rocket } from 'lucide-react';

export default function Hero() {
    const [displayedRemainder, setDisplayedRemainder] = useState('');
    const [isTypingComplete, setIsTypingComplete] = useState(false);
    const startedRef = useRef(false);

    useEffect(() => {
        // Avoid double-start in StrictMode/dev re-mounts
        if (startedRef.current) return;
        startedRef.current = true;

        const prefix = 'Full Stack Developer specializing in ';
        const remainder = personalInfo.title.replace(prefix, '');
        let index = 0;
        const startTyper = () => {
            const interval = setInterval(() => {
                if (index <= remainder.length) {
                    setDisplayedRemainder(remainder.slice(0, index));
                    index++;
                } else {
                    setIsTypingComplete(true);
                    clearInterval(interval);
                }
            }, 80);
            return interval;
        };

        // Delay typing start to sync with slide-up animation
        const timeoutId = setTimeout(() => {
            const intervalId = startTyper();
            // Cleanup interval if component unmounts after timeout but while typing
            return () => clearInterval(intervalId);
        }, 500);

        return () => clearTimeout(timeoutId);
    }, []);

    return (
        <div id="hero" className="min-h-screen w-full relative overflow-hidden flex items-center justify-center py-4 px-4 sm:px-6 lg:px-8" style={{ zIndex: 1 }}>
            <div className="max-w-6xl w-full space-y-6">
                <GlassCard className="p-8 sm:p-12 lg:p-16">
                    <div className="text-center space-y-3 sm:space-y-6">
                        <h1
                            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold"
                            style={{ color: 'var(--foreground)' }}
                        >
                            {personalInfo.name}
                        </h1>
                        <div
                            className="h-20 flex items-center justify-center max-w-3xl mx-auto"
                        >
                            <p className="text-lg sm:text-2xl md:text-3xl font-light text-center leading-tight">
                                <span style={{ color: 'var(--text-secondary)' }}>Full Stack Developer specializing in </span>
                                <span style={{ color: 'var(--text-primary)' }}>{displayedRemainder}</span>
                                {!isTypingComplete && <span style={{ color: 'var(--text-primary)' }}>|</span>}
                            </p>
                        </div>
                        <p
                            className="text-base md:text-lg text-theme-bodyText leading-relaxed max-w-2xl mx-auto"
                        >
                            {personalInfo.about}
                        </p>
                        <div
                            className="flex flex-wrap justify-center gap-4 pt-4"
                        >
                            <button
                                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                                className="px-8 py-4 font-medium rounded-lg transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
                                style={{
                                    color: 'var(--color-foreground)',
                                    borderWidth: '1px',
                                    borderColor: 'var(--color-accent)',
                                    backgroundColor: 'rgba(var(--color-accent-rgb), 0.08)'
                                }}
                                aria-label="Explore"
                            >
                                <Rocket style={{ color: 'var(--color-accent)' }} size={20} />
                                <span className="hidden sm:inline">Explore</span>
                            </button>
                            <a
                                href={personalInfo.resume}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group px-8 py-4 font-medium rounded-lg transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
                                style={{
                                    color: 'var(--color-foreground)',
                                    borderWidth: '1px',
                                    borderColor: 'var(--color-accentLight)',
                                    backgroundColor: 'rgba(var(--color-accentLight-rgb), 0.08)'
                                }}
                                aria-label="Resume"
                            >
                                <div className="transition-transform group-hover:-translate-y-1">
                                    <Download style={{ color: 'var(--color-accentLight)' }} size={20} />
                                </div>
                                <span className="hidden sm:inline">Resume</span>
                            </a>
                            <button
                                onClick={() => document.dispatchEvent(new CustomEvent('toggleTerminal'))}
                                className="px-8 py-4 font-medium rounded-lg transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
                                style={{
                                    color: 'var(--color-foreground)',
                                    borderWidth: '1px',
                                    borderColor: 'var(--color-accentDark)',
                                    backgroundColor: 'rgba(var(--color-accentDark-rgb), 0.08)'
                                }}
                                aria-label="Terminal"
                            >
                                <div
                                >
                                    <Terminal style={{ color: 'var(--color-accentDark)' }} size={20} />
                                </div>
                                <span className="hidden sm:inline">Terminal</span>
                            </button>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
}
