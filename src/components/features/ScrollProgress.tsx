'use client';

import { useState, useEffect } from 'react';

export default function ScrollProgress({ terminalVisible }: { terminalVisible: boolean }) {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const opacityVal = scrollProgress <= 0.05 ? scrollProgress / 0.05 : 1;

    return (
        <div
            className="fixed top-0 left-0 right-0 origin-left z-[100] pointer-events-none transition-opacity duration-300"
            style={{
                opacity: terminalVisible ? 0 : 1,
                transform: `scaleX(${scrollProgress})`
            }}
        >
            {/* Blurred glass background */}
            <div
                className="h-1 relative"
                style={{
                    background: 'linear-gradient(90deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.05) 100%)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                }}
            />

            {/* Animated gradient progress bar */}
            <div
                style={{
                    transform: `scaleX(${scrollProgress})`,
                    background: 'linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%)',
                    filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.6))',
                }}
                className="absolute top-0 left-0 h-1 origin-left"
            />

            {/* Glow effect */}
            <div
                style={{
                    transform: `scaleX(${scrollProgress})`,
                    opacity: terminalVisible ? 0 : opacityVal * 0.5
                }}
                className="absolute top-0 left-0 h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-transparent blur-md transition-opacity duration-300"
            />
        </div>
    );
}
