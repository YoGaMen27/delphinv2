import { useRef, useEffect, memo } from 'react';

interface Bubble {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  r: number;
  speed: number;
  wobble: number;
  wobbleSpeed: number;
  opacity: number;
  vx: number;
  vy: number;
  trail: { x: number; y: number; opacity: number }[];
  colorPhase: number;
}

const TurbulentBubbles = memo(function TurbulentBubbles({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bubblesRef = useRef<Bubble[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000, vx: 0, vy: 0, prevX: -1000, prevY: -1000 });
  const rafRef = useRef<number>(0);
  const visibleRef = useRef(false);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.offsetWidth * dpr;
      canvas.height = parent.offsetHeight * dpr;
      canvas.style.width = parent.offsetWidth + 'px';
      canvas.style.height = parent.offsetHeight + 'px';
      ctx.scale(dpr, dpr);
    };

    resize();

    const observer = new IntersectionObserver(
      ([entry]) => { visibleRef.current = entry.isIntersecting; },
      { threshold: 0.1 }
    );
    observer.observe(canvas);

    const bubbleCount = 50;
    const w = canvas.width / (window.devicePixelRatio || 1);
    const h = canvas.height / (window.devicePixelRatio || 1);

    for (let i = 0; i < bubbleCount; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      bubblesRef.current.push({
        x, y,
        baseX: x,
        baseY: y,
        r: 3 + Math.random() * 12,
        speed: 0.2 + Math.random() * 0.6,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.008 + Math.random() * 0.015,
        opacity: 0.1 + Math.random() * 0.35,
        vx: 0,
        vy: 0,
        trail: [],
        colorPhase: Math.random(),
      });
    }

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const newX = e.clientX - rect.left;
      const newY = e.clientY - rect.top;
      mouseRef.current.vx = newX - mouseRef.current.prevX;
      mouseRef.current.vy = newY - mouseRef.current.prevY;
      mouseRef.current.prevX = newX;
      mouseRef.current.prevY = newY;
      mouseRef.current.x = newX;
      mouseRef.current.y = newY;
    };
    const onMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000, vx: 0, vy: 0, prevX: -1000, prevY: -1000 };
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseout', onMouseLeave);

    const draw = () => {
      if (!visibleRef.current) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      timeRef.current += 0.016;
      const t = timeRef.current;

      const dpr = window.devicePixelRatio || 1;
      const W = canvas.width / dpr;
      const H = canvas.height / dpr;
      ctx.clearRect(0, 0, W, H);

      const mouse = mouseRef.current;
      const mouseSpeed = Math.sqrt(mouse.vx * mouse.vx + mouse.vy * mouse.vy);
      const turbulenceRadius = 150;

      const bubbles = bubblesRef.current;
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];

        // Turbulent flow field - multiple sine waves
        const flowX = Math.sin(b.baseY * 0.01 + t * 0.5) * 0.8
                    + Math.cos(b.baseX * 0.008 + t * 0.3) * 0.5;
        const flowY = Math.cos(b.baseX * 0.012 + t * 0.4) * 0.6
                    + Math.sin(b.baseY * 0.009 + t * 0.6) * 0.4;

        // Apply turbulent flow to base position
        b.baseX += flowX * b.speed;
        b.baseY += flowY * b.speed * 0.5 - b.speed * 0.3;

        // Wobble
        b.wobble += b.wobbleSpeed;
        const wobbleX = Math.sin(b.wobble) * 15;
        const wobbleY = Math.cos(b.wobble * 0.7) * 10;

        // Mouse turbulence - some bubbles follow, some get pushed away
        const dx = b.x - mouse.x;
        const dy = b.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < turbulenceRadius && dist > 0) {
          const normalizedDist = dist / turbulenceRadius;
          const turbulenceStrength = (1 - normalizedDist) * mouseSpeed * 0.08;

          // Some bubbles follow the mouse (wake effect)
          // Others get pushed away (turbulence)
          const followFactor = Math.sin(b.colorPhase * Math.PI * 2 + t) * 0.5 + 0.5;

          if (followFactor > 0.5) {
            // Follow in wake
            b.vx += (mouse.vx * 0.02 + (dx / dist) * turbulenceStrength * 0.3) * (1 - normalizedDist);
            b.vy += (mouse.vy * 0.02 + (dy / dist) * turbulenceStrength * 0.3) * (1 - normalizedDist);
          } else {
            // Push away (turbulence)
            b.vx -= (dx / dist) * turbulenceStrength * 0.5;
            b.vy -= (dy / dist) * turbulenceStrength * 0.5;
          }
        }

        // Apply velocity with damping
        b.vx *= 0.96;
        b.vy *= 0.96;
        b.baseX += b.vx;
        b.baseY += b.vy;

        // Wrap around edges
        if (b.baseY < -b.r) { b.baseY = H + b.r; b.baseX = Math.random() * W; }
        if (b.baseY > H + b.r) { b.baseY = -b.r; b.baseX = Math.random() * W; }
        if (b.baseX < -b.r) b.baseX = W + b.r;
        if (b.baseX > W + b.r) b.baseX = -b.r;

        // Final position
        b.x = b.baseX + wobbleX;
        b.y = b.baseY + wobbleY;

        // Trail
        b.trail.push({ x: b.x, y: b.y, opacity: b.opacity });
        if (b.trail.length > 4) b.trail.shift();

        // Color: turquoise to mint variation
        const hue = 174 + Math.sin(b.colorPhase * Math.PI * 2 + t * 0.3) * 15;
        const sat = 70 + Math.sin(b.wobble) * 15;
        const light = 45 + Math.sin(t * 0.5 + b.colorPhase * 3) * 10;

        // Draw trail
        for (let j = 0; j < b.trail.length - 1; j++) {
          const trailAlpha = (j / b.trail.length) * b.opacity * 0.2;
          ctx.beginPath();
          ctx.arc(b.trail[j].x, b.trail[j].y, b.r * (j / b.trail.length) * 0.6, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${hue}, ${sat}%, ${light}%, ${trailAlpha})`;
          ctx.fill();
        }

        // Bubble body
        const grad = ctx.createRadialGradient(
          b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.05,
          b.x, b.y, b.r
        );
        grad.addColorStop(0, `hsla(${hue}, ${sat}%, ${light + 30}%, ${b.opacity + 0.1})`);
        grad.addColorStop(0.5, `hsla(${hue}, ${sat}%, ${light}%, ${b.opacity * 0.5})`);
        grad.addColorStop(1, `hsla(${hue}, ${sat}%, ${light - 10}%, ${b.opacity * 0.1})`);

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Rim
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(${hue}, ${sat}%, ${light + 20}%, ${b.opacity * 0.4})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();

        // Highlight
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${b.opacity + 0.1})`;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseout', onMouseLeave);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      aria-hidden="true"
    />
  );
});

export default TurbulentBubbles;
