"use client";

import { useEffect, useRef } from "react";


const LightMinimalistBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);


    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let resizeRaf = 0;
        let animationId = 0;
        let logicalWidth = 0;
        let logicalHeight = 0;
        let time = 0;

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

        const animate = () => {


            time += 0.004;
            // Enhanced breathing effect with smoother animation
            const breathe = 1.0 - Math.sin(time * 0.5) * 0.02;
            // Cycle through subtle warm to cool tones
            const colorCycle = Math.sin(time * 0.08) * 0.5;
            const r = 255 + colorCycle * 4;
            const g = 255 + (colorCycle * 3);
            const b = 255 - (colorCycle * 3);

            ctx.clearRect(0, 0, logicalWidth, logicalHeight);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${breathe})`;
            ctx.fillRect(0, 0, logicalWidth, logicalHeight);

            // Enhanced drift particles with glow
            for (let i = 0; i < 5; i++) {
                const px = (time * 6 + i * 250) % (logicalWidth + 100) - 50;
                const py = logicalHeight * (0.15 + i * 0.18) + Math.sin(time * 0.15 + i) * 30;
                const psize = 1.5 + Math.sin(time * 0.3 + i) * 0.5;
                const pOpacity = 0.025 + Math.sin(time * 0.25 + i) * 0.015;

                // Particle glow
                ctx.shadowColor = `rgba(120, 160, 200, ${pOpacity})`;
                ctx.shadowBlur = 8;
                ctx.fillStyle = `rgba(120, 160, 200, ${pOpacity})`;
                ctx.beginPath();
                ctx.arc(px, py, psize, 0, Math.PI * 2);
                ctx.fill();

                // Subtle outer halo
                ctx.globalAlpha = 0.4;
                ctx.strokeStyle = `rgba(150, 180, 220, ${pOpacity * 0.5})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.arc(px, py, psize * 2, 0, Math.PI * 2);
                ctx.stroke();
                ctx.globalAlpha = 1;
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

export default LightMinimalistBackground;