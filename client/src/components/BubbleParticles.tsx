/**
 * DESIGN: Deep Current — Ocean Depth Aesthetic
 * Floating bubble particles that drift upward like underwater bubbles.
 * Creates immersive deep ocean atmosphere.
 */
import { useEffect, useRef } from "react";

interface Bubble {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  wobble: number;
  wobbleSpeed: number;
}

export default function BubbleParticles({ count = 20, intensity = 1 }: { count?: number; intensity?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bubblesRef = useRef<Bubble[]>([]);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    // Initialize bubbles
    bubblesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: canvas.offsetHeight + Math.random() * 100,
      size: 1 + Math.random() * 3,
      speed: 0.2 + Math.random() * 0.8,
      opacity: 0.1 + Math.random() * 0.4,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.01 + Math.random() * 0.02,
    }));

    const animate = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      bubblesRef.current.forEach((b) => {
        b.y -= b.speed * intensity;
        b.wobble += b.wobbleSpeed;
        const wx = Math.sin(b.wobble) * 20;

        if (b.y < -10) {
          b.y = h + 10;
          b.x = Math.random() * w;
        }

        ctx.beginPath();
        ctx.arc(b.x + wx, b.y, b.size, 0, Math.PI * 2);
        ctx.fillStyle = `oklch(0.72 0.15 195 / ${b.opacity * intensity})`;
        ctx.fill();

        // Subtle glow
        ctx.beginPath();
        ctx.arc(b.x + wx, b.y, b.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = `oklch(0.72 0.15 195 / ${b.opacity * 0.15 * intensity})`;
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [count, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}
