import { Award, Star, Trophy, TrendingUp, Medal, Users } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import { Badge } from '@/components/ui/badge';
import SEO from '@/components/SEO';

interface MainAchievement {
  id: number;
  name: string;
  title: string;
  date?: string;
  description: string;
  icon: React.ReactNode;
}

interface YearAchievement {
  year: number;
  competition: string;
  result: string;
  athlete?: string;
}

const mainAchievements: MainAchievement[] = [
  {
    id: 1,
    name: 'Алина Церегородцева',
    title: 'Мастер спорта России',
    date: '10.04.2024',
    description: 'Присвоено почётное спортивное звание «Мастер спорта России» по плаванию за высокие спортивные достижения.',
    icon: <Award className="w-6 h-6" />,
  },
  {
    id: 2,
    name: 'Анастасия Котельникова',
    title: 'Серебряный призёр IX Российско-Китайских молодёжных игр',
    date: 'Август 2025',
    description: 'Серебряная медаль в плавании на международных соревнованиях среди молодёжи России и Китая.',
    icon: <Medal className="w-6 h-6" />,
  },
  {
    id: 3,
    name: 'Иван Штыль',
    title: 'Бронзовый призёр ОИ-2012, 17-кратный чемпион мира',
    description: 'Выпускник гребной школы Хабаровска. Бронзовый призёр Олимпийских игр 2012 года в Лондоне по гребле на байдарках и каноэ, 17-кратный чемпион мира.',
    icon: <Star className="w-6 h-6" />,
  },
];

const yearAchievements: YearAchievement[] = [
  { year: 2025, competition: 'IX Российско-Китайские молодёжные игры', result: 'Серебро', athlete: 'А. Котельникова' },
  { year: 2025, competition: 'Краевые соревнования «Амурские тигрята»', result: '12 медалей' },
  { year: 2024, competition: 'Присвоение звания МСР', result: 'Мастер спорта России', athlete: 'А. Церегородцева' },
  { year: 2025, competition: 'Спартакиада учащихся России', result: 'Участие' },
  { year: 2025, competition: 'Международные игры «Дети Азии»', result: 'Участие' },
];

export default function AchievementsPage() {
  return (
    <>
      <SEO
        title="Достижения"
        description="Спортивные достижения и награды воспитанников СШОР «Дельфин» Хабаровск. Мастера спорта, победители соревнований."
      />
      <PageLayout
      title="Достижения и награды"
      description="Спортивные достижения воспитанников СШОР «Дельфин»"
      breadcrumbs={[{ label: 'Достижения' }]}
    >
      {/* Главные достижения */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
          <Trophy className="w-6 h-6 text-[#F39C12]" />
          Главные достижения
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mainAchievements.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#F39C12] to-[#F5A623] flex items-center justify-center text-white">
                  {item.icon}
                </div>
                <div>
                  <Badge className="bg-[#F39C12] text-[#1E293B] text-xs">{item.title}</Badge>
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#1E293B] mb-1">{item.name}</h3>
              {item.date && (
                <p className="text-sm text-[#64748B] mb-2">{item.date}</p>
              )}
              <p className="text-sm text-[#64748B] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Таблица достижений по годам */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-[#005F8C]" />
          Достижения по годам
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F1F5F9]">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-[#1E293B]">Год</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-[#1E293B]">Соревнование</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-[#1E293B]">Результат</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-[#1E293B]">Спортсмен</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {yearAchievements.map((item, index) => (
                  <tr key={index} className="hover:bg-[#F8FCFD] transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-[#1E293B]">{item.year}</td>
                    <td className="px-6 py-4 text-sm text-[#1E293B]">{item.competition}</td>
                    <td className="px-6 py-4">
                      <Badge className="bg-[#00A8C6] text-white text-xs">{item.result}</Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#64748B]">{item.athlete || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Олимпийский резерв */}
      <section>
        <h2 className="text-2xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
          <Users className="w-6 h-6 text-[#00A8C6]" />
          Олимпийский резерв
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
          <p className="text-[#1E293B] leading-relaxed mb-4">
            СШОР «Дельфин» реализует систему подготовки спортсменов олимпийского резерва по водным видам спорта. 
            В школе функционирует многоуровневая система спортивной подготовки, включающая все ключевые этапы: 
            от начального обучения до этапа высшего спортивного мастерства.
          </p>
          <p className="text-[#1E293B] leading-relaxed mb-6">
            Спортсмены, показавшие высокие результаты на региональных и всероссийских соревнованиях, 
            включаются в списки кандидатов в сборные команды Хабаровского края и Дальнего Востока. 
            Наиболее перспективные атлеты получают возможность участвовать в международных стартах 
            и проходить учебно-тренировочные сборы.
          </p>

          <h3 className="text-lg font-bold text-[#1E293B] mb-4">Этапы спортивной подготовки</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { stage: 'Начальная подготовка (НП)', age: '7–9 лет', term: '2–3 года', color: 'bg-[#005F8C]' },
              { stage: 'УТЭ', age: '10–15 лет', term: '5 лет', color: 'bg-[#00A8C6]' },
              { stage: 'Совершенствование', age: '15–18 лет', term: '3+ лет', color: 'bg-[#F39C12]' },
              { stage: 'Высшее мастерство', age: '18+ лет', term: 'Индивид.', color: 'bg-[#E84C3D]' },
            ].map((item, i) => (
              <div key={i} className="rounded-xl border border-[#E2E8F0] p-4">
                <div className={`w-3 h-3 rounded-full ${item.color} mb-3`} />
                <h4 className="font-semibold text-[#1E293B] text-sm mb-1">{item.stage}</h4>
                <p className="text-xs text-[#64748B]">Возраст: {item.age}</p>
                <p className="text-xs text-[#64748B]">Срок: {item.term}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
    </>
  );
}
