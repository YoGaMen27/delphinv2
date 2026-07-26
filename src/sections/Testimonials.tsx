import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: 'Артём боялся воды, а после месяца занятий с Анной Сергеевной не хочет выходить из бассейна! Отличный подход к детям.',
    name: 'Марина К.',
    detail: 'мама Артёма, 7 лет',
  },
  {
    quote: 'Профессиональные тренеры, чистый бассейн, удобное расписание. Дочь занимается 2 года и уже участвует в соревнованиях.',
    name: 'Ольга П.',
    detail: 'мама Софии, 9 лет',
  },
  {
    quote: 'Сын ходит на водное поло — ему нравится и командный дух, и физическая нагрузка. Тренеры настоящие профессионалы.',
    name: 'Алексей В.',
    detail: 'папа Максима, 11 лет',
  },
  {
    quote: 'Мы пробовали три школы плавания, но «Дельфин» — лучший! Младший сын освоил кроль за два месяца.',
    name: 'Ирина С.',
    detail: 'мама Миши, 6 лет',
  },
  {
    quote: 'Отличная атмосфера, внимательные тренеры, современный бассейн. Рекомендую всем родителям!',
    name: 'Наталья Д.',
    detail: 'мама Полины, 8 лет',
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const prev = () => setActiveIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  const getIndex = (offset: number) => {
    const idx = activeIndex + offset;
    if (idx < 0) return testimonials.length + idx;
    if (idx >= testimonials.length) return idx - testimonials.length;
    return idx;
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-20 lg:py-28 pastel-gradient overflow-hidden"
    >
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="font-body font-bold text-xs tracking-[0.15em] uppercase text-[#00A8C6] mb-3">
            ОТЗЫВЫ
          </p>
          <h2
            className="font-display font-extrabold text-[#1E293B]"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.2 }}
          >
            Что говорят родители
          </h2>
        </div>

        {/* Carousel */}
        <div className={`relative transition-all duration-700 delay-200 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[-1, 0, 1].map((offset) => {
              const t = testimonials[getIndex(offset)];
              return (
                <div
                  key={`${activeIndex}-${offset}`}
                  className={`bg-white rounded-[20px] p-7 shadow-[0_4px_16px_rgba(26,58,74,0.08)] transition-all duration-500 ${
                    offset === 0 ? 'md:scale-105 md:shadow-[0_8px_24px_rgba(26,58,74,0.12)]' : 'md:opacity-80'
                  }`}
                >
                  <Quote size={28} className="text-[#F39C12] opacity-40 mb-4" strokeWidth={2} />
                  <p className="font-body text-base text-[#1E293B] italic leading-relaxed mb-5">
                    «{t.quote}»
                  </p>
                  <div className="border-t border-[#E2E8F0] pt-4">
                    <div className="font-display font-bold text-sm text-[#1E293B]">
                      {t.name}
                    </div>
                    <div className="font-body text-xs text-[#64748B] mt-0.5">
                      {t.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border-2 border-[#005F8C] flex items-center justify-center text-[#005F8C] hover:bg-[#005F8C] hover:text-white transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === activeIndex ? 'bg-[#005F8C] w-6' : 'bg-[#E2E8F0]'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border-2 border-[#005F8C] flex items-center justify-center text-[#005F8C] hover:bg-[#005F8C] hover:text-white transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
