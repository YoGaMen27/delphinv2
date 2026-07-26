import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Clock } from 'lucide-react';

const announcements = [
  {
    date: '15 марта 2026',
    time: '10:00',
    title: 'Открытый чемпионат Хабаровского края по плаванию',
    location: 'г. Хабаровск, СШОР «Дельфин»',
    category: 'Соревнования',
    categoryColor: 'bg-[hsl(var(--primary))]',
  },
  {
    date: '1 сентября 2026',
    time: '9:00',
    title: 'Открытие нового учебного сезона 2026/2027',
    location: 'СШОР «Дельфин», ул. Королёва, 4В',
    category: 'Событие',
    categoryColor: 'bg-[hsl(var(--accent))]',
  },
  {
    date: '5 апреля 2026',
    time: '11:00',
    title: 'Всероссийские соревнования «Юный пловец»',
    location: 'г. Москва, Олимпийский бассейн',
    category: 'Соревнования',
    categoryColor: 'bg-[hsl(var(--destructive))]',
  },
];

export default function HomeAnnouncements() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-16 lg:py-20 bg-[hsl(var(--muted))]" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between mb-10 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <div>
            <span className="text-[hsl(var(--primary))] text-xs uppercase tracking-wider font-bold">Анонсы</span>
            <h2 className="font-display font-black text-[hsl(var(--foreground))] text-2xl lg:text-3xl mt-1">Ближайшие события</h2>
          </div>
          <Link to="/competitions" className="hidden sm:inline-flex items-center gap-2 text-[hsl(var(--primary))] font-medium hover:underline">
            Все события <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-4">
          {announcements.map((item, i) => (
            <div
              key={i}
              className={`bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-[0_8px_24px_rgba(26,58,74,0.14)] transition-all duration-300 cursor-pointer group ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              style={{ transitionDelay: `${200 + i * 100}ms`, transitionDuration: '700ms' }}
            >
              <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                <div className="w-16 h-16 rounded-[12px] bg-gradient-to-br from-[#005F8C] to-[#00A8C6] flex flex-col items-center justify-center text-white">
                  <span className="text-xs font-medium">{item.date.split(' ')[1]}</span>
                  <span className="text-xl font-display font-bold">{item.date.split(' ')[0]}</span>
                </div>
                <span className={`${item.categoryColor} text-white text-xs px-2.5 py-1 rounded-full font-medium`}>
                  {item.category}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
                  {item.title}
                </h3>
                <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-[hsl(var(--muted-foreground))]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {item.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {item.location}
                  </span>
                </div>
              </div>

              <ArrowRight className="w-5 h-5 text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--primary))] group-hover:translate-x-1 transition-all shrink-0 hidden sm:block" />
            </div>
          ))}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Link to="/competitions" className="inline-flex items-center gap-2 text-[hsl(var(--primary))] font-medium">
            Все события <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
