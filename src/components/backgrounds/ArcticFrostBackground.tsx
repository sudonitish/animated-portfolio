"use client";

import { useEffect, useRef } from "react";


const ArcticFrostBackground = () => {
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

        // --- Sprite Generation ---
        const sprites: HTMLCanvasElement[] = [];

        const createClassicSprite = () => {
            const size = 60; // Larger for detail
            const spriteCanvas = document.createElement('canvas');
            spriteCanvas.width = size;
            spriteCanvas.height = size;
            const sCtx = spriteCanvas.getContext('2d');
            if (!sCtx) return spriteCanvas;

            sCtx.translate(size / 2, size / 2);
            sCtx.strokeStyle = 'rgba(8, 145, 178, 0.95)'; // Cyan, crisp
            sCtx.lineCap = 'round';
            sCtx.lineWidth = 1.2;

            const drawBranch = (len: number) => {
                // Main arm
                sCtx.beginPath();
                sCtx.moveTo(0, 0);
                sCtx.lineTo(0, -len);
                sCtx.stroke();

                // Classic V-shape branches
                // 3 pairs of symmetrical branches
                const branchCount = 3;
                const startY = -len * 0.3; // Start 30% up the arm
                const endY = -len * 0.8;   // End 80% up the arm
                const totalDist = Math.abs(endY - startY);
                const step = totalDist / (branchCount - 1);

                for (let i = 0; i < branchCount; i++) {
                    const y = startY - (i * step);
                    // Branch length decreases slightly as we go out
                    const sideLen = len * 0.35 * (1 - i * 0.15);

                    sCtx.save();
                    sCtx.translate(0, y);

                    // Left V (45 degrees)
                    sCtx.save();
                    sCtx.rotate(-Math.PI / 4);
                    sCtx.beginPath();
                    sCtx.moveTo(0, 0);
                    sCtx.lineTo(0, -sideLen);
                    sCtx.stroke();
                    sCtx.restore();

                    // Right V (45 degrees)
                    sCtx.save();
                    sCtx.rotate(Math.PI / 4);
                    sCtx.beginPath();
                    sCtx.moveTo(0, 0);
                    sCtx.lineTo(0, -sideLen);
                    sCtx.stroke();
                    sCtx.restore();

                    sCtx.restore();
                }
            };

            for (let i = 0; i < 6; i++) {
                sCtx.save();
                sCtx.rotate((Math.PI * 2 * i) / 6);
                drawBranch(size / 2.2);
                sCtx.restore();
            }

            return spriteCanvas;
        };

        // Pre-render single sprite
        if (sprites.length === 0) {
            sprites.push(createClassicSprite());
        }

        const resizeCanvas = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            canvas.width = Math.max(1, Math.floor(width * dpr));
            canvas.height = Math.max(1, Math.floor(height * dpr));
            const ctx2 = canvas.getContext('2d');
            if (ctx2) ctx2.setTransform(dpr, 0, 0, dpr, 0, 0);
            logicalWidth = Math.floor(canvas.width / dpr);
            logicalHeight = Math.floor(canvas.height / dpr);
        };

        resizeCanvas();

        // --- Particle System ---
        const snowflakes: Array<{
            x: number;
            y: number;
            vx: number;
            vy: number;
            size: number;
            rotation: number;
            rotationSpeed: number;
            spriteIndex: number; // 0, 1, or 2
            alpha: number;
        }> = [];

        const snowflakeCount = 100; // Reduced count, but higher quality

        const initSnowflakes = () => {
            snowflakes.length = 0;
            for (let i = 0; i < snowflakeCount; i++) {
                snowflakes.push({
                    x: Math.random() * logicalWidth,
                    y: Math.random() * logicalHeight,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: Math.random() * 0.8 + 0.4,
                    size: Math.random() * 15 + 10, // Display size
                    rotation: Math.random() * Math.PI * 2,
                    rotationSpeed: (Math.random() - 0.5) * 0.05,
                    spriteIndex: 0,
                    alpha: Math.random() * 0.5 + 0.5
                });
            }
        };

        initSnowflakes();

        const animate = () => {
            ctx.clearRect(0, 0, logicalWidth, logicalHeight);

            // White background
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, logicalWidth, logicalHeight);

            // Draw Snowflakes by blitting sprites
            snowflakes.forEach(flake => {
                flake.x += flake.vx;
                flake.y += flake.vy;
                flake.rotation += flake.rotationSpeed;

                // Wrap around
                if (flake.x < -20) flake.x = logicalWidth + 20;
                if (flake.x > logicalWidth + 20) flake.x = -20;
                if (flake.y > logicalHeight + 20) {
                    flake.y = -20;
                    flake.x = Math.random() * logicalWidth;
                }

                ctx.save();
                ctx.translate(flake.x, flake.y);
                ctx.rotate(flake.rotation);
                ctx.globalAlpha = flake.alpha;

                // Draw the pre-rendered sprite
                // Offset by half size to center
                const sprite = sprites[flake.spriteIndex];
                if (sprite) {
                    ctx.drawImage(sprite, -flake.size / 2, -flake.size / 2, flake.size, flake.size);
                }

                ctx.restore();
            });

            animationId = requestAnimationFrame(animate);
        };

        animationId = requestAnimationFrame(animate);

        const handleResize = () => {
            if (resizeRaf) cancelAnimationFrame(resizeRaf);
            resizeRaf = requestAnimationFrame(() => {
                resizeCanvas();
                initSnowflakes();
                // But let's just keep them to avoid popping
                // If width changes drastically, maybe re-init.
                // For now, let's just let them wrap naturally.
            });
        };

        // Helper to re-distribute if needed, but for now simple checks in loop are fine.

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

export default ArcticFrostBackground;
