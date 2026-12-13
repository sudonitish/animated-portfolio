"use client";

import { useEffect, useRef } from "react";

const NeonDreamBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // Alpha enabled for trail effect if desired, but we'll stick to opaque clear for perf
        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;

        let animationId = 0;
        let resizeRaf = 0;
        let logicalWidth = 0;
        let logicalHeight = 0;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        // Sprite Cache for Soft Orb (Bokeh)
        const orbSprite = document.createElement('canvas');
        const spriteSize = 100; // 50px radius * 2
        orbSprite.width = spriteSize * dpr;
        orbSprite.height = spriteSize * dpr;
        const spriteCtx = orbSprite.getContext('2d');
        if (spriteCtx) {
            spriteCtx.scale(dpr, dpr);
            const gradient = spriteCtx.createRadialGradient(50, 50, 0, 50, 50, 50);
            gradient.addColorStop(0, "rgba(255, 255, 255, 1)"); // Bright center
            gradient.addColorStop(0.4, "rgba(255, 255, 255, 0.2)");
            gradient.addColorStop(1, "rgba(255, 255, 255, 0)"); // Transparent edge
            spriteCtx.fillStyle = gradient;
            spriteCtx.beginPath();
            spriteCtx.arc(50, 50, 50, 0, Math.PI * 2);
            spriteCtx.fill();
        }

        const resizeCanvas = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            canvas.width = Math.max(1, Math.floor(width * dpr));
            canvas.height = Math.max(1, Math.floor(height * dpr));
            // Important: We will manage transform manually for sprites or just use dpr in drawing
            // to keep it simple, let's reset transform and handle coords in logical space * dpr? 
            // Stick to standard pattern: transform context.
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            logicalWidth = Math.floor(canvas.width / dpr);
            logicalHeight = Math.floor(canvas.height / dpr);
        };

        const drops: Array<{
            x: number;
            y: number;
            speed: number;
            length: number;
            color: string;
            width: number;
        }> = [];

        const dropCount = 40; // Lightweight

        const neonColors = [
            "#00ffff", // Cyan
            "#ff00ff", // Magenta
            "#cc00ff", // Purple
            "#00ff99", // Spring Green
        ];

        const orbs: Array<{
            x: number;
            y: number;
            vx: number;
            vy: number;
            size: number;
            color: string; // pre-computed string for fillStyle? No, we use globalCompositeOperation
            hue: number;
        }> = [];

        const orbCount = 15; // Very few, large orbs

        const initDrops = () => {
            drops.length = 0;
            for (let i = 0; i < dropCount; i++) {
                drops.push({
                    x: Math.random() * logicalWidth,
                    y: Math.random() * logicalHeight - logicalHeight, // Start scattered or above
                    speed: Math.random() * 2 + 1, // 1-3 px/frame
                    length: Math.random() * 100 + 50, // 50-150px long
                    color: neonColors[Math.floor(Math.random() * neonColors.length)],
                    width: Math.random() * 1.5 + 0.5,
                });
            }
        };

        const initOrbs = () => {
            orbs.length = 0;
            for (let i = 0; i < orbCount; i++) {
                orbs.push({
                    x: Math.random() * logicalWidth,
                    y: Math.random() * logicalHeight,
                    vx: (Math.random() - 0.5) * 0.3, // Slow drift
                    vy: (Math.random() - 0.5) * 0.3,
                    size: Math.random() * 100 + 50, // 50-150px visual radius
                    color: "", // unused
                    hue: Math.random() * 60 + 260, // Purple-Pink-Blue range (260-320)
                });
            }
        };

        const animate = () => {
            // 1. Clear with dark background
            // Use 'source-over' to clear
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = '#050308'; // Deep void
            ctx.fillRect(0, 0, logicalWidth, logicalHeight);

            // 2. Switch to Additive Blending for "Glowing" effect
            ctx.globalCompositeOperation = 'lighter'; // or 'screen'

            for (let i = 0; i < orbCount; i++) {
                const orb = orbs[i];

                // Move
                orb.x += orb.vx;
                orb.y += orb.vy;

                // Bounce
                if (orb.x < -orb.size) orb.x = logicalWidth + orb.size;
                if (orb.x > logicalWidth + orb.size) orb.x = -orb.size;
                if (orb.y < -orb.size) orb.y = logicalHeight + orb.size;
                if (orb.y > logicalHeight + orb.size) orb.y = -orb.size;

                // Draw
                // Tint the sprite? 
                // Canvas 2D doesn't easily tint image draws without expensive compositing.
                // optimization: Draw color circle first, then mask? 
                // Faster approach: Use plain arc with gradient per orb? 
                // Since N=15, we can afford `createRadialGradient` per frame!
                // 15 gradients/frame is nothing.

                const grad = ctx.createRadialGradient(
                    orb.x, orb.y, 0,
                    orb.x, orb.y, orb.size
                );
                // Dynamic hue
                grad.addColorStop(0, `hsla(${orb.hue}, 100%, 70%, 0.8)`);
                grad.addColorStop(0.6, `hsla(${orb.hue}, 100%, 40%, 0.1)`);
                grad.addColorStop(1, `hsla(${orb.hue}, 100%, 0%, 0)`);

                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(orb.x, orb.y, orb.size, 0, Math.PI * 2);
                ctx.fill();
            }

            // Draw drops
            ctx.lineCap = 'round';

            for (let i = 0; i < dropCount; i++) {
                const d = drops[i];

                d.y += d.speed;

                // Reset if below screen
                if (d.y > logicalHeight + d.length) {
                    d.y = -d.length;
                    d.x = Math.random() * logicalWidth;
                    d.speed = Math.random() * 2 + 1;
                    d.length = Math.random() * 100 + 50;
                    d.color = neonColors[Math.floor(Math.random() * neonColors.length)];
                }

                // Draw gradient line
                // Create gradient for the tail fade
                const grad = ctx.createLinearGradient(d.x, d.y - d.length, d.x, d.y);
                grad.addColorStop(0, "transparent"); // Tail
                grad.addColorStop(0.2, d.color); // Body
                grad.addColorStop(1, "#ffffff"); // Head (bright tip)

                ctx.strokeStyle = grad;
                ctx.lineWidth = d.width;
                ctx.shadowBlur = 10; // Slight bloom
                ctx.shadowColor = d.color;

                ctx.beginPath();
                ctx.moveTo(d.x, d.y - d.length);
                ctx.lineTo(d.x, d.y);
                ctx.stroke();

                // Reset shadow for next header/frame cleanup? 
                // Context state persists, so we must be careful.
                // Resetting shadow per stroke is expensive but necessary if colors differ.
            }
            // Reset global shadow to avoid polluting clearRect (though we fillRect opaque so it's fine)
            ctx.shadowBlur = 0;

            animationId = requestAnimationFrame(animate);
        };

        resizeCanvas();
        initOrbs();
        initDrops();
        animationId = requestAnimationFrame(animate);

        const handleResize = () => {
            if (resizeRaf) cancelAnimationFrame(resizeRaf);
            resizeRaf = requestAnimationFrame(() => {
                resizeCanvas();
                initOrbs();
                // Re-init to cover new width
                initDrops();
            });
        };

        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(animationId);
            cancelAnimationFrame(resizeRaf);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full -z-10"
            style={{ background: '#050308' }}
        />
    );
};

export default NeonDreamBackground;
