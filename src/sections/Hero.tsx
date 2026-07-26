import { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Award, Clock, Trophy, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import FluidRibbon from '@/components/canvas/FluidRibbon';
import CursorBubbles from '@/components/canvas/CursorBubbles';

interface Slide {
  badge: { text: string; icon: React.ReactNode };
  title: string;
  subtitle: string;
  buttons: { label: string; variant: 'primary' | 'secondary'; to: string }[];
}

const slides: Slide[] = [
  {
    badge: { text: 'Для граждан 55+ и 60+', icon: <Heart size={14} /> },
    title: 'Хабаровское долголетие — бесплатные занятия',
    subtitle: 'До 4 досуговых занятий в месяц: плавание, йога, танцы, ОФП. Для граждан старшего поколения Хабаровского края.',
    buttons: [
      { label: 'Узнать подробнее', variant: 'primary', to: '/longevity' },
      { label: 'Как стать участником', variant: 'secondary', to: '/longevity#how-to-join' },
    ],
  },
  {
    badge: { text: 'Школа олимпийского резерва', icon: <Award size={14} /> },
    title: 'СШОР «Дельфин» — школа олимпийского резерва',
    subtitle: 'Воспитание чемпионов с 1967 года. Профессиональная подготовка пловцов всех возрастов.',
    buttons: [
      { label: 'Записаться онлайн', variant: 'primary', to: '/enrollment' },
      { label: 'Узнать больше', variant: 'secondary', to: '/sveden/common' },
    ],
  },
  {
    badge: { text: 'С 3 лет и старше', icon: <Clock size={14} /> },
    title: 'Обучение плаванию для детей от 3 лет',
    subtitle: 'Группы для всех уровней — от первых шагов в воде до спортивных разрядов.',
    buttons: [
      { label: 'Выбрать группу', variant: 'primary', to: '/services/groups' },
      { label: 'Расписание', variant: 'secondary', to: '/schedule' },
    ],
  },
  {
    badge: { text: 'Спортивные достижения', icon: <Trophy size={14} /> },
    title: 'Подготовка чемпионов',
    subtitle: 'Призёры всероссийских и международных соревнований.',
    buttons: [
      { label: 'Наши достижения', variant: 'primary', to: '/achievements' },
      { label: 'Соревнования', variant: 'secondary', to: '/competitions' },
    ],
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const autoplayKeyRef = useRef(0);

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrent(index);
      autoplayKeyRef.current += 1;
      setTimeout(() => setIsAnimating(false), 700);
    },
    [isAnimating]
  );

  const goNext = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, goTo]);

  const goPrev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length);
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [autoplayKeyRef.current]);

  const slide = slides[current];

  return (
    <section className="relative -mt-[72px] pt-[72px] min-h-[calc(100vh+72px)] flex items-center overflow-hidden">
      <FluidRibbon />
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{ background: 'linear-gradient(180deg, rgba(26,58,74,0.3) 0%, rgba(26,58,74,0.6) 100%)' }}
      />
      <div className="relative z-[3] w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-24 pointer-events-none">
        <div className="text-center lg:text-left max-w-[800px] mx-auto lg:mx-0">
          <div
            key={`badge-${current}`}
            className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-white text-xs uppercase tracking-wider font-body font-bold mb-6 animate-[fadeInUp_0.6s_ease-out_both]"
          >
            {slide.badge.icon}
            {slide.badge.text}
          </div>
          <h1
            key={`title-${current}`}
            className="font-display font-black text-white leading-tight mb-6 animate-[fadeInUp_0.6s_ease-out_0.1s_both]"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.01em' }}
          >
            {slide.title}
          </h1>
          <p
            key={`subtitle-${current}`}
            className="font-body text-lg text-white/85 mb-8 max-w-[600px] mx-auto lg:mx-0 animate-[fadeInUp_0.6s_ease-out_0.2s_both]"
          >
            {slide.subtitle}
          </p>
          <div
            key={`buttons-${current}`}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-[fadeInUp_0.6s_ease-out_0.3s_both]"
          >
            {slide.buttons.map((btn) =>
              btn.variant === 'primary' ? (
                <Link
                  key={btn.label}
                  to={btn.to}
                  className="font-display font-black text-base text-[#1E293B] bg-gradient-to-r from-[#F39C12] to-[#E84C3D] px-8 py-4 rounded-[20px] shadow-[0_4px_12px_rgba(255,217,61,0.3)] hover:scale-105 hover:shadow-[0_6px_20px_rgba(255,217,61,0.4)] transition-all duration-250 pointer-events-auto inline-block text-center"
                >
                  {btn.label}
                </Link>
              ) : (
                <Link
                  key={btn.label}
                  to={btn.to}
                  className="font-display font-bold text-base text-white border-2 border-white/50 px-8 py-4 rounded-[20px] hover:bg-white hover:text-[#0F2937] transition-all duration-250 pointer-events-auto inline-block text-center"
                >
                  {btn.label}
                </Link>
              )
            )}
          </div>
          <div className="flex items-center justify-center lg:justify-start gap-4 mt-12 pointer-events-auto">
            <button
              onClick={goPrev}
              className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-all duration-200"
              aria-label="Предыдущий слайд"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goTo(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === current ? 'bg-[#F39C12] w-8' : 'bg-white/35 w-2.5 hover:bg-white/55'
                  }`}
                  aria-label={`Слайд ${idx + 1}`}
                />
              ))}
            </div>
            <button
              onClick={goNext}
              className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-all duration-200"
              aria-label="Следующий слайд"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 z-[4] pointer-events-none">
        <CursorBubbles
          maxBubbles={80}
          style={{ position: 'absolute', inset: 0 }}
        />
      </div>
    </section>
  );
}
