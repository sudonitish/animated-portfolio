import { useEffect, useRef } from "react";

const OrbsBackground = () => {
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
        let time = 0;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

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

        const orbs: Array<{
            x: number;
            y: number;
            radius: number;
            vx: number;
            vy: number;
            color: string;
        }> = [];

        const initOrbs = () => {
            orbs.length = 0;
            const count = Math.min(5, Math.floor(logicalWidth / 100)); // Few large orbs
            for (let i = 0; i < count; i++) {
                orbs.push({
                    x: Math.random() * logicalWidth,
                    y: Math.random() * logicalHeight,
                    radius: Math.random() * 100 + 50,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    color: `hsla(${200 + Math.random() * 60}, 70%, 70%, 0.1)`, // Cool blue/purple tone
                });
            }
        };

        initOrbs();

        const animate = () => {
            time += 0.005;
            ctx.clearRect(0, 0, logicalWidth, logicalHeight);

            // Light background base
            ctx.fillStyle = "#fafafa";
            ctx.fillRect(0, 0, logicalWidth, logicalHeight);

            // Move and draw Orbs
            orbs.forEach(orb => {
                orb.x += orb.vx;
                orb.y += orb.vy;

                // Bounce
                if (orb.x < -orb.radius) orb.x = logicalWidth + orb.radius;
                if (orb.x > logicalWidth + orb.radius) orb.x = -orb.radius;
                if (orb.y < -orb.radius) orb.y = logicalHeight + orb.radius;
                if (orb.y > logicalHeight + orb.radius) orb.y = -orb.radius;

                const pulse = 1 + Math.sin(time + orb.x * 0.01) * 0.1;

                ctx.beginPath();
                ctx.arc(orb.x, orb.y, orb.radius * pulse, 0, Math.PI * 2);
                ctx.fillStyle = orb.color;

                // Simple blur effect workaround without shadowBlur for performance
                // Just drawing it - content is simple enough.
                ctx.fill();

                // Inner core
                ctx.beginPath();
                ctx.arc(orb.x, orb.y, orb.radius * pulse * 0.6, 0, Math.PI * 2);
                ctx.fillStyle = orb.color.replace("0.1", "0.2");
                ctx.fill();
            });

            animationId = requestAnimationFrame(animate);
        };

        animationId = requestAnimationFrame(animate);

        const handleResize = () => {
            if (resizeRaf) cancelAnimationFrame(resizeRaf);
            resizeRaf = requestAnimationFrame(() => {
                resizeCanvas();
                initOrbs();
            });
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
            className="fixed top-0 left-0 w-full h-full -z-10"
        />
    );
};

export default OrbsBackground;
