'use client';

import { Terminal } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function KeyboardHint() {
    const [showHint, setShowHint] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowHint(false);
        }, 6000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            {showHint && (
                <div
                    className="fixed bottom-6 right-6 z-40 transition-all duration-300"
                >
                    <div
                        className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 text-white/80 text-sm hover:scale-105 transition-transform cursor-pointer"
                        onMouseEnter={() => setShowHint(false)}
                    >
                        <Terminal size={16} className="text-purple-400" />
                        <span className="hidden sm:inline">Press</span>
                        <kbd className="hidden sm:inline px-2 py-1 rounded bg-white/10 border border-white/20 text-xs font-mono">
                            Ctrl + `
                        </kbd>
                        <span className="hidden sm:inline">to open terminal</span>
                        <span className="sm:hidden">Press Ctrl + ` for Terminal</span>
                    </div>
                </div>
            )}
        </>
    );
}
