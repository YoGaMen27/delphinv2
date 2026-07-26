import { useEffect, useRef, useState } from 'react';
import { Waves, Users, CircleDot, Sailboat } from 'lucide-react';

const departments = [
  {
    stripeColor: '#0057B8',
    icon: Waves,
    title: 'Спортивное плавание',
    desc: 'Олимпийский вид спорта. Подготовка спортсменов начального, тренировочного и совершенствующего этапов. Возраст: от 7 до 18 лет.',
    badgeBg: '#FFF8E1',
    badgeText: '#FF8F00',
    badgeBorder: '#F39C12',
    badgeLabel: 'Олимпийский вид',
  },
  {
    stripeColor: '#005F8C',
    icon: Users,
    title: 'Плавание общефизкультурное',
    desc: 'Обучение плаванию детей и взрослых. Начальный и продвинутый уровни. Возраст: от 3 лет.',
    badgeBg: '#E8F5E9',
    badgeText: '#27AE60',
    badgeBorder: '#A5D6A7',
    badgeLabel: 'Для всех',
  },
  {
    stripeColor: '#FFB81C',
    icon: CircleDot,
    title: 'Водное поло',
    desc: 'Командный вид спорта в воде. Развитие выносливости и командного взаимодействия. Возраст: от 10 лет.',
    badgeBg: '#E3F2FD',
    badgeText: '#005F8C',
    badgeBorder: '#81D4FA',
    badgeLabel: 'Командный',
  },
  {
    stripeColor: '#2E7D32',
    icon: Sailboat,
    title: 'Гребля на байдарках и каноэ',
    desc: 'Гребные виды спорта. Обучение технике гребли, участие в соревнованиях. Возраст: от 9 лет.',
    badgeBg: '#E3F2FD',
    badgeText: '#005F8C',
    badgeBorder: '#81D4FA',
    badgeLabel: 'Гребные',
  },
];

export default function Departments() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="departments"
      ref={sectionRef}
      className="relative py-20 lg:py-28 bg-[hsl(var(--card))] overflow-hidden"
    >
      {/* Decorative circles */}
      <div className="absolute top-10 right-10 w-40 h-40 rounded-full bg-[hsl(var(--primary))] opacity-[0.05]" />
      <div className="absolute bottom-20 left-20 w-24 h-24 rounded-full bg-[hsl(var(--accent))] opacity-[0.05]" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="font-body font-bold text-xs tracking-[0.15em] uppercase text-[hsl(var(--primary))] mb-3">
            НАПРАВЛЕНИЯ
          </p>
          <h2
            className="font-display font-extrabold text-[hsl(var(--foreground))] mb-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.2 }}
          >
            Отделения
          </h2>
          <p className="font-body text-lg text-[hsl(var(--muted-foreground))] max-w-[700px] mx-auto">
            Четыре направления подготовки — от обучения плаванию до высшего спортивного мастерства
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dept, i) => {
            const Icon = dept.icon;
            const delays = [200, 300, 400, 500];
            return (
              <div
                key={dept.title}
                className={`group bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-[20px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-7 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(26,58,74,0.14)] transition-all duration-300 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${delays[i]}ms` }}
              >
                {/* Top colored stripe */}
                <div
                  className="h-1.5 rounded-t-[20px] -mt-7 -mx-7 mb-6"
                  style={{ background: dept.stripeColor }}
                />

                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: `${dept.stripeColor}15` }}
                >
                  <Icon size={32} style={{ color: dept.stripeColor }} strokeWidth={2} />
                </div>

                {/* Title */}
                <h4 className="font-display font-bold text-lg text-[hsl(var(--foreground))] mb-3">
                  {dept.title}
                </h4>

                {/* Description */}
                <p className="font-body text-sm text-[hsl(var(--muted-foreground))] leading-relaxed mb-4">
                  {dept.desc}
                </p>

                {/* Badge */}
                <span
                  className="inline-block font-body font-semibold text-xs px-3 py-1 rounded-full border"
                  style={{
                    background: dept.badgeBg,
                    color: dept.badgeText,
                    borderColor: dept.badgeBorder,
                  }}
                >
                  {dept.badgeLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
