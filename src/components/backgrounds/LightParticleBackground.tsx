"use client";

import { useEffect, useRef } from "react";
import { useScrollPause } from "@/hooks/useScrollPause";

const LightParticleBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const isScrolling = useScrollPause();
    const isScrollingRef = useRef(false);

    useEffect(() => {
        isScrollingRef.current = isScrolling;
    }, [isScrolling]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationId = 0;
        let resizeRaf = 0;
        let logicalWidth = 0;
        let logicalHeight = 0;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const resizeCanvas = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            canvas.width = Math.max(1, Math.floor(width * dpr));
            canvas.height = Math.max(1, Math.floor(height * dpr));
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            logicalWidth = Math.floor(canvas.width / dpr);
            logicalHeight = Math.floor(canvas.height / dpr);
        };

        let time = 0;

        const animate = () => {
            // Pause animation during scroll
            if (isScrollingRef.current) {
                animationId = requestAnimationFrame(animate);
                return;
            }

            // Clean frame and white base
            ctx.clearRect(0, 0, logicalWidth, logicalHeight);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, logicalWidth, logicalHeight);

            time += 0.01;

            // Layered orbs for depth: back layer (soft, large), mid layer (colorful), front layer (small highlights)
            const centerX = logicalWidth / 2;
            const centerY = logicalHeight / 2;

            // Back wash - very soft, large gradients with depth
            for (let b = 0; b < 2; b++) {
                const bx = centerX + Math.cos(time * 0.12 + b) * (logicalWidth * 0.08 * (b + 1));
                const by = centerY + Math.sin(time * 0.1 + b * 1.3) * (logicalHeight * 0.06 * (b + 1));
                const bsize = (b === 0 ? logicalWidth * 0.6 : logicalWidth * 0.4);
                const gradientB = ctx.createRadialGradient(bx, by, 0, bx, by, bsize);
                // Enhanced opacity and shadow depth
                gradientB.addColorStop(0, `rgba(59,130,246, ${0.08 * (b + 1)})`);
                gradientB.addColorStop(1, 'rgba(255,255,255,0)');
                ctx.fillStyle = gradientB;
                ctx.beginPath();
                ctx.arc(bx, by, bsize, 0, Math.PI * 2);
                ctx.fill();
            }

            // Mid orbs - colorful and moving with enhanced motion easing
            for (let i = 0; i < 5; i++) {
                const x = centerX + Math.cos(time * (0.25 + i * 0.03) + i) * (logicalWidth * (0.18 + i * 0.02));
                const y = centerY + Math.sin(time * (0.22 + i * 0.025) + i * 0.7) * (logicalHeight * (0.12 + i * 0.02));
                const size = 32 + Math.sin(time * 0.2 + i) * 20;

                const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
                // vary color per orb for a richer palette
                const colors: Array<[string, number]> = [
                    ['59,130,246', 0.55],
                    ['168,85,247', 0.52],
                    ['236,72,153', 0.48],
                    ['99,102,241', 0.44],
                    ['34,211,238', 0.40]
                ];
                const col = colors[i % colors.length];
                gradient.addColorStop(0, `rgba(${col[0]}, ${col[1]})`);
                gradient.addColorStop(0.5, `rgba(${col[0]}, ${(col[1] as number) * 0.3})`);
                gradient.addColorStop(1, 'rgba(255,255,255,0)');

                // Add shadow depth
                ctx.shadowColor = `rgba(${col[0]}, ${(col[1] as number) * 0.4})`;
                ctx.shadowBlur = 12 + Math.sin(time * 0.3 + i) * 4;

                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.shadowColor = 'transparent';

            // Front highlights with stagger effect
            for (let h = 0; h < 8; h++) {
                const offset = (time * 0.5 + h * 0.3) % 1;
                const hx = Math.sin(h * 0.785 + offset * Math.PI * 2) * logicalWidth * 0.4 + centerX;
                const hy = Math.cos(h * 0.785 + offset * Math.PI * 2) * logicalHeight * 0.3 + centerY;
                const hsize = 1.5 + Math.sin(time * 0.4 + h) * 1;
                // Enhanced glow
                ctx.shadowColor = 'rgba(100, 150, 200, 0.3)';
                ctx.shadowBlur = 4;
                ctx.fillStyle = 'rgba(255,255,255,0.7)';
                ctx.beginPath();
                ctx.arc(hx, hy, hsize, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.shadowColor = 'transparent';

            // Very subtle connectors between nearby mid orbs (low opacity)
            ctx.lineWidth = 0.8;
            for (let i = 0; i < 5; i++) {
                for (let j = i + 1; j < 5; j++) {
                    // compute positions deterministic for visuals (not random)
                    const xi = centerX + Math.cos(time * (0.25 + i * 0.03) + i) * (logicalWidth * (0.18 + i * 0.02));
                    const yi = centerY + Math.sin(time * (0.22 + i * 0.025) + i * 0.7) * (logicalHeight * (0.12 + i * 0.02));
                    const xj = centerX + Math.cos(time * (0.25 + j * 0.03) + j) * (logicalWidth * (0.18 + j * 0.02));
                    const yj = centerY + Math.sin(time * (0.22 + j * 0.025) + j * 0.7) * (logicalHeight * (0.12 + j * 0.02));
                    const dist = Math.hypot(xi - xj, yi - yj);
                    if (dist < logicalWidth * 0.6) {
                        ctx.strokeStyle = `rgba(59,130,246,${Math.max(0, 0.06 - dist / (logicalWidth * 2))})`;
                        ctx.beginPath();
                        ctx.moveTo(xi, yi);
                        ctx.lineTo(xj, yj);
                        ctx.stroke();
                    }
                }
            }

            animationId = requestAnimationFrame(animate);
        };

        resizeCanvas();
        animationId = requestAnimationFrame(animate);

        const handleResize = () => {
            if (resizeRaf) cancelAnimationFrame(resizeRaf);
            resizeRaf = requestAnimationFrame(resizeCanvas);
        };

        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
            if (animationId) cancelAnimationFrame(animationId);
            if (resizeRaf) cancelAnimationFrame(resizeRaf);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none"
        />
    );
};

export default LightParticleBackground;
