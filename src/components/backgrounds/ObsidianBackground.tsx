import { useEffect, useRef } from "react";


const ObsidianBackground = () => {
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

    const animate = () => {
      time += 0.004;

      // Minimal Dark: Subtle breathing effect on a deep dark base
      // Base color: Very dark slate/blue (approx rgb(10, 15, 20))
      // Breathing: Vary slightly to rgb(15, 20, 30)

      const breathe = Math.sin(time * 0.5) * 0.5 + 0.5; // 0 to 1

      // Interpolate between dark and slightly less dark
      const r = 5 + breathe * 5;   // 5-10
      const g = 10 + breathe * 5;  // 10-15
      const b = 15 + breathe * 8;  // 15-23

      ctx.clearRect(0, 0, logicalWidth, logicalHeight);
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillRect(0, 0, logicalWidth, logicalHeight);

      animationId = requestAnimationFrame(animate);
    };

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
      className="fixed top-0 left-0 w-full h-full -z-10"
    />
  );
};

export default ObsidianBackground;