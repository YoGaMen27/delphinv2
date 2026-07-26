import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Trophy,
  Star,
  Target,
  Users,
  Medal,
  TrendingUp,
  Award,
  CheckCircle,
} from 'lucide-react';
import SEO from '@/components/SEO';

const stages = [
  {
    stage: 'Начальная подготовка (НП)',
    age: '6–9 лет',
    duration: '2–3 года',
    focus: 'Обучение технике плавания, общая физическая подготовка, игровые методы',
  },
  {
    stage: 'Учебно-тренировочная (УТ)',
    age: '10–13 лет',
    duration: '2–3 года',
    focus: 'Совершенствование техники, развитие скоростно-силовых качеств, участие в соревнованиях',
  },
  {
    stage: 'Спортивного совершенствования (СС)',
    age: '14–16 лет',
    duration: '2–3 года',
    focus: 'Специализированная подготовка, высокие спортивные результаты, всероссийские соревнования',
  },
  {
    stage: 'Высшего спортивного мастерства (ВСМ)',
    age: '17+ лет',
    duration: '3–5 лет',
    focus: 'Достижение максимальных результатов, выполнение норм КМС и выше, международные старты',
  },
];

const criteria = [
  'Возраст от 6 до 17 лет (в зависимости от этапа подготовки)',
  'Уровень спортивной подготовки не ниже 2-го разряда (для этапов СС и ВСМ)',
  'Результаты на официальных соревнованиях краевого и всероссийского уровня',
  'Рекомендация тренерского состава на основе тестирования',
  'Медицинское заключение о допуске к спортивным нагрузкам',
  'Соблюдение режима тренировок и дисциплины',
];

const athletes = [
  { name: 'Иванов А.С.', section: 'Плавание', rank: 'КМС', age: 16, achievements: 'Призёр первенства ДФО' },
  { name: 'Петрова М.К.', section: 'Плавание', rank: 'КМС', age: 15, achievements: 'Чемпионка Хабаровского края' },
  { name: 'Сидоров Д.А.', section: 'Водное поло', rank: '1 разряд', age: 17, achievements: 'Игрок сборной края' },
  { name: 'Кузнецова Е.В.', section: 'Гребля', rank: 'КМС', age: 16, achievements: 'Призёр Всероссийских соревнований' },
  { name: 'Смирнов П.И.', section: 'Парусный спорт', rank: '1 разряд', age: 15, achievements: 'Участник первенства России' },
  { name: 'Волкова А.Р.', section: 'Плавание', rank: 'КМС', age: 14, achievements: 'Рекордсменка края на 100м баттерфляй' },
];

const achievements = [
  { icon: Trophy, value: '47', label: 'Спортсменов олимпийского резерва', color: 'text-[#F39C12]' },
  { icon: Medal, value: '12', label: 'Кандидатов в мастера спорта', color: 'text-[#005F8C]' },
  { icon: Award, value: '3', label: 'Мастера спорта России', color: 'text-[#00A8C6]' },
  { icon: Star, value: '85+', label: 'Призовых мест на соревнованиях в 2024', color: 'text-[#F39C12]' },
];

export default function OlympicReservePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <SEO
        title="Олимпийский резерв"
        description="Система подготовки олимпийского резерва СШОР «Дельфин» Хабаровск. Этапы подготовки, критерии отбора, спортсмены."
      />

      {/* Breadcrumbs */}
      <div className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-[#64748B] hover:text-[#005F8C] transition-colors">
              Главная
            </Link>
            <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
            <span className="text-[#1E293B]">Олимпийский резерв</span>
          </nav>
        </div>
      </div>

      {/* Hero header */}
      <div className="bg-gradient-to-br from-[#005F8C] to-[#00A8C6] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <h1 className="font-display font-black text-3xl lg:text-4xl mb-3">Олимпийский резерв</h1>
          <p className="text-white/85 text-lg max-w-2xl">
            Система отбора и подготовки перспективных спортсменов для достижения высших спортивных результатов
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-12">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 text-center"
            >
              <item.icon className={`w-8 h-8 ${item.color} mx-auto mb-3`} />
              <div className="text-3xl font-black text-[#1E293B]">{item.value}</div>
              <div className="text-sm text-[#64748B] mt-1">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
          <h2 className="text-2xl font-bold text-[#1E293B] mb-4 flex items-center gap-2">
            <Target className="w-6 h-6 text-[#005F8C]" />
            О системе подготовки
          </h2>
          <p className="text-[#1E293B] leading-relaxed mb-4">
            Спортивная школа олимпийского резерва «Дельфин» реализует многоуровневую систему подготовки
            спортсменов, направленную на выявление и развитие талантливых детей и подростков. Система
            включает четыре основных этапа, каждый из которых имеет чёткие цели, задачи и критерии перехода
            на следующий уровень.
          </p>
          <p className="text-[#1E293B] leading-relaxed">
            Спортсмены олимпийского резерва получают расширенный объём тренировочных нагрузок,
            индивидуальные планы подготовки, участие в сборах и соревнованиях всероссийского и
            международного уровня, а также повышенные стипендии и материальную поддержку.
          </p>
        </div>

        {/* Stages Table */}
        <div className="bg-white rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
          <h2 className="text-2xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-[#00A8C6]" />
            Этапы подготовки
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-[#E2E8F0]">
                  <th className="pb-3 pr-4 text-sm font-semibold text-[#64748B] uppercase tracking-wider">
                    Этап
                  </th>
                  <th className="pb-3 pr-4 text-sm font-semibold text-[#64748B] uppercase tracking-wider">
                    Возраст
                  </th>
                  <th className="pb-3 pr-4 text-sm font-semibold text-[#64748B] uppercase tracking-wider">
                    Продолжительность
                  </th>
                  <th className="pb-3 text-sm font-semibold text-[#64748B] uppercase tracking-wider">
                    Основные задачи
                  </th>
                </tr>
              </thead>
              <tbody>
                {stages.map((s, i) => (
                  <tr key={i} className="border-b border-[#F0F0F0] last:border-0">
                    <td className="py-4 pr-4 font-semibold text-[#1E293B]">{s.stage}</td>
                    <td className="py-4 pr-4 text-[#005F8C] font-medium">{s.age}</td>
                    <td className="py-4 pr-4 text-[#1E293B]">{s.duration}</td>
                    <td className="py-4 text-[#1E293B]">{s.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selection Criteria */}
        <div className="bg-white rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
          <h2 className="text-2xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-[#005F8C]" />
            Критерии отбора
          </h2>
          <ul className="space-y-3">
            {criteria.map((c, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#E0F7FA] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4 text-[#005F8C]" />
                </div>
                <span className="text-[#1E293B]">{c}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Athletes List */}
        <div className="bg-white rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
          <h2 className="text-2xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
            <Users className="w-6 h-6 text-[#00A8C6]" />
            Спортсмены олимпийского резерва
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-[#E2E8F0]">
                  <th className="pb-3 pr-4 text-sm font-semibold text-[#64748B] uppercase tracking-wider">
                    ФИО
                  </th>
                  <th className="pb-3 pr-4 text-sm font-semibold text-[#64748B] uppercase tracking-wider">
                    Отделение
                  </th>
                  <th className="pb-3 pr-4 text-sm font-semibold text-[#64748B] uppercase tracking-wider">
                    Разряд
                  </th>
                  <th className="pb-3 pr-4 text-sm font-semibold text-[#64748B] uppercase tracking-wider">
                    Возраст
                  </th>
                  <th className="pb-3 text-sm font-semibold text-[#64748B] uppercase tracking-wider">
                    Достижения
                  </th>
                </tr>
              </thead>
              <tbody>
                {athletes.map((a, i) => (
                  <tr key={i} className="border-b border-[#F0F0F0] last:border-0 hover:bg-[#F1F5F9]/50 transition-colors">
                    <td className="py-4 pr-4 font-semibold text-[#1E293B]">{a.name}</td>
                    <td className="py-4 pr-4 text-[#1E293B]">{a.section}</td>
                    <td className="py-4 pr-4">
                      <span className="inline-block bg-[#E0F7FA] text-[#00838F] text-sm font-medium px-2.5 py-1 rounded-full">
                        {a.rank}
                      </span>
                    </td>
                    <td className="py-4 pr-4 text-[#1E293B]">{a.age} лет</td>
                    <td className="py-4 text-[#64748B]">{a.achievements}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="bg-gradient-to-br from-[#005F8C] to-[#00A8C6] rounded-2xl p-8 md:p-10 text-white">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Trophy className="w-7 h-7" />
            Достижения 2024 года
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Первенство Дальнего Востока по плаванию — 8 медалей',
              'Чемпионат и первенство Хабаровского края — 35 медалей',
              'Всероссийские соревнования «Юность России» — 4 призовых места',
              'Кубок России по гребле на байдарках и каноэ — 2 медали',
              'Призовые места на первенстве России среди юниоров',
              'Участие в спартакиаде молодёжи России',
            ].map((achievement, i) => (
              <div key={i} className="flex items-start gap-3 bg-white/15 backdrop-blur-sm rounded-xl p-4">
                <Medal className="w-5 h-5 text-[#F39C12] shrink-0 mt-0.5" />
                <span className="text-white/95">{achievement}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pb-6">
          <p className="text-[#64748B] mb-4">
            Хотите стать частью олимпийского резерва? Свяжитесь с тренерским составом вашего отделения.
          </p>
          <Link
            to="/contacts"
            className="inline-flex items-center gap-2 bg-[#005F8C] hover:bg-[#005F8C] text-white font-semibold px-8 py-3 rounded-xl transition-all hover:-translate-y-0.5 shadow-md"
          >
            Связаться с нами
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
