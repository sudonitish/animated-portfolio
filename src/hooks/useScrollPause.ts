import { useState, useEffect, useRef } from 'react';

export function useScrollPause(delay = 150) {
    const [isScrolling, setIsScrolling] = useState(false);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            // Set scrolling true immediately
            setIsScrolling(true);

            // Clear existing timeout
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }

            // Set timeout to reset scrolling to false
            timeoutRef.current = setTimeout(() => {
                setIsScrolling(false);
            }, delay);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [delay]);

    return isScrolling;
}
