'use client';

import { useEffect, useRef } from 'react';

export default function GlobalParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);


  useEffect(() => {
    // Ensure this only runs on the client side
    if (typeof window === 'undefined') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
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

    resizeCanvas();

    // Ensure canvas is resized after mount/layout (handles cases where clientWidth is 0 at mount)
    requestAnimationFrame(() => resizeCanvas());

    // ResizeObserver to detect when the canvas' layout size changes (e.g., when theme toggles visibility)
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        if (resizeRaf) cancelAnimationFrame(resizeRaf);
        resizeRaf = requestAnimationFrame(() => {
          const prevW = logicalWidth;
          const prevH = logicalHeight;
          resizeCanvas();
          const newColumns = Math.max(2, Math.floor(logicalWidth / fontSize));
          if (newColumns !== columns || Math.abs(logicalWidth - prevW) > 100 || Math.abs(logicalHeight - prevH) > 120) {
            columns = newColumns;
            drops = Array.from({ length: columns }, () => Math.random() * (logicalHeight / fontSize));
            speeds = Array.from({ length: columns }, () => SPEED * (0.7 + Math.random() * 0.6));
            trails = Array.from({ length: columns }, () => []);
            colors = Array.from({ length: columns }, () => premiumColors[Math.floor(Math.random() * premiumColors.length)]);
          } else {
            for (let i = 0; i < drops.length; i++) {
              drops[i] = Math.min(drops[i], logicalHeight / fontSize);
            }
          }
        });
      });

      ro.observe(canvas);
    }

    // Control constants
    const SPEED = 1;
    const TRAIL_LENGTH = 45;
    const FADE_SPEED = 1;

    const matrixChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*(){}[]<>/\\|~`+-=_.:;?!'.split('');
    const codeSymbols = ['function', 'const', 'let', 'if', 'else', 'return', '=>', '===', '&&', '||', '++'];

    const fontSize = 16;
    const premiumColors = [
      '16, 185, 129',   // emerald
      '59, 130, 246',   // blue
      '168, 85, 247',   // purple
      '236, 72, 153',   // pink
      '34, 211, 238',   // cyan
      '251, 146, 60',   // orange
    ];

    let columns = Math.max(2, Math.floor(logicalWidth / fontSize));
    let drops = Array.from({ length: columns }, () => Math.random() * (logicalHeight / fontSize));
    let speeds = Array.from({ length: columns }, () => SPEED * (0.7 + Math.random() * 0.6));
    let trails: Array<Array<{ char: string, y: number }>> = Array.from({ length: columns }, () => []);
    let colors = Array.from({ length: columns }, () => premiumColors[Math.floor(Math.random() * premiumColors.length)]);

    const draw = () => {


      // Use pure black background for stronger contrast
      ctx.clearRect(0, 0, logicalWidth, logicalHeight);
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, logicalWidth, logicalHeight);
      ctx.font = `${fontSize}px 'Courier New', monospace`;

      for (let i = 0; i < drops.length; i++) {
        if (drops[i] * fontSize <= logicalHeight) {
          const text = Math.random() < 0.3
            ? codeSymbols[Math.floor(Math.random() * codeSymbols.length)]
            : matrixChars[Math.floor(Math.random() * matrixChars.length)];
          trails[i].push({ char: text, y: drops[i] * fontSize });
          if (trails[i].length > TRAIL_LENGTH) trails[i].shift();
          drops[i] += speeds[i];
        } else {
          if (trails[i].length > 0 && Math.random() < (1 / FADE_SPEED)) trails[i].shift();
          if (trails[i].length === 0 && Math.random() > 0.98) {
            drops[i] = 0;
            speeds[i] = SPEED * (0.7 + Math.random() * 0.6);
            colors[i] = premiumColors[Math.floor(Math.random() * premiumColors.length)];
          }
        }

        for (let j = 0; j < trails[i].length; j++) {
          const opacity = j === trails[i].length - 1 ? 1 : (j + 1) / trails[i].length * 0.8;
          ctx.fillStyle = `rgba(${colors[i]}, ${opacity})`;
          ctx.fillText(trails[i][j].char, i * fontSize, trails[i][j].y);
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);

    const handleResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        const prevW = logicalWidth;
        const prevH = logicalHeight;
        resizeCanvas();
        // Recalculate columns and arrays if width changed
        const newColumns = Math.max(2, Math.floor(logicalWidth / fontSize));
        if (newColumns !== columns || Math.abs(logicalWidth - prevW) > 100 || Math.abs(logicalHeight - prevH) > 120) {
          columns = newColumns;
          drops = Array.from({ length: columns }, () => Math.random() * (logicalHeight / fontSize));
          speeds = Array.from({ length: columns }, () => SPEED * (0.7 + Math.random() * 0.6));
          trails = Array.from({ length: columns }, () => []);
          colors = Array.from({ length: columns }, () => premiumColors[Math.floor(Math.random() * premiumColors.length)]);
        } else {
          // clamp existing drops inside new height
          for (let i = 0; i < drops.length; i++) {
            drops[i] = Math.min(drops[i], logicalHeight / fontSize);
          }
        }
      });
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (ro) ro.disconnect();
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
}
