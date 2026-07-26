import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  Globe,
  Trophy,
  Flag,

  MapPin,

  Star,
} from 'lucide-react';

const competitions = [
  {
    name: 'Игры «Дети Азии»',
    level: 'Международные',
    description:
      'Крупнейшие международные спортивные соревнования для детей и подростков Азиатского региона. Спортсмены СШОР «Дельфин» принимают участие в плавательных дисциплинах.',
    icon: Globe,
  },
  {
    name: 'IX Российско-Китайские молодёжные игры',
    level: 'Международные',
    description:
      'Соревнования между молодыми спортсменами России и Китая по различным видам спорта, включая плавание.',
    icon: Flag,
  },
  {
    name: 'Кубок Азиатского Swimming Confederations',
    level: 'Международные',
    description:
      'Участие в соревнованиях под эгидой Азиатской плавательной конфедерации.',
    icon: Trophy,
  },
];

const achievements = [
  'Участие воспитанников школы в международных соревнованиях по плаванию',
  'Обмен опытом с зарубежными тренерами и спортивными школами',
  'Проведение совместных тренировочных сборов с иностранными спортсменами',
  'Участие в международных турнирах по водному поло',
];

export default function SvedenInter() {
  return (
    <PageLayout
      title="Международное сотрудничество"
      description="Участие СШОР «Дельфин» в международных соревнованиях и молодёжных играх."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Международное сотрудничество' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* Intro */}
      <section className="mb-10">
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#1E293B] leading-relaxed mb-3">
            МАУ ДО СШОР «Дельфин» активно участвует в международных спортивных мероприятиях,
            способствуя развитию спортивных связей и обмену опытом с зарубежными партнёрами.
            Воспитанники школы представляют Хабаровский край и Россию на международных
            соревнованиях по плаванию.
          </p>
          <p className="text-[#64748B] leading-relaxed">
            Международное сотрудничество является важным направлением деятельности школы,
            направленным на повышение спортивного мастерства и культурный обмен между молодыми
            спортсменами разных стран.
          </p>
        </div>
      </section>

      {/* Competitions */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-[#005F8C]" />
          Международные соревнования
        </h2>
        <div className="space-y-5">
          {competitions.map((c, i) => {
            const Icon = c.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-[12px] bg-gradient-to-br from-[#005F8C] to-[#00A8C6] flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="font-display font-bold text-lg text-[#1E293B]">{c.name}</h3>
                      <span className="inline-block px-2.5 py-0.5 bg-[#E0F7FA] text-[#00838F] rounded-full text-xs font-medium">
                        {c.level}
                      </span>
                    </div>
                    <p className="text-[#64748B] text-sm leading-relaxed">{c.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievements */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Star className="w-5 h-5 text-[#005F8C]" />
          Направления международного сотрудничества
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {achievements.map((a, i) => (
            <div
              key={i}
              className="flex items-start gap-3 bg-white rounded-[12px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-5"
            >
              <div className="w-8 h-8 rounded-[8px] bg-[#E0F7FA] flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4 text-[#005F8C]" />
              </div>
              <p className="text-[#1E293B] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Geography */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#005F8C]" />
          География сотрудничества
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#64748B] mb-4">
            СШОР «Дельфин» сотрудничает со спортивными организациями следующих стран:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {[
              { flag: '🇨🇳', country: 'Китай' },
              { flag: '🇰🇷', country: 'Республика Корея' },
              { flag: '🇯🇵', country: 'Япония' },
              { flag: '🇲🇳', country: 'Монголия' },
            ].map((c, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-[#F1F5F9] rounded-[8px] px-4 py-3"
              >
                <Globe className="w-4 h-4 text-[#005F8C]" />
                <span className="text-[#1E293B] text-sm font-medium">{c.country}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Note */}
      <section>
        <div className="bg-[#E0F7FA] rounded-[12px] p-5 border border-[#005F8C]/20">
          <p className="text-[#1E293B] text-sm leading-relaxed">
            <span className="font-medium">Примечание:</span> Информация о предстоящих
            международных мероприятиях публикуется на официальном сайте учреждения и в группах
            социальных сетей. Для получения актуальной информации следите за обновлениями.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
