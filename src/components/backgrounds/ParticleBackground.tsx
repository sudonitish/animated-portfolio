"use client";

import { useEffect, useRef } from "react";

const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animationId = 0;
    let resizeRaf = 0;
    let logicalWidth = 0;
    let logicalHeight = 0;

    const mouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Sprite Cache for Star
    const particleSprite = document.createElement('canvas');
    const spriteSize = 12; // Smaller, cleaner dots
    particleSprite.width = spriteSize * dpr;
    particleSprite.height = spriteSize * dpr;
    const spriteCtx = particleSprite.getContext('2d');
    if (spriteCtx) {
      spriteCtx.scale(dpr, dpr);
      // Crisp white dot with slight glow
      spriteCtx.fillStyle = '#ffffff';
      spriteCtx.beginPath();
      spriteCtx.arc(6, 6, 2, 0, Math.PI * 2); // Hard center
      spriteCtx.fill();

      // Soft glow ring
      const gradient = spriteCtx.createRadialGradient(6, 6, 2, 6, 6, 6);
      gradient.addColorStop(0, "rgba(59, 130, 246, 0.4)"); // Blue tint
      gradient.addColorStop(1, "rgba(59, 130, 246, 0)");
      spriteCtx.fillStyle = gradient;
      spriteCtx.beginPath();
      spriteCtx.arc(6, 6, 6, 0, Math.PI * 2);
      spriteCtx.fill();
    }

    const resizeCanvas = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      logicalWidth = Math.floor(canvas.width / dpr);
      logicalHeight = Math.floor(canvas.height / dpr);
    };

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
    }> = [];

    // STRICT Optimization: 65 particles is the aesthetic/perf sweet spot
    const particleCount = 65;

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * logicalWidth,
          y: Math.random() * logicalHeight,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 0.5 + 0.5, // 0.5 - 1.0 multiplier
        });
      }
    };

    const animate = () => {
      // Dark base
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, logicalWidth, logicalHeight);

      // Draw Lines First
      ctx.lineWidth = 1;

      for (let i = 0; i < particleCount; i++) {
        const p1 = particles[i];

        // Mouse Interaction (Gentle Repel)
        const dxm = p1.x - mouse.x;
        const dym = p1.y - mouse.y;
        const distM = Math.sqrt(dxm * dxm + dym * dym);
        if (distM < 200) {
          const force = (200 - distM) / 200;
          const angle = Math.atan2(dym, dxm);
          const push = force * 2;
          p1.x += Math.cos(angle) * push;
          p1.y += Math.sin(angle) * push;
        }

        // Physics
        p1.x += p1.vx;
        p1.y += p1.vy;

        // Bounce
        if (p1.x < 0 || p1.x > logicalWidth) p1.vx *= -1;
        if (p1.y < 0 || p1.y > logicalHeight) p1.vy *= -1;

        // Clamp
        p1.x = Math.max(0, Math.min(logicalWidth, p1.x));
        p1.y = Math.max(0, Math.min(logicalHeight, p1.y));

        // Constellation Lines
        for (let j = i + 1; j < particleCount; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;

          // Box check
          if (Math.abs(dx) > 130 || Math.abs(dy) > 130) continue;

          const distSq = dx * dx + dy * dy;
          if (distSq < 16900) { // 130^2
            const dist = Math.sqrt(distSq);
            const opacity = (1 - dist / 130) * 0.4; // Max 0.4 opacity

            // Blue-ish elegant line (Slate-400/Blue-500)
            ctx.strokeStyle = `rgba(96, 165, 250, ${opacity})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw Sprites
      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];
        // Sprite is 12x12 (6px radius). Center it.
        // Apply slight size variation
        const s = p.size;
        const w = 12 * s;
        const h = 12 * s;
        ctx.drawImage(particleSprite, 0, 0, spriteSize * dpr, spriteSize * dpr, p.x - w / 2, p.y - h / 2, w, h);
      }

      animationId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    initParticles();
    animationId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeCanvas();
        initParticles();
      });
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
      cancelAnimationFrame(resizeRaf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10"
      style={{ background: '#020617' }}
    />
  );
};

export default ParticleBackground;