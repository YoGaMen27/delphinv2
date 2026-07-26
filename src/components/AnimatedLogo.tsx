import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { DOLPHIN_PATHS, PIECE_CENTERS } from './DolphinSVG';

interface AnimatedLogoProps {
  size?: number;
  className?: string;
}

export default function AnimatedLogo({ size = 52, className = '' }: AnimatedLogoProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [waveOrigin, setWaveOrigin] = useState<{ x: number; y: number; time: number } | null>(null);
  const mouseTrail = useRef<Array<{ x: number; y: number; time: number }>>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const viewW = 447;
  const viewH = 311;

  const handleMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = viewW / rect.width;
    const scaleY = viewH / rect.height;
    const pos = {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      time: Date.now(),
    };

    mouseTrail.current.push(pos);
    if (mouseTrail.current.length > 5) mouseTrail.current.shift();

    // Calculate velocity
    if (mouseTrail.current.length >= 2) {
      const prev = mouseTrail.current[mouseTrail.current.length - 2];
      const velocity = Math.sqrt((pos.x - prev.x) ** 2 + (pos.y - prev.y) ** 2);
      if (velocity > 15) {
        setWaveOrigin(pos);
      }
    }
  }, []);

  // Auto-clear wave
  useEffect(() => {
    if (!waveOrigin) return;
    const timer = setTimeout(() => setWaveOrigin(null), 600);
    return () => clearTimeout(timer);
  }, [waveOrigin]);

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`} style={{ width: size, height: size * 0.7 }}>
      <svg
        ref={svgRef}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size * 0.7}
        viewBox={`0 0 ${viewW} ${viewH}`}
        onMouseMove={handleMouseMove}
        style={{ cursor: 'default', overflow: 'visible' }}
      >
        {DOLPHIN_PATHS.map((path, i) => {
          const center = PIECE_CENTERS[i];

          let offsetX = 0, offsetY = 0, s = 1;

          if (waveOrigin && center) {
            const dx = center.x - waveOrigin.x;
            const dy = center.y - waveOrigin.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const waveRadius = 180;

            if (dist < waveRadius) {
              const force = Math.sin((1 - dist / waveRadius) * Math.PI) * 0.5;
              // Perpendicular displacement creates wave effect
              offsetX = (dx / (dist || 1)) * force * 20 * center.mass;
              offsetY = (dy / (dist || 1)) * force * 20 * center.mass;
              s = 1 + force * 0.1;
            }
          }

          return (
            <motion.path
              key={i}
              fill={path.fill}
              stroke="none"
              d={path.d}
              initial={{ x: 0, y: 0, scale: 1 }}
              animate={{
                x: offsetX,
                y: offsetY,
                scale: s,
              }}
              transition={{
                type: 'spring',
                stiffness: 180,
                damping: waveOrigin ? 6 : 14,
                mass: center?.mass ?? 1,
              }}
              style={{
                transformOrigin: center
                  ? `${center.x}px ${center.y}px`
                  : '50% 50%',
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}
