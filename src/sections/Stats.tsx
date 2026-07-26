import { useEffect, useRef, useState } from 'react';
import TurbulentBubbles from '@/components/canvas/TurbulentBubbles';

function useCountUp(end: number, started: boolean) {
  const [value, setValue] = useState(0);
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    if (!started) return;
    startTime.current = null;

    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const progress = Math.min((timestamp - startTime.current) / 2000, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [end, started]);

  return value;
}

const stats = [
  { end: 12, suffix: '+', label: 'ЛЕТ ОПЫТА', desc: 'Более 12 лет мы обучаем плаванию и помогаем детям достигать спортивных целей' },
  { end: 5000, suffix: '+', label: 'ДОВОЛЬНЫХ КЛИЕНТОВ', desc: 'Тысячи детей научились плавать и полюбили спорт' },
  { end: 20, suffix: '+', label: 'ПРОФЕССИОНАЛЬНЫХ ТРЕНЕРОВ', desc: 'Сертифицированные специалисты с многолетним опытом работы' },
];

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setTimeout(() => setStarted(true), 200);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const val1 = useCountUp(stats[0].end, started);
  const val2 = useCountUp(stats[1].end, started);
  const val3 = useCountUp(stats[2].end, started);
  const values = [val1, val2, val3];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{ background: '#0F2937' }}
    >
      {/* Turbulent bubbles canvas */}
      <div className="absolute inset-0 z-0">
        <TurbulentBubbles />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Overline */}
        <p
          className={`font-body font-bold text-xs tracking-[0.15em] uppercase text-center mb-12 transition-all duration-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ color: 'hsl(var(--accent))' }}
        >
          ЦИФРЫ ГОВОРЯТ САМИ ЗА СЕБЯ
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 text-center">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${0.2 + i * 0.2}s` }}
            >
              <span
                className="font-display font-black gradient-text"
                style={{
                  fontSize: 'clamp(3.5rem, 8vw, 6.5rem)',
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                }}
              >
                {values[i]}{stat.suffix}
              </span>
              <span className="font-display font-bold text-lg uppercase tracking-[0.1em] text-white mt-3">
                {stat.label}
              </span>
              <p className="font-body text-base leading-relaxed mt-3 max-w-[320px]" style={{ color: 'rgba(255,255,255,0.7)' }}>
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
