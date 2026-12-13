"use client";

import { useEffect, useRef } from "react";

const LightMatrixBackground = () => {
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
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, logicalWidth, logicalHeight);

            time += 0.008;

            const centerX = logicalWidth / 2;
            const centerY = logicalHeight / 2;

            // Soft backwash with enhanced opacity for better visibility
            for (let b = 0; b < 2; b++) {
                const bx = centerX + Math.cos(time * 0.1 + b) * logicalWidth * 0.15;
                const by = centerY + Math.sin(time * 0.08 + b * 1.2) * logicalHeight * 0.1;
                const gradientB = ctx.createRadialGradient(bx, by, 0, bx, by, Math.max(logicalWidth, logicalHeight) * (0.4 + b * 0.2));
                gradientB.addColorStop(0, `rgba(16, 185, 129, ${0.06 * (b + 1)})`);
                gradientB.addColorStop(1, 'rgba(16, 185, 129, 0)');
                ctx.fillStyle = gradientB;
                ctx.beginPath();
                ctx.arc(bx, by, Math.max(logicalWidth, logicalHeight) * (0.4 + b * 0.2), 0, Math.PI * 2);
                ctx.fill();
            }

            // Responsive animated grid with adaptive line width
            const gridSize = Math.max(50, Math.min(80, Math.floor(logicalWidth / 12)));
            ctx.strokeStyle = "rgba(16, 185, 129, 0.08)";
            ctx.lineWidth = 0.6;
            for (let x = 0; x < logicalWidth; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, logicalHeight);
                ctx.stroke();
            }
            for (let y = 0; y < logicalHeight; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(logicalWidth, y);
                ctx.stroke();
            }

            // Enhanced primary flowing accent lines with motion curves
            for (let i = 0; i < 3; i++) {
                const motionEase = 0.85 + Math.sin(time * 0.5 + i) * 0.15;
                ctx.strokeStyle = `rgba(16, 185, 129, ${(0.22 + Math.sin(time + i) * 0.1) * motionEase})`;
                ctx.lineWidth = 2.4;
                ctx.beginPath();
                const offset = (time * 40 + i * 120) % logicalWidth;
                for (let x = -logicalWidth; x < logicalWidth * 2; x += 5) {
                    const y = logicalHeight / 2 +
                        Math.sin((x + offset) * 0.012) * 105 +
                        Math.sin((x + offset) * 0.006 + time * 0.2) * 35 +
                        i * 55;
                    if (x === -logicalWidth) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                }
                ctx.stroke();
            }

            // Enhanced animated accent nodes with lifecycle fading
            for (let node = 0; node < 6; node++) {
                const nodeX = (time * 35 + node * 150) % (logicalWidth + 100) - 50;
                const nodeY = logicalHeight / 2 + Math.sin((nodeX + time * 40) * 0.012) * 100 + (node % 3) * 50;
                const nodeSize = 5 + Math.sin(time * 0.3 + node) * 2.5;
                
                // Responsive lifecycle fading
                let nodeAlpha = 1;
                const fadeZone = 80;
                if (nodeX < fadeZone) nodeAlpha = Math.max(0, nodeX / fadeZone);
                if (nodeX > logicalWidth - fadeZone) nodeAlpha = Math.max(0, (logicalWidth - nodeX) / fadeZone);
                
                const gradient = ctx.createRadialGradient(nodeX, nodeY, 0, nodeX, nodeY, nodeSize * 2.2);
                gradient.addColorStop(0, `rgba(16, 185, 129, ${0.7 * nodeAlpha})`);
                gradient.addColorStop(0.5, `rgba(16, 185, 129, ${0.3 * nodeAlpha})`);
                gradient.addColorStop(1, `rgba(16, 185, 129, 0)`);
                
                ctx.shadowColor = `rgba(16, 185, 129, ${0.3 * nodeAlpha})`;
                ctx.shadowBlur = 6;
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(nodeX, nodeY, nodeSize * 2, 0, Math.PI * 2);
                ctx.fill();
            }

            // Subtle particle drift in the background
            for (let p = 0; p < 8; p++) {
                const px = (time * 15 + p * 200) % logicalWidth;
                const py = logicalHeight * 0.3 + Math.sin(time * 0.15 + p * 0.8) * 100;
                ctx.fillStyle = `rgba(16, 185, 129, ${0.08 - p * 0.01})`;
                ctx.beginPath();
                ctx.arc(px, py, 1.5, 0, Math.PI * 2);
                ctx.fill();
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

export default LightMatrixBackground;
