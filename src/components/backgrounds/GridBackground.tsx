'use client';

import { useEffect, useRef } from 'react';

const GridBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);


  useEffect(() => {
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
      // Use window dimensions to avoid forced reflow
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

    let time = 0;

    const animate = () => {


      ctx.fillStyle = '#fafafa';
      ctx.fillRect(0, 0, logicalWidth, logicalHeight);

      time += 0.008;

      const baseGridSize = Math.max(40, Math.min(60, Math.floor(logicalWidth / 16)));
      const gridSize = baseGridSize + Math.sin(time * 0.5) * 5;

      ctx.strokeStyle = `rgba(5, 150, 105, ${0.15 + Math.sin(time * 0.3) * 0.08})`;
      ctx.lineWidth = 1.5;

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

      ctx.fillStyle = `rgba(5, 150, 105, ${0.4 + Math.sin(time * 0.4) * 0.3})`;
      for (let x = 0; x < logicalWidth; x += gridSize) {
        for (let y = 0; y < logicalHeight; y += gridSize) {
          const pulse = 2 + Math.sin(time * 0.6 + (x + y) * 0.001) * 1.5;
          ctx.beginPath();
          ctx.arc(x, y, pulse, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.strokeStyle = `rgba(5, 150, 105, ${0.08 + Math.sin(time * 0.25) * 0.05})`;
      ctx.lineWidth = 0.8;
      for (let x = 0; x < logicalWidth; x += gridSize) {
        for (let y = 0; y < logicalHeight; y += gridSize) {
          if (x + gridSize < logicalWidth) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + gridSize, y);
            ctx.stroke();
          }
          if (y + gridSize < logicalHeight) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x, y + gridSize);
            ctx.stroke();
          }
        }
      }

      ctx.fillStyle = `rgba(5, 150, 105, ${0.25 + Math.sin(time * 0.8) * 0.15})`;
      ctx.shadowColor = 'rgba(5, 150, 105, 0.6)';
      ctx.shadowBlur = 15 + Math.sin(time * 0.5) * 8;
      for (let x = gridSize; x < logicalWidth; x += gridSize * 3) {
        for (let y = gridSize; y < logicalHeight; y += gridSize * 3) {
          const glowSize = 4 + Math.sin(time * 0.7 + (x + y) * 0.0005) * 3;
          ctx.beginPath();
          ctx.arc(x, y, glowSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.shadowColor = 'transparent';
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(resizeCanvas);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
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

export default GridBackground;
