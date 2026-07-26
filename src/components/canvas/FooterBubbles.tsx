import { useEffect, useRef } from 'react';

interface Bubble {
  x: number;
  y: number;
  radius: number;
  speed: number;
  opacity: number;
  wobblePhase: number;
}

interface FooterBubblesProps {
  className?: string;
}

export default function FooterBubbles({ className }: FooterBubblesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bubblesRef = useRef<Bubble[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const rafRef = useRef<number>(0);
  const lastSpawnRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const r = parent.getBoundingClientRect();
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const handleMouseMove = (e: MouseEvent) => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const r = parent.getBoundingClientRect();
      mouseRef.current.x = e.clientX - r.left;
      mouseRef.current.y = e.clientY - r.top;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    canvas.parentElement?.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', resize);

    const animate = (time: number) => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      // Spawn
      if (time - lastSpawnRef.current > 200 && bubblesRef.current.length < 40) {
        bubblesRef.current.push({
          x: Math.random() * w,
          y: h + 10,
          radius: Math.random() * 6 + 2,
          speed: Math.random() * 0.8 + 0.3,
          opacity: Math.random() * 0.4 + 0.15,
          wobblePhase: Math.random() * Math.PI * 2,
        });
        lastSpawnRef.current = time;
      }

      bubblesRef.current = bubblesRef.current.filter((b) => {
        b.y -= b.speed;
        b.wobblePhase += 0.03;
        b.x += Math.sin(b.wobblePhase) * 0.5;

        // Cursor repulsion
        const rdx = b.x - mouseRef.current.x;
        const rdy = b.y - mouseRef.current.y;
        const rdist = Math.sqrt(rdx * rdx + rdy * rdy);

        if (rdist < 100) {
          const force = Math.max(0, 1 - rdist / 100) * 3;
          b.x += (rdx / (rdist || 1)) * force;
          b.y -= force * 0.5;
          b.speed *= 1.02;
        }

        if (b.y < -20) return false;

        // Unified bubble style with turquoise colors
        const gradient = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
        gradient.addColorStop(0, `rgba(200, 230, 255, ${b.opacity})`);
        gradient.addColorStop(0.4, `rgba(0, 168, 198, ${b.opacity * 0.6})`);
        gradient.addColorStop(0.8, `rgba(0, 95, 140, ${b.opacity * 0.3})`);
        gradient.addColorStop(1, 'rgba(0, 95, 140, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fill();

        // Rim
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 168, 198, ${b.opacity * 0.35})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();

        return true;
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}
