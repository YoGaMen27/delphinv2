import { useEffect, useRef, useState, useMemo } from 'react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Calendar, Clock, User, Users } from 'lucide-react';

// ─── Types ───────────────────────────────────────────────
interface Lesson {
  id: number;
  day: number; // 0=Пн ... 6=Вс
  time: string; // "7:00"
  group: string;
  trainer: string;
  department: 'swimming' | 'polo' | 'rowing' | 'general';
  ageGroup: string; // "3-5" | "6-8" | "9-12" | "13-16" | "16+"
  spots: number;
}

// ─── Data ────────────────────────────────────────────────
const departmentConfig = {
  swimming: { label: 'Спортивное плавание', color: '#0057B8', borderColor: 'border-l-[#0057B8]' },
  polo:     { label: 'Водное поло',          color: '#2E7D32', borderColor: 'border-l-[#2E7D32]' },
  rowing:   { label: 'Гребля',               color: '#F57C00', borderColor: 'border-l-[#F57C00]' },
  general:  { label: 'Общефизкультурное',    color: '#7B1FA2', borderColor: 'border-l-[#7B1FA2]' },
};

const timeSlots = [
  '7:00', '8:00', '9:00', '10:00', '11:00', '12:00',
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00',
];

const dayLabels = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

const allTrainers = ['Иванов А.С.', 'Петрова Е.В.', 'Сидоров Д.М.', 'Ковалева О.Н.', 'Кузнецов И.П.'];

const lessons: Lesson[] = [
  // Понедельник
  { id: 1,  day: 0, time: '7:00',  group: 'Спортивная группа',    trainer: 'Иванов А.С.',   department: 'swimming', ageGroup: '13-16', spots: 5 },
  { id: 2,  day: 0, time: '9:00',  group: 'Начальное обучение',   trainer: 'Петрова Е.В.',  department: 'swimming', ageGroup: '6-8',   spots: 3 },
  { id: 3,  day: 0, time: '11:00', group: 'Оздоровительное',      trainer: 'Ковалева О.Н.', department: 'general',  ageGroup: '16+',   spots: 8 },
  { id: 4,  day: 0, time: '16:00', group: 'Водное поло',          trainer: 'Сидоров Д.М.',  department: 'polo',     ageGroup: '13-16', spots: 6 },
  { id: 5,  day: 0, time: '18:00', group: 'Взрослая группа',      trainer: 'Кузнецов И.П.', department: 'swimming', ageGroup: '16+',   spots: 4 },
  // Вторник
  { id: 6,  day: 1, time: '8:00',  group: 'Начальное обучение',   trainer: 'Петрова Е.В.',  department: 'swimming', ageGroup: '3-5',   spots: 2 },
  { id: 7,  day: 1, time: '10:00', group: 'Гребля',               trainer: 'Сидоров Д.М.',  department: 'rowing',   ageGroup: '9-12',  spots: 7 },
  { id: 8,  day: 1, time: '15:00', group: 'Спортивная группа',    trainer: 'Иванов А.С.',   department: 'swimming', ageGroup: '9-12',  spots: 4 },
  { id: 9,  day: 1, time: '17:00', group: 'Водное поло',          trainer: 'Сидоров Д.М.',  department: 'polo',     ageGroup: '13-16', spots: 5 },
  { id: 10, day: 1, time: '19:00', group: 'Взрослая группа',      trainer: 'Кузнецов И.П.', department: 'swimming', ageGroup: '16+',   spots: 6 },
  // Среда
  { id: 11, day: 2, time: '7:00',  group: 'Спортивная группа',    trainer: 'Иванов А.С.',   department: 'swimming', ageGroup: '13-16', spots: 3 },
  { id: 12, day: 2, time: '9:00',  group: 'Начальное обучение',   trainer: 'Ковалева О.Н.', department: 'general',  ageGroup: '6-8',   spots: 5 },
  { id: 13, day: 2, time: '14:00', group: 'Оздоровительное',      trainer: 'Ковалева О.Н.', department: 'general',  ageGroup: '16+',   spots: 10 },
  { id: 14, day: 2, time: '16:00', group: 'Гребля',               trainer: 'Сидоров Д.М.',  department: 'rowing',   ageGroup: '13-16', spots: 4 },
  { id: 15, day: 2, time: '18:00', group: 'Спортивная группа',    trainer: 'Иванов А.С.',   department: 'swimming', ageGroup: '9-12',  spots: 2 },
  // Четверг
  { id: 16, day: 3, time: '8:00',  group: 'Начальное обучение',   trainer: 'Петрова Е.В.',  department: 'swimming', ageGroup: '3-5',   spots: 4 },
  { id: 17, day: 3, time: '10:00', group: 'Водное поло',          trainer: 'Сидоров Д.М.',  department: 'polo',     ageGroup: '9-12',  spots: 6 },
  { id: 18, day: 3, time: '15:00', group: 'Спортивная группа',    trainer: 'Иванов А.С.',   department: 'swimming', ageGroup: '13-16', spots: 5 },
  { id: 19, day: 3, time: '17:00', group: 'Гребля',               trainer: 'Сидоров Д.М.',  department: 'rowing',   ageGroup: '16+',   spots: 3 },
  { id: 20, day: 3, time: '20:00', group: 'Взрослая группа',      trainer: 'Кузнецов И.П.', department: 'swimming', ageGroup: '16+',   spots: 7 },
  // Пятница
  { id: 21, day: 4, time: '7:00',  group: 'Спортивная группа',    trainer: 'Иванов А.С.',   department: 'swimming', ageGroup: '9-12',  spots: 4 },
  { id: 22, day: 4, time: '9:00',  group: 'Начальное обучение',   trainer: 'Петрова Е.В.',  department: 'swimming', ageGroup: '6-8',   spots: 3 },
  { id: 23, day: 4, time: '11:00', group: 'Оздоровительное',      trainer: 'Ковалева О.Н.', department: 'general',  ageGroup: '16+',   spots: 6 },
  { id: 24, day: 4, time: '16:00', group: 'Водное поло',          trainer: 'Сидоров Д.М.',  department: 'polo',     ageGroup: '13-16', spots: 5 },
  { id: 25, day: 4, time: '18:00', group: 'Спортивная группа',    trainer: 'Иванов А.С.',   department: 'swimming', ageGroup: '13-16', spots: 2 },
  // Суббота
  { id: 26, day: 5, time: '9:00',  group: 'Начальное обучение',   trainer: 'Петрова Е.В.',  department: 'swimming', ageGroup: '3-5',   spots: 5 },
  { id: 27, day: 5, time: '11:00', group: 'Гребля',               trainer: 'Сидоров Д.М.',  department: 'rowing',   ageGroup: '9-12',  spots: 4 },
  { id: 28, day: 5, time: '14:00', group: 'Водное поло',          trainer: 'Сидоров Д.М.',  department: 'polo',     ageGroup: '13-16', spots: 6 },
  { id: 29, day: 5, time: '16:00', group: 'Оздоровительное',      trainer: 'Ковалева О.Н.', department: 'general',  ageGroup: '16+',   spots: 8 },
  // Воскресенье — выходной, занятий нет
];

// ─── Helpers ─────────────────────────────────────────────
function ageMatches(lessonAge: string, filterAge: string): boolean {
  if (filterAge === 'all') return true;
  return lessonAge === filterAge;
}

function departmentMatches(lessonDept: string, filterDept: string): boolean {
  if (filterDept === 'all') return true;
  return lessonDept === filterDept;
}

function trainerMatches(lessonTrainer: string, filterTrainer: string): boolean {
  if (filterTrainer === 'all') return true;
  return lessonTrainer === filterTrainer;
}

// ─── Component ───────────────────────────────────────────
export default function Schedule() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  // Filters
  const [deptFilter, setDeptFilter] = useState('all');
  const [ageFilter, setAgeFilter] = useState('all');
  const [trainerFilter, setTrainerFilter] = useState('all');

  // Popover state
  const [openPopoverId, setOpenPopoverId] = useState<number | null>(null);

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

  const filteredLessons = useMemo(() => {
    return lessons.filter((l) =>
      departmentMatches(l.department, deptFilter) &&
      ageMatches(l.ageGroup, ageFilter) &&
      trainerMatches(l.trainer, trainerFilter)
    );
  }, [deptFilter, ageFilter, trainerFilter]);

  const lessonsByDayTime = useMemo(() => {
    const map: Record<string, Lesson[]> = {};
    for (const l of filteredLessons) {
      const key = `${l.day}-${l.time}`;
      if (!map[key]) map[key] = [];
      map[key].push(l);
    }
    return map;
  }, [filteredLessons]);

  return (
    <section
      id="schedule"
      ref={sectionRef}
      className="relative py-20 lg:py-28 bg-white overflow-hidden"
    >
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="font-body font-bold text-xs tracking-[0.15em] uppercase text-[#005F8C] mb-3">
            РАСПИСАНИЕ
          </p>
          <h2
            className="font-display font-extrabold text-[#1E293B] mb-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.2 }}
          >
            Расписание занятий
          </h2>
          <p className="font-body text-lg text-[#64748B] max-w-[600px] mx-auto">
            Выберите отделение, возрастную группу и тренера для фильтрации расписания
          </p>
        </div>

        {/* Filters */}
        <div
          className={`flex flex-wrap gap-4 mb-8 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '150ms' }}
        >
          {/* Department */}
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="h-11 border border-[#CBD5E1] rounded-[6px] px-3 font-body text-sm text-[#1E293B] bg-white focus:outline-none focus:ring-2 focus:ring-[#005F8C]/30 focus:border-[#005F8C] cursor-pointer"
          >
            <option value="all">Все отделения</option>
            <option value="swimming">Спортивное плавание</option>
            <option value="polo">Водное поло</option>
            <option value="rowing">Гребля</option>
            <option value="general">Общефизкультурное</option>
          </select>

          {/* Age */}
          <select
            value={ageFilter}
            onChange={(e) => setAgeFilter(e.target.value)}
            className="h-11 border border-[#CBD5E1] rounded-[6px] px-3 font-body text-sm text-[#1E293B] bg-white focus:outline-none focus:ring-2 focus:ring-[#005F8C]/30 focus:border-[#005F8C] cursor-pointer"
          >
            <option value="all">Все возрасты</option>
            <option value="3-5">3–5 лет</option>
            <option value="6-8">6–8 лет</option>
            <option value="9-12">9–12 лет</option>
            <option value="13-16">13–16 лет</option>
            <option value="16+">16+ лет</option>
          </select>

          {/* Trainer */}
          <select
            value={trainerFilter}
            onChange={(e) => setTrainerFilter(e.target.value)}
            className="h-11 border border-[#CBD5E1] rounded-[6px] px-3 font-body text-sm text-[#1E293B] bg-white focus:outline-none focus:ring-2 focus:ring-[#005F8C]/30 focus:border-[#005F8C] cursor-pointer"
          >
            <option value="all">Все тренеры</option>
            {allTrainers.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Schedule Table */}
        <div
          className={`overflow-x-auto -mx-4 px-4 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '300ms' }}
        >
          <div className="min-w-[900px]">
            <table className="w-full border-collapse">
              {/* Sticky Header */}
              <thead>
                <tr>
                  <th className="sticky top-0 z-10 bg-[#F1F5F9] font-display font-bold text-sm text-[#1E293B] text-left px-3 py-3 rounded-tl-[12px] w-[80px]">
                    Время
                  </th>
                  {dayLabels.map((d, i) => (
                    <th
                      key={d}
                      className={`sticky top-0 z-10 bg-[#F1F5F9] font-display font-bold text-sm text-[#1E293B] text-center px-2 py-3 ${
                        i === dayLabels.length - 1 ? 'rounded-tr-[12px]' : ''
                      }`}
                    >
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map((time, ti) => (
                  <tr key={time} className={ti % 2 === 0 ? 'bg-white' : 'bg-[#FAFCFD]'}>
                    {/* Time cell */}
                    <td className="px-3 py-2 font-body text-sm font-semibold text-[#64748B] align-top">
                      {time}
                    </td>
                    {/* Day cells */}
                    {Array.from({ length: 7 }, (_, day) => {
                      const cellLessons = lessonsByDayTime[`${day}-${time}`] || [];
                      return (
                        <td key={day} className="px-1 py-1 align-top w-[120px]">
                          {cellLessons.map((lesson) => {
                            const cfg = departmentConfig[lesson.department];
                            return (
                              <Popover
                                key={lesson.id}
                                open={openPopoverId === lesson.id}
                                onOpenChange={(open) =>
                                  setOpenPopoverId(open ? lesson.id : null)
                                }
                              >
                                <PopoverTrigger asChild>
                                  <button
                                    className={`w-full text-left border-l-4 ${cfg.borderColor} rounded-md p-2 mb-1 cursor-pointer hover:shadow-[0_2px_8px_rgba(26,58,74,0.12)] transition-all duration-200 bg-white`}
                                  >
                                    <p className="font-bold text-xs text-[#1E293B] leading-tight">
                                      {lesson.group}
                                    </p>
                                    <p className="text-[10px] text-[#64748B] mt-0.5 flex items-center gap-1">
                                      <Clock size={10} />
                                      {lesson.time}
                                    </p>
                                    <p className="text-[10px] text-[#64748B] flex items-center gap-1">
                                      <User size={10} />
                                      {lesson.trainer}
                                    </p>
                                  </button>
                                </PopoverTrigger>
                                <PopoverContent
                                  className="w-64 p-4 rounded-[12px] border border-[#CBD5E1] shadow-[0_8px_24px_rgba(26,58,74,0.14)]"
                                  align="center"
                                  sideOffset={4}
                                >
                                  <div className="flex items-center gap-2 mb-3">
                                    <div
                                      className="w-3 h-3 rounded-full"
                                      style={{ background: cfg.color }}
                                    />
                                    <span className="font-body text-xs text-[#64748B]">
                                      {cfg.label}
                                    </span>
                                  </div>
                                  <h4 className="font-display font-bold text-base text-[#1E293B] mb-2">
                                    {lesson.group}
                                  </h4>
                                  <div className="space-y-2 mb-4">
                                    <div className="flex items-center gap-2 text-sm text-[#64748B]">
                                      <Clock size={14} className="text-[#005F8C]" />
                                      <span className="font-body">
                                        {dayLabels[lesson.day]}, {lesson.time}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-[#64748B]">
                                      <User size={14} className="text-[#005F8C]" />
                                      <span className="font-body">{lesson.trainer}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-[#64748B]">
                                      <Users size={14} className="text-[#005F8C]" />
                                      <span className="font-body">
                                        Свободных мест: {lesson.spots}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-[#64748B]">
                                      <Calendar size={14} className="text-[#005F8C]" />
                                      <span className="font-body">
                                        Возраст: {lesson.ageGroup} лет
                                      </span>
                                    </div>
                                  </div>
                                  <button className="w-full h-10 rounded-[8px] bg-[#005F8C] text-white font-body font-semibold text-sm hover:bg-[#005F8C] transition-colors duration-200">
                                    Записаться
                                  </button>
                                </PopoverContent>
                              </Popover>
                            );
                          })}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Legend */}
        <div
          className={`flex flex-wrap justify-center gap-6 mt-8 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '450ms' }}
        >
          {Object.entries(departmentConfig).map(([key, cfg]) => (
            <div key={key} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: cfg.color }}
              />
              <span className="font-body text-sm text-[#64748B]">{cfg.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
