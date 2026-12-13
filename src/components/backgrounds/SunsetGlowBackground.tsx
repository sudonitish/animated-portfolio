"use client";

import { useEffect, useRef } from "react";


const SunsetGlowBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);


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
            logicalWidth = canvas.width / dpr;
            logicalHeight = canvas.height / dpr;
        };

        let time = 0;

        const animate = () => {


            // Draw solid base to avoid visible horizontal seams
            ctx.clearRect(0, 0, logicalWidth, logicalHeight);
            ctx.fillStyle = '#0f0605';
            ctx.fillRect(0, 0, logicalWidth, logicalHeight);

            time += 0.004;

            const centerX = logicalWidth / 2;
            const centerY = logicalHeight / 1.3;

            // Enhanced dynamic sunset gradient background
            const gradient = ctx.createLinearGradient(0, 0, 0, logicalHeight);
            gradient.addColorStop(0, `hsla(10, 90%, ${42 + Math.sin(time * 0.2) * 6}%, 0.08)`);
            gradient.addColorStop(0.5, `hsla(25, 85%, ${38 + Math.sin(time * 0.3) * 6}%, 0.07)`);
            gradient.addColorStop(1, `hsla(5, 80%, ${22 + Math.sin(time * 0.15) * 6}%, 0.05)`);
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, logicalWidth, logicalHeight);

            // Enhanced animated sun orbs with better glow and shadow depth
            for (let i = 0; i < 4; i++) {
                const radius = 85 + i * 52;
                const pulse = 0.85 + Math.sin(time * 0.4 + i) * 0.25;
                const hue = 0 + i * 8;

                // Outer glow with shadow
                ctx.shadowColor = `hsla(${hue}, 90%, 40%, 0.3)`;
                ctx.shadowBlur = 12 + i * 4;
                ctx.fillStyle = `hsla(${hue}, 90%, 52%, ${(0.18 - i * 0.035) * pulse})`;
                ctx.beginPath();
                ctx.arc(centerX, centerY, radius * pulse, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.shadowColor = 'transparent';

            // Enhanced flowing waves with better color gradation and motion curves
            for (let waveIndex = 0; waveIndex < 4; waveIndex++) {
                const hue = 0 + waveIndex * 12;
                const waveHeight = 45 + Math.sin(time * 0.3 + waveIndex) * 18;
                const waveOpacity = 0.35 - waveIndex * 0.08;
                const motionEase = 0.85 + Math.sin(time + waveIndex) * 0.15;

                ctx.strokeStyle = `hsla(${hue}, 85%, 55%, ${waveOpacity * motionEase})`;
                ctx.lineWidth = 2.8;
                ctx.beginPath();

                for (let x = 0; x < logicalWidth; x += 4) {
                    const y =
                        centerY +
                        Math.sin(x * 0.004 + time * 0.5 + waveIndex * 0.8) * waveHeight +
                        Math.cos(x * 0.002 + time * 1.2 + waveIndex) * (waveHeight * 0.6) +
                        Math.sin(x * 0.001 + time * 0.2 + waveIndex * 0.5) * (waveHeight * 0.3);
                    if (x === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();
            }

            // Particle effects - subtle floating orbs
            for (let i = 0; i < 5; i++) {
                const x = (logicalWidth * (0.2 + i * 0.15)) + Math.sin(time * 0.1 + i) * 30;
                const y = centerY - 100 + Math.cos(time * 0.12 + i) * 50 + Math.sin(time * 0.08 + i) * 40;

                const size = 2 + Math.sin(time * 0.3 + i) * 1.5;
                const opacity = 0.15 + Math.sin(time * 0.4 + i) * 0.1;

                ctx.fillStyle = `hsla(${12 + i * 6}, 80%, 60%, ${opacity})`;
                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fill();
            }

            // Horizon shimmer
            const shimmerY = centerY + 30;
            const shimmerGradient = ctx.createLinearGradient(0, shimmerY - 20, 0, shimmerY + 20);
            shimmerGradient.addColorStop(0, "rgba(244, 63, 94, 0)");
            shimmerGradient.addColorStop(0.5, `rgba(244, 63, 94, ${0.15 + Math.sin(time * 0.5) * 0.1})`);
            shimmerGradient.addColorStop(1, "rgba(244, 63, 94, 0)");

            ctx.fillStyle = shimmerGradient;
            ctx.fillRect(0, shimmerY - 20, logicalWidth, 40);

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

export default SunsetGlowBackground;
