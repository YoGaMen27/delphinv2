import React, { useRef, useEffect, useCallback } from 'react';

interface Bubble {
  x: number;
  y: number;
  radius: number;
  speed: number;
  driftAmp: number;
  driftFreq: number;
  driftPhase: number;
  life: number;
  maxLife: number;
  opacity: number;
}

interface CursorBubblesProps {
  maxBubbles?: number;
  bubbleColor?: [number, number, number];
  rimColor?: [number, number, number];
  style?: React.CSSProperties;
  className?: string;
}

const CursorBubbles: React.FC<CursorBubblesProps> = ({
  maxBubbles = 80,
  bubbleColor = [0, 95, 140],
  rimColor = [0, 168, 198],
  style,
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bubblesRef = useRef<Bubble[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000, moving: false, lastMoveTime: 0 });
  const rafRef = useRef<number>(0);

  const spawnBubble = useCallback((x: number, y: number) => {
    const bubbles = bubblesRef.current;
    if (bubbles.length >= maxBubbles) return;

    bubbles.push({
      x,
      y,
      radius: 3 + Math.random() * 5,
      speed: 0.5 + Math.random() * 1.0,
      driftAmp: 0.3 + Math.random() * 0.5,
      driftFreq: 0.02 + Math.random() * 0.03,
      driftPhase: Math.random() * Math.PI * 2,
      life: 0,
      maxLife: 3000 + Math.random() * 3500,
      opacity: 1,
    });
  }, [maxBubbles]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    resizeCanvas();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.moving = true;
      mouseRef.current.lastMoveTime = performance.now();

      spawnBubble(mouseRef.current.x, mouseRef.current.y);
      if (Math.random() > 0.5) {
        spawnBubble(
          mouseRef.current.x + (Math.random() - 0.5) * 20,
          mouseRef.current.y + (Math.random() - 0.5) * 20
        );
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      if (!touch) return;
      mouseRef.current.x = touch.clientX - rect.left;
      mouseRef.current.y = touch.clientY - rect.top;
      mouseRef.current.moving = true;
      mouseRef.current.lastMoveTime = performance.now();
      spawnBubble(mouseRef.current.x, mouseRef.current.y);
    };

    const handleResize = () => resizeCanvas();

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('resize', handleResize);

    const animate = (timestamp: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const mouse = mouseRef.current;

      if (!mouse.moving && bubblesRef.current.length < maxBubbles && mouse.x > 0) {
        if (Math.random() < 0.3) {
          spawnBubble(
            mouse.x + (Math.random() - 0.5) * 30,
            mouse.y + (Math.random() - 0.5) * 30
          );
        }
      }

      if (performance.now() - mouse.lastMoveTime > 100) {
        mouse.moving = false;
      }

      const bubbles = bubblesRef.current;
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.life += 16;

        if (b.life >= b.maxLife) {
          bubbles.splice(i, 1);
          continue;
        }

        b.y -= b.speed;
        const tSec = timestamp / 1000;
        b.x += Math.sin(tSec * b.driftFreq * 60 + b.driftPhase) * b.driftAmp;

        const lr = b.life / b.maxLife;
        if (lr < 0.1) {
          b.opacity = lr / 0.1;
        } else if (lr > 0.9) {
          b.opacity = (1 - lr) / 0.1;
        } else {
          b.opacity = 1;
        }

        ctx.save();
        ctx.globalAlpha = b.opacity * 0.6;

        const grad = ctx.createRadialGradient(
          b.x - b.radius * 0.3, b.y - b.radius * 0.3, b.radius * 0.1,
          b.x, b.y, b.radius
        );
        grad.addColorStop(0, `rgba(${rimColor[0]}, ${rimColor[1]}, ${rimColor[2]}, 0.5)`);
        grad.addColorStop(0.5, `rgba(${bubbleColor[0]}, ${bubbleColor[1]}, ${bubbleColor[2]}, 0.15)`);
        grad.addColorStop(1, `rgba(${bubbleColor[0]}, ${bubbleColor[1]}, ${bubbleColor[2]}, 0.02)`);

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.globalAlpha = b.opacity * 0.3;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rimColor[0]}, ${rimColor[1]}, ${rimColor[2]}, 0.6)`;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        ctx.globalAlpha = b.opacity * 0.4;
        ctx.beginPath();
        ctx.arc(
          b.x - b.radius * 0.35,
          b.y - b.radius * 0.35,
          b.radius * 0.25,
          0, Math.PI * 2
        );
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.fill();

        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [spawnBubble, maxBubbles, bubbleColor, rimColor]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        ...style,
      }}
    />
  );
};

export default CursorBubbles;
