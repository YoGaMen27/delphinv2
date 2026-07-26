import { useEffect, useRef, useState } from 'react';

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="relative py-20 lg:py-24 overflow-hidden"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 dolphin-gradient" />
      
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white opacity-[0.08]" />
      <div className="absolute bottom-10 right-20 w-48 h-48 rounded-full bg-white opacity-[0.05]" />
      <div className="absolute top-1/2 left-1/3 w-24 h-24 rounded-full bg-[#F39C12] opacity-[0.1] blur-[40px]" />

      <div className="relative max-w-[700px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className={`font-display font-black text-white mb-5 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.2 }}
        >
          Запишите ребёнка на бесплатное пробное занятие!
        </h2>
        <p
          className={`font-body text-lg text-white/90 mb-8 transition-all duration-700 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          Оставьте заявку прямо сейчас и получите первое занятие абсолютно бесплатно
        </p>
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <button
            onClick={() => document.querySelector('#hero')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-display font-black text-base text-[#005F8C] bg-white px-10 py-4 rounded-[20px] shadow-[0_6px_20px_rgba(0,0,0,0.15)] hover:scale-105 hover:shadow-[0_8px_28px_rgba(0,0,0,0.2)] transition-all duration-250"
          >
            Записаться сейчас
          </button>
        </div>
        <p
          className={`font-body font-semibold text-base text-white/90 mt-6 transition-all duration-700 delay-300 ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Или позвоните:{' '}
          <a href="tel:+74212777777" className="underline hover:text-white transition-colors">
            +7 (4212) 77-77-77
          </a>
        </p>
      </div>
    </section>
  );
}
