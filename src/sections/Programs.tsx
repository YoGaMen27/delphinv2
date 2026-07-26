import { useEffect, useRef, useState } from 'react';
import { Waves, Trophy, CircleDot, Sailboat } from 'lucide-react';

const programs = [
  {
    color: '#005F8C',
    icon: Waves,
    title: 'Начальное обучение',
    desc: 'Для детей 4–7 лет. Привыкание к воде, базовые навыки плавания, игровые упражнения.',
  },
  {
    color: '#00A8C6',
    icon: Trophy,
    title: 'Спортивные группы',
    desc: 'Для детей 7–12 лет. Техника плавания, подготовка к соревнованиям, физическое развитие.',
  },
  {
    color: '#E84C3D',
    icon: CircleDot,
    title: 'Водное поло',
    desc: 'Командный вид спорта для детей от 10 лет. Развитие выносливости, тактического мышления.',
  },
  {
    color: '#F39C12',
    icon: Sailboat,
    title: 'Гребля и парусный спорт',
    desc: 'Летние программы на акватории реки Амур. Освоение гребных лодок и парусных судов.',
  },
];

export default function Programs() {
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
      id="programs"
      ref={sectionRef}
      className="relative py-20 lg:py-28 bg-white overflow-hidden"
    >
      {/* Decorative circles */}
      <div className="absolute top-10 right-10 w-40 h-40 rounded-full bg-[#005F8C] opacity-[0.05]" />
      <div className="absolute bottom-20 left-20 w-24 h-24 rounded-full bg-[#F39C12] opacity-[0.05]" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="font-body font-bold text-xs tracking-[0.15em] uppercase text-[#005F8C] mb-3">
            НАПРАВЛЕНИЯ
          </p>
          <h2
            className="font-display font-extrabold text-[#1E293B] mb-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.2 }}
          >
            Программы обучения
          </h2>
          <p className="font-body text-lg text-[#64748B] max-w-[500px] mx-auto">
            Выберите подходящую программу для вашего ребёнка
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, i) => {
            const Icon = program.icon;
            return (
              <div
                key={program.title}
                className={`group bg-white rounded-[20px] p-7 shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-transparent hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(26,58,74,0.14)] transition-all duration-300 cursor-pointer ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + i * 100}ms` }}
              >
                {/* Top colored bar */}
                <div
                  className="h-1.5 rounded-full mb-6"
                  style={{ background: program.color }}
                />
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: `${program.color}15` }}
                >
                  <Icon size={32} style={{ color: program.color }} strokeWidth={2} />
                </div>
                <h4 className="font-display font-bold text-lg text-[#1E293B] mb-3">
                  {program.title}
                </h4>
                <p className="font-body text-sm text-[#64748B] leading-relaxed mb-4">
                  {program.desc}
                </p>
                <span
                  className="font-body font-semibold text-sm group-hover:underline"
                  style={{ color: program.color }}
                >
                  Подробнее →
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
