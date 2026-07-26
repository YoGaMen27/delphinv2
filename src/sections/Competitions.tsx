import { useEffect, useRef, useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Calendar, MapPin, Trophy, Medal } from 'lucide-react';

// ─── Types ───────────────────────────────────────────────
interface Competition {
  title: string;
  date: string;
  place: string;
  tags: string[];
}

interface Result {
  place: number;
  athlete: string;
  competition: string;
  distance: string;
  time: string;
}

interface MedalStanding {
  rank: number;
  athlete: string;
  gold: number;
  silver: number;
  bronze: number;
  total: number;
}

// ─── Data ────────────────────────────────────────────────
const upcomingCompetitions: Competition[] = [
  {
    title: 'Открытый чемпионат Хабаровского края по плаванию',
    date: '15–17 марта 2026',
    place: 'г. Хабаровск, СШОР «Дельфин»',
    tags: ['50м вольный стиль', '100м брасс', '200м комплекс'],
  },
  {
    title: 'Всероссийские соревнования «Юный пловец»',
    date: '5–8 апреля 2026',
    place: 'г. Москва, Олимпийский бассейн',
    tags: ['Возраст 10-12', 'Все стили'],
  },
  {
    title: 'Кубок Дальнего Востока',
    date: '22–25 мая 2026',
    place: 'г. Владивосток, ФОК «Океан»',
    tags: ['Командный зачёт', 'Все возрасты'],
  },
];

const results: Result[] = [
  { place: 1, athlete: 'Морозов Артём',        competition: 'Чемпионат ДФО',          distance: '100м вольный стиль', time: '52.34' },
  { place: 1, athlete: 'Волкова София',        competition: 'Кубок Хабаровского края', distance: '200м брасс',         time: '2:38.15' },
  { place: 2, athlete: 'Лебедев Иван',         competition: 'Чемпионат ДФО',          distance: '200м комплекс',        time: '2:12.87' },
  { place: 2, athlete: 'Акулова Полина',       competition: 'Открытый турнир',        distance: '50м баттерфляй',       time: '29.56' },
  { place: 3, athlete: 'Романов Дмитрий',      competition: 'Кубок Хабаровского края', distance: '400м вольный стиль',  time: '4:15.22' },
  { place: 3, athlete: 'Касаткина Елена',      competition: 'Чемпионат ДФО',          distance: '100м на спине',        time: '1:05.43' },
  { place: 4, athlete: 'Тихонов Максим',       competition: 'Открытый турнир',        distance: '50м вольный стиль',    time: '24.18' },
  { place: 5, athlete: 'Гребцова Анастасия',   competition: 'Чемпионат ДФО',          distance: '800м вольный стиль',   time: '9:12.65' },
];

const medalStandings: MedalStanding[] = [
  { rank: 1, athlete: 'Морозов Артём',      gold: 4, silver: 2, bronze: 0, total: 6 },
  { rank: 2, athlete: 'Волкова София',      gold: 3, silver: 1, bronze: 2, total: 6 },
  { rank: 3, athlete: 'Лебедев Иван',       gold: 2, silver: 3, bronze: 1, total: 6 },
  { rank: 4, athlete: 'Акулова Полина',     gold: 1, silver: 2, bronze: 3, total: 6 },
  { rank: 5, athlete: 'Романов Дмитрий',    gold: 1, silver: 1, bronze: 2, total: 4 },
  { rank: 6, athlete: 'Касаткина Елена',    gold: 0, silver: 2, bronze: 2, total: 4 },
];

// ─── Medal helpers ───────────────────────────────────────
function placeBg(place: number): string {
  if (place === 1) return 'bg-[#FFD700]/15 text-[#B8860B]';
  if (place === 2) return 'bg-[#C0C0C0]/15 text-[#808080]';
  if (place === 3) return 'bg-[#CD7F32]/15 text-[#8B4513]';
  return 'bg-[#F1F5F9] text-[#64748B]';
}

function placeBorder(place: number): string {
  if (place === 1) return 'border-[#FFD700]/40';
  if (place === 2) return 'border-[#C0C0C0]/40';
  if (place === 3) return 'border-[#CD7F32]/40';
  return 'border-transparent';
}

function placeFont(place: number): string {
  if (place === 1) return 'font-bold text-[#B8860B]';
  if (place === 2) return 'font-bold text-[#808080]';
  if (place === 3) return 'font-bold text-[#8B4513]';
  return 'font-semibold text-[#64748B]';
}

// ─── Component ───────────────────────────────────────────
export default function Competitions() {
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="competitions"
      ref={sectionRef}
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{ background: '#F8FAFC' }}
    >
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="font-body font-bold text-xs tracking-[0.15em] uppercase text-[#005F8C] mb-3">
            СОРЕВНОВАНИЯ
          </p>
          <h2
            className="font-display font-extrabold text-[#1E293B] mb-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.2 }}
          >
            Соревнования и результаты
          </h2>
          <p className="font-body text-lg text-[#64748B] max-w-[600px] mx-auto">
            Расписание предстоящих соревнований и результаты прошедших
          </p>
        </div>

        {/* Tabs */}
        <div
          className={`transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="w-full sm:w-auto mx-auto mb-8 bg-[#F1F5F9] p-1 rounded-[10px]">
              <TabsTrigger
                value="upcoming"
                className="rounded-[8px] px-5 py-2 font-body text-sm font-medium data-[state=active]:bg-white data-[state=active]:text-[#005F8C] data-[state=active]:shadow-sm text-[#64748B] transition-all"
              >
                <Calendar size={14} className="mr-1.5" />
                Предстоящие
              </TabsTrigger>
              <TabsTrigger
                value="results"
                className="rounded-[8px] px-5 py-2 font-body text-sm font-medium data-[state=active]:bg-white data-[state=active]:text-[#005F8C] data-[state=active]:shadow-sm text-[#64748B] transition-all"
              >
                <Trophy size={14} className="mr-1.5" />
                Результаты
              </TabsTrigger>
              <TabsTrigger
                value="medals"
                className="rounded-[8px] px-5 py-2 font-body text-sm font-medium data-[state=active]:bg-white data-[state=active]:text-[#005F8C] data-[state=active]:shadow-sm text-[#64748B] transition-all"
              >
                <Medal size={14} className="mr-1.5" />
                Медальный зачёт
              </TabsTrigger>
            </TabsList>

            {/* Tab 1: Upcoming Competitions */}
            <TabsContent value="upcoming" className="space-y-4">
              {upcomingCompetitions.map((comp) => (
                <div
                  key={comp.title}
                  className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] transition-all duration-300"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="font-display font-bold text-lg text-[#1E293B] mb-3">
                        {comp.title}
                      </h4>
                      <div className="flex flex-wrap gap-4 mb-3">
                        <span className="inline-flex items-center gap-1.5 bg-[#005F8C] text-white font-body text-xs font-semibold px-3 py-1.5 rounded-full">
                          <Calendar size={12} />
                          {comp.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5 bg-[#F1F5F9] text-[#64748B] font-body text-xs px-3 py-1.5 rounded-full">
                          <MapPin size={12} />
                          {comp.place}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {comp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-body text-xs bg-[#F1F5F9] text-[#64748B] px-2.5 py-1 rounded-[6px]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button className="shrink-0 h-10 px-5 rounded-[8px] bg-[#005F8C] text-white font-body font-semibold text-sm hover:bg-[#005F8C] transition-colors duration-200">
                      Подробнее
                    </button>
                  </div>
                </div>
              ))}
            </TabsContent>

            {/* Tab 2: Results */}
            <TabsContent value="results">
              <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead>
                      <tr className="bg-[#F1F5F9]">
                        <th className="font-display font-bold text-sm text-[#1E293B] text-left px-5 py-3.5 w-[80px]">
                          Место
                        </th>
                        <th className="font-display font-bold text-sm text-[#1E293B] text-left px-5 py-3.5">
                          Спортсмен
                        </th>
                        <th className="font-display font-bold text-sm text-[#1E293B] text-left px-5 py-3.5">
                          Соревнование
                        </th>
                        <th className="font-display font-bold text-sm text-[#1E293B] text-left px-5 py-3.5">
                          Дистанция
                        </th>
                        <th className="font-display font-bold text-sm text-[#1E293B] text-right px-5 py-3.5">
                          Время
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((r, i) => (
                        <tr
                          key={i}
                          className="border-t border-[#EDF2F7] hover:bg-[#FAFCFD] transition-colors"
                        >
                          <td className="px-5 py-3.5">
                            <span
                              className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs border ${placeBg(r.place)} ${placeBorder(r.place)} ${placeFont(r.place)}`}
                            >
                              {r.place}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 font-body text-sm font-semibold text-[#1E293B]">
                            {r.athlete}
                          </td>
                          <td className="px-5 py-3.5 font-body text-sm text-[#64748B]">
                            {r.competition}
                          </td>
                          <td className="px-5 py-3.5 font-body text-sm text-[#64748B]">
                            {r.distance}
                          </td>
                          <td className="px-5 py-3.5 font-body text-sm font-bold text-[#1E293B] text-right tabular-nums">
                            {r.time}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>

            {/* Tab 3: Medal Standings */}
            <TabsContent value="medals">
              <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[500px]">
                    <thead>
                      <tr className="bg-[#F1F5F9]">
                        <th className="font-display font-bold text-sm text-[#1E293B] text-left px-5 py-3.5 w-[70px]">
                          Место
                        </th>
                        <th className="font-display font-bold text-sm text-[#1E293B] text-left px-5 py-3.5">
                          Спортсмен
                        </th>
                        <th className="font-display font-bold text-sm text-[#B8860B] text-center px-4 py-3.5">
                          Золото
                        </th>
                        <th className="font-display font-bold text-sm text-[#808080] text-center px-4 py-3.5">
                          Серебро
                        </th>
                        <th className="font-display font-bold text-sm text-[#8B4513] text-center px-4 py-3.5">
                          Бронза
                        </th>
                        <th className="font-display font-bold text-sm text-[#1E293B] text-right px-5 py-3.5">
                          Всего
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {medalStandings.map((m, i) => (
                        <tr
                          key={i}
                          className="border-t border-[#EDF2F7] hover:bg-[#FAFCFD] transition-colors"
                        >
                          <td className="px-5 py-3.5">
                            <span
                              className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs border ${placeBg(m.rank)} ${placeBorder(m.rank)} ${placeFont(m.rank)}`}
                            >
                              {m.rank}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 font-body text-sm font-semibold text-[#1E293B]">
                            {m.athlete}
                          </td>
                          <td className="px-4 py-3.5 text-center">
                            <span className="inline-flex items-center justify-center min-w-[28px] h-6 rounded-full bg-[#FFD700]/15 text-[#B8860B] font-body text-sm font-semibold px-2">
                              {m.gold}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-center">
                            <span className="inline-flex items-center justify-center min-w-[28px] h-6 rounded-full bg-[#C0C0C0]/15 text-[#808080] font-body text-sm font-semibold px-2">
                              {m.silver}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-center">
                            <span className="inline-flex items-center justify-center min-w-[28px] h-6 rounded-full bg-[#CD7F32]/15 text-[#8B4513] font-body text-sm font-semibold px-2">
                              {m.bronze}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <span className="font-body text-sm font-bold text-[#1E293B] tabular-nums">
                              {m.total}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
