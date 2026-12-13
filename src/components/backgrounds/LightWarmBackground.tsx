"use client";

import { useEffect, useRef } from "react";


const LightWarmBackground = () => {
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


            ctx.clearRect(0, 0, logicalWidth, logicalHeight);
            ctx.fillStyle = '#fffbf0';
            ctx.fillRect(0, 0, logicalWidth, logicalHeight);

            time += 0.007;

            // Unique crystalline hexagonal lattice pattern in warm tones
            const hexSize = 60;
            const hexHeight = hexSize * Math.sqrt(3) / 2;

            ctx.strokeStyle = `rgba(217, 119, 6, ${0.15 + Math.sin(time * 0.1) * 0.05})`;
            ctx.lineWidth = 1;

            for (let row = -2; row < Math.ceil(logicalHeight / hexHeight) + 2; row++) {
                for (let col = -2; col < Math.ceil(logicalWidth / (hexSize * 1.5)) + 2; col++) {
                    const x = col * hexSize * 1.5 + (row % 2) * hexSize * 0.75;
                    const y = row * hexHeight;

                    // Draw hexagon outline
                    ctx.beginPath();
                    for (let i = 0; i < 6; i++) {
                        const angle = (i * Math.PI) / 3;
                        const hx = x + hexSize * Math.cos(angle);
                        const hy = y + hexSize * Math.sin(angle);
                        if (i === 0) ctx.moveTo(hx, hy);
                        else ctx.lineTo(hx, hy);
                    }
                    ctx.closePath();
                    ctx.stroke();

                    // Hexagon fill with pulsing opacity
                    const pulse = 0.06 + Math.sin(time * 0.15 + row + col) * 0.03;
                    ctx.fillStyle = `rgba(217, 119, 6, ${pulse})`;
                    ctx.fill();

                    // Central node with glow
                    const nodeGlowAlpha = 0.3 + Math.sin(time * 0.2 + row * 0.5 + col * 0.3) * 0.2;
                    ctx.fillStyle = `rgba(217, 119, 6, ${nodeGlowAlpha})`;
                    // Removed expensive shadowBlur for performance
                    ctx.beginPath();
                    ctx.arc(x, y, 2, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            ctx.shadowColor = 'transparent';

            // Flowing energy through hexagon edges
            for (let i = 0; i < 6; i++) {
                const progress = (time * 0.4 + i * (1 / 6)) % 1;
                const xIndex = Math.floor(progress * logicalWidth / (hexSize * 1.5));
                const yIndex = Math.floor(progress * logicalHeight / hexHeight);

                const x = xIndex * hexSize * 1.5 + (yIndex % 2) * hexSize * 0.75;
                const y = yIndex * hexHeight;

                ctx.fillStyle = `rgba(217, 119, 6, ${0.6 * (1 - Math.abs(progress - 0.5) * 2)})`;
                ctx.shadowColor = `rgba(217, 119, 6, 0.5)`;
                ctx.shadowBlur = 10;
                ctx.beginPath();
                ctx.arc(x, y, 4, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.shadowColor = 'transparent';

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

export default LightWarmBackground;