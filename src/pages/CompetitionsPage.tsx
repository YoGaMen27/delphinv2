import { useState } from 'react';
import { Calendar, Trophy, Medal, MapPin, ChevronRight, Clock } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import SEO from '@/components/SEO';

interface Competition {
  id: number;
  title: string;
  date: string;
  location?: string;
  result?: string;
  athlete?: string;
  status: 'upcoming' | 'past';
}

const upcomingCompetitions: Competition[] = [
  {
    id: 1,
    title: 'Краевые соревнования «Амурские тигрята»',
    date: 'Февраль 2026',
    location: 'г. Хабаровск, СШОР «Дельфин»',
    status: 'upcoming',
  },
  {
    id: 2,
    title: 'Первенство ДФО по плаванию',
    date: 'Март 2026',
    location: 'г. Хабаровск, СШОР «Дельфин»',
    status: 'upcoming',
  },
  {
    id: 3,
    title: 'Кубок памяти В.Б. Степина по водному поло',
    date: 'Апрель 2026',
    location: 'г. Хабаровск, СШОР «Дельфин»',
    status: 'upcoming',
  },
  {
    id: 4,
    title: 'Краевые соревнования по гребле на байдарках и каноэ',
    date: 'Июнь 2026',
    location: 'г. Хабаровск, затон РЭБ флота',
    status: 'upcoming',
  },
];

const pastCompetitions: Competition[] = [
  {
    id: 5,
    title: 'IX Российско-Китайские молодёжные игры',
    date: 'Август 2025',
    result: 'Серебро',
    athlete: 'Анастасия Котельникова',
    status: 'past',
  },
  {
    id: 6,
    title: 'Спартакиада учащихся России',
    date: '2025',
    result: 'Участие',
    status: 'past',
  },
  {
    id: 7,
    title: 'Международные игры «Дети Азии»',
    date: 'Июль 2025',
    result: 'Участие',
    status: 'past',
  },
  {
    id: 8,
    title: 'Первенство ДФО по плаванию',
    date: 'Март 2025',
    result: 'Множественные медали',
    status: 'past',
  },
  {
    id: 9,
    title: 'Краевые соревнования «Амурские тигрята»',
    date: 'Февраль 2025',
    result: '12 медалей',
    status: 'past',
  },
];

const calendarMonths = [
  { month: 'Январь 2026', events: [] },
  { month: 'Февраль 2026', events: ['Краевые соревнования «Амурские тигрята»'] },
  { month: 'Март 2026', events: ['Первенство ДФО по плаванию'] },
  { month: 'Апрель 2026', events: ['Кубок памяти В.Б. Степина по водному поло'] },
  { month: 'Май 2026', events: [] },
  { month: 'Июнь 2026', events: ['Краевые соревнования по гребле на байдарках и каноэ'] },
];

export default function CompetitionsPage() {
  const [activeTab, setActiveTab] = useState('upcoming');

  return (
    <>
      <SEO
        title="Соревнования"
        description="Календарь соревнований СШОР «Дельфин» Хабаровск. Предстоящие и прошедшие турниры, результаты."
      />
      <PageLayout
      title="Соревнования"
      description="Календарь предстоящих соревнований, архив прошедших турниров и результаты"
      breadcrumbs={[{ label: 'Соревнования' }]}
    >
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-xl p-1 mb-8 w-full sm:w-auto">
          <TabsTrigger
            value="upcoming"
            className="rounded-lg px-6 py-2.5 data-[state=active]:bg-[#005F8C] data-[state=active]:text-white text-[#64748B] font-medium transition-all"
          >
            Предстоящие
          </TabsTrigger>
          <TabsTrigger
            value="past"
            className="rounded-lg px-6 py-2.5 data-[state=active]:bg-[#005F8C] data-[state=active]:text-white text-[#64748B] font-medium transition-all"
          >
            Прошедшие
          </TabsTrigger>
          <TabsTrigger
            value="calendar"
            className="rounded-lg px-6 py-2.5 data-[state=active]:bg-[#005F8C] data-[state=active]:text-white text-[#64748B] font-medium transition-all"
          >
            Календарь
          </TabsTrigger>
        </TabsList>

        {/* Предстоящие соревнования */}
        <TabsContent value="upcoming" className="mt-0">
          <div className="space-y-4">
            {upcomingCompetitions.map((comp) => (
              <div
                key={comp.id}
                className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-[#005F8C] text-white">
                        <Clock className="w-3 h-3" />
                        Предстоит
                      </Badge>
                    </div>
                    <h3 className="text-xl font-bold text-[#1E293B] mb-2">{comp.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-[#64748B]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-[#005F8C]" />
                        <span>{comp.date}</span>
                      </div>
                      {comp.location && (
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-[#00A8C6]" />
                          <span>{comp.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center">
                    <ChevronRight className="w-5 h-5 text-[#94A3B8]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Прошедшие соревнования */}
        <TabsContent value="past" className="mt-0">
          <div className="space-y-4">
            {pastCompetitions.map((comp) => (
              <div
                key={comp.id}
                className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-[#00A8C6] text-white">
                        <Trophy className="w-3 h-3" />
                        Завершено
                      </Badge>
                      {comp.result && (
                        <Badge className="bg-[#F39C12] text-[#1E293B]">
                          <Medal className="w-3 h-3" />
                          {comp.result}
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-[#1E293B] mb-2">{comp.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-[#64748B]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-[#005F8C]" />
                        <span>{comp.date}</span>
                      </div>
                      {comp.athlete && (
                        <div className="text-[#1E293B] font-medium">
                          {comp.athlete}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Календарь */}
        <TabsContent value="calendar" className="mt-0">
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] overflow-hidden">
            <div className="p-6 border-b border-[#E2E8F0]">
              <h3 className="text-lg font-bold text-[#1E293B]">Календарь соревнований 2026</h3>
            </div>
            <div className="divide-y divide-[#E2E8F0]">
              {calendarMonths.map((item, index) => (
                <div key={index} className="p-6 flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="sm:w-40 shrink-0">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#005F8C]" />
                      <span className="font-semibold text-[#1E293B]">{item.month}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    {item.events.length > 0 ? (
                      <ul className="space-y-2">
                        {item.events.map((event, i) => (
                          <li key={i} className="flex items-center gap-2 text-[#1E293B]">
                            <Trophy className="w-4 h-4 text-[#F39C12] shrink-0" />
                            <span>{event}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-[#64748B] text-sm italic">Нет запланированных соревнований</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </PageLayout>
    </>
  );
}
