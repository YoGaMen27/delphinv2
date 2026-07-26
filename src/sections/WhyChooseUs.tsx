import { useEffect, useRef, useState } from 'react';
import { ShieldCheck, UserCheck, Trophy, Heart, Clock, Star } from 'lucide-react';

const advantages = [
  { icon: ShieldCheck, color: '#005F8C', title: 'Безопасность превыше всего', desc: 'Современные системы очистки воды, квалифицированные спасатели, индивидуальный подход к каждому ребёнку.' },
  { icon: UserCheck, color: '#00A8C6', title: 'Профессиональные тренеры', desc: 'Все тренеры имеют высшее спортивное образование и опыт работы с детьми от 5 лет.' },
  { icon: Trophy, color: '#F39C12', title: 'Олимпийский резерв', desc: 'Школа олимпийского резерва — мы готовим чемпионов. Наши выпускники участвуют в международных соревнованиях.' },
  { icon: Heart, color: '#E84C3D', title: 'Индивидуальный подход', desc: 'Малые группы до 8 человек. Персональная программа обучения для каждого ребёнка.' },
  { icon: Clock, color: '#005F8C', title: 'Удобное расписание', desc: 'Занятия с 7:00 до 22:20, семь дней в неделю. Выберите удобное время для всей семьи.' },
  { icon: Star, color: '#F39C12', title: 'Пробное занятие бесплатно', desc: 'Приходите на первое пробное занятие абсолютно бесплатно. Оцените наш подход сами.' },
];

export default function WhyChooseUs() {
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
      id="whyus"
      ref={sectionRef}
      className="relative py-20 lg:py-28 pastel-gradient overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-[#005F8C] opacity-[0.05] blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-56 h-56 rounded-full bg-[#F39C12] opacity-[0.05] blur-[100px]" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="font-body font-bold text-xs tracking-[0.15em] uppercase text-[#00A8C6] mb-3">
            ПОЧЕМУ МЫ
          </p>
          <h2
            className="font-display font-extrabold text-[#1E293B]"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.2 }}
          >
            Доверьте нам своего ребёнка
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((adv, i) => {
            const Icon = adv.icon;
            return (
              <div
                key={adv.title}
                className={`flex gap-4 transition-all duration-700 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + i * 80}ms` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${adv.color}15` }}
                >
                  <Icon size={24} style={{ color: adv.color }} strokeWidth={2} />
                </div>
                <div>
                  <h5 className="font-display font-bold text-base text-[#1E293B] mb-2">
                    {adv.title}
                  </h5>
                  <p className="font-body text-sm text-[#64748B] leading-relaxed">
                    {adv.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
