import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Разовое посещение',
    price: '600',
    popular: false,
    color: '#1E293B',
    features: [
      'Одно занятие в группе',
      'Доступ ко всем зонам бассейна',
      'Аренда шкафчика',
    ],
  },
  {
    name: 'Абонемент 8 занятий',
    price: '4 000',
    oldPrice: '4 800',
    popular: true,
    color: '#005F8C',
    features: [
      '8 занятий в группе',
      'Гибкий график посещений',
      'Бесплатная консультация тренера',
      'Скидка 10% на следующий абонемент',
    ],
  },
  {
    name: 'Абонемент 12 занятий',
    price: '5 400',
    oldPrice: '6 000',
    popular: false,
    color: '#1E293B',
    features: [
      '12 занятий в группе',
      'Гибкий график',
      '2 бонусных занятия',
      'Скидка 15% на следующий абонемент',
    ],
  },
];

export default function Pricing() {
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
      id="pricing"
      ref={sectionRef}
      className="relative py-20 lg:py-28"
      style={{ background: '#F8FAFC' }}
    >
      <div className="relative max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="font-body font-bold text-xs tracking-[0.15em] uppercase text-[#E84C3D] mb-3">
            СТОИМОСТЬ
          </p>
          <h2
            className="font-display font-extrabold text-[#1E293B] mb-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.2 }}
          >
            Прозрачные цены
          </h2>
          <p className="font-body text-lg text-[#64748B]">
            Выберите подходящий формат занятий
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-[20px] p-7 shadow-[0_4px_16px_rgba(26,58,74,0.08)] transition-all duration-700 ${
                plan.popular ? 'md:-translate-y-3 shadow-[0_8px_32px_rgba(26,58,74,0.12)] border-t-4 border-[#005F8C]' : ''
              } ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${200 + i * 100}ms` }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="font-body font-bold text-xs uppercase tracking-wider text-[#1E293B] bg-[#F39C12] px-4 py-1.5 rounded-full">
                    Популярный
                  </span>
                </div>
              )}

              <h4 className="font-display font-bold text-lg text-[#1E293B] mt-3 mb-4">
                {plan.name}
              </h4>

              <div className="flex items-baseline gap-2 mb-6">
                <span
                  className="font-display font-black text-[40px]"
                  style={{ color: plan.color }}
                >
                  {plan.price}
                </span>
                <span className="font-body text-base text-[#64748B]">₽</span>
                {plan.oldPrice && (
                  <span className="font-body text-sm text-[#64748B] line-through ml-2">
                    {plan.oldPrice} ₽
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-7">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={18} className="text-[#27AE60] shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="font-body text-sm text-[#64748B]">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3.5 rounded-[16px] font-display font-bold text-sm transition-all duration-250 ${
                  plan.popular
                    ? 'text-white bg-[#005F8C] shadow-[0_4px_12px_rgba(0,188,212,0.3)] hover:bg-[#005F8C] hover:shadow-[0_6px_16px_rgba(0,188,212,0.4)] hover:-translate-y-0.5'
                    : 'text-[#005F8C] border-2 border-[#005F8C] hover:bg-[#005F8C] hover:text-white'
                }`}
              >
                Выбрать
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
