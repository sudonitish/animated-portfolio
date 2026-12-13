"use client";

import { useEffect, useRef } from "react";


const WaveBackground = () => {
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
      logicalWidth = Math.floor(canvas.width / dpr);
      logicalHeight = Math.floor(canvas.height / dpr);
    };

    let time = 0;

    const animate = () => {


      ctx.clearRect(0, 0, logicalWidth, logicalHeight);
      ctx.fillStyle = 'rgba(3, 7, 18, 1)';
      ctx.fillRect(0, 0, logicalWidth, logicalHeight);

      for (let layer = 0; layer < 4; layer++) {
        ctx.beginPath();
        ctx.moveTo(0, logicalHeight);

        const amplitude = 60 + layer * 25;
        const frequency = 0.008 + layer * 0.004;
        const phase = time * 0.008 + layer * Math.PI / 2;

        const wavePoints: Array<[number, number]> = [];
        for (let x = 0; x <= logicalWidth; x += 5) {
          const y = logicalHeight / 2 +
            Math.sin(x * frequency + phase) * amplitude +
            Math.sin(x * frequency * 2 + phase * 1.5) * amplitude / 2;
          ctx.lineTo(x, y);
          wavePoints.push([x, y]);
        }

        ctx.lineTo(logicalWidth, logicalHeight);
        ctx.closePath();

        const gradient = ctx.createLinearGradient(0, 0, 0, logicalHeight);
        // Enhanced opacities for better visibility
        const opacities = [0.28, 0.26, 0.24, 0.22];
        const colors = [
          `rgba(59, 130, 246, ${opacities[layer]})`,
          `rgba(168, 85, 247, ${opacities[layer]})`,
          `rgba(236, 72, 153, ${opacities[layer]})`,
          `rgba(99, 102, 241, ${opacities[layer]})`,
        ];

        gradient.addColorStop(0, colors[layer]);
        gradient.addColorStop(1, 'rgba(3, 7, 18, 0)');

        ctx.fillStyle = gradient;
        ctx.fill();

        // Enhanced shimmer highlights on wave lines
        ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < wavePoints.length; i += 3) {
          const [x, y] = wavePoints[i];
          if (i === 0) ctx.moveTo(x, y - 1);
          else ctx.lineTo(x, y - 1);
        }
        ctx.stroke();
      }

      // Static accent points at wave intersections for visual interest
      for (let layer = 0; layer < 3; layer++) {
        ctx.fillStyle = `rgba(255, 255, 255, ${0.15 - layer * 0.04})`;
        for (let x = 100; x < logicalWidth; x += 150) {
          const amplitude = 60 + layer * 25;
          const frequency = 0.008 + layer * 0.004;
          const phase = time * 0.008 + layer * Math.PI / 2;
          const y = logicalHeight / 2 +
            Math.sin(x * frequency + phase) * amplitude +
            Math.sin(x * frequency * 2 + phase * 1.5) * amplitude / 2;

          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      time += 1;
      animationId = requestAnimationFrame(animate);
    };

    // init
    resizeCanvas();
    animationId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeCanvas();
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

export default WaveBackground;