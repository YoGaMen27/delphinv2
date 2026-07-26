import { useEffect, useRef, useState } from 'react';

const trainers = [
  { photo: '/images/trainer-1.jpg', name: 'Анна Сергеева', role: 'Тренер по начальному обучению' },
  { photo: '/images/trainer-2.jpg', name: 'Дмитрий Волков', role: 'Тренер спортивных групп' },
  { photo: '/images/trainer-3.jpg', name: 'Елена Морская', role: 'Тренер по водному поло' },
  { photo: '/images/trainer-4.jpg', name: 'Игорь Гребцов', role: 'Тренер по гребле' },
];

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="team"
      ref={sectionRef}
      className="relative py-20 lg:py-28 bg-white overflow-hidden"
    >
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="font-body font-bold text-xs tracking-[0.15em] uppercase text-[#005F8C] mb-3">
            НАША КОМАНДА
          </p>
          <h2
            className="font-display font-extrabold text-[#1E293B]"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.2 }}
          >
            Познакомьтесь с тренерами
          </h2>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {trainers.map((trainer, i) => (
            <div
              key={trainer.name}
              className={`group text-center transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + i * 100}ms` }}
            >
              <div className="relative mx-auto mb-4 w-[140px] h-[140px]">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#F39C12] group-hover:scale-105 transition-transform duration-500">
                  <img
                    src={trainer.photo}
                    alt={trainer.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 rounded-full bg-[#005F8C]/0 group-hover:bg-[#005F8C]/20 transition-all duration-300 flex items-center justify-center">
                  <svg
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-8 h-8 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              <h4 className="font-display font-bold text-base text-[#1E293B]">
                {trainer.name}
              </h4>
              <p className="font-body text-sm text-[#64748B] mt-1">
                {trainer.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
