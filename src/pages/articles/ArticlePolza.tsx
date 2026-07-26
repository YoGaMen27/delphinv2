import { Link } from 'react-router-dom';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { articlesNavItems } from '@/components/pages/SidebarNav';
import {
  HeartPulse,
  Wind,
  Brain,
  Activity,
  Bone,
  Dumbbell,
  Moon,
  ShieldCheck,
  Flame,
  Smile,
  Lightbulb,
} from 'lucide-react';

const reasons = [
  {
    number: 1,
    title: 'Укрепление сердечно-сосудистой системы',
    icon: HeartPulse,
    content: `Во время плавания работает крупная мышечная масса, что требует от сердца усиленного кровообращения. Сердце работает в оптимальном кардиотренировочном режиме, укрепляется миокард, улучшается кровоток по всему организму. Исследования, проведённые Американской кардиологической ассоциацией, показывают, что регулярные пловцы имеют на 41% меньший риск развития сердечно-сосудистых заболеваний по сравнению с людьми, ведущими малоподвижный образ жизни.`,
    recommendation: 'Для эффективной тренировки сердца плавайте в умеренном темпе 30–45 минут, поддерживая пульс в целевой зоне (60–75% от максимального).',
  },
  {
    number: 2,
    title: 'Развитие дыхательной системы',
    icon: Wind,
    content: `Вода оказывает сопротивление грудной клетке при вдохе, заставляя дыхательные мышцы работать интенсивнее, чем на суше. С течением времени регулярных занятий увеличивается жизненная ёмкость лёгких, улучшается вентиляция лёгочной ткани, раскрываются альвеолы. Это особенно полезно для людей, страдающих бронхиальной астмой, а также для тех, кто часто простужается.`,
  },
  {
    number: 3,
    title: 'Снятие стресса и тревожности',
    icon: Brain,
    content: `Ритмичные, плавные движения в воде, концентрация на дыхании и технике отключают поток тревожных мыслей и создают состояние осознанности. Научные исследования подтверждают, что плавание снижает уровень кортизола — гормона стресса — на 20–30% уже после 30-минутной тренировки.`,
  },
  {
    number: 4,
    title: 'Улучшение осанки',
    icon: Activity,
    content: `В воде снимается осевая нагрузка с позвоночника, при этом мышцы спины работают безопасно и эффективно. Плавание на спине особенно полезно при начальных стадиях сколиоза и нарушениях осанки. У детей, регулярно занимающихся плаванием, отмечается значительное улучшение осанки уже через 3–4 месяца систематических занятий.`,
  },
  {
    number: 5,
    title: 'Снижение нагрузки на суставы',
    icon: Bone,
    content: `Вода поддерживает до 90% веса тела, существенно снимая нагрузку с коленных, тазобедренных суставов и позвоночника. Это делает плавание идеальным видом спорта для людей с избыточным весом, пожилых людей, беременных женщин, людей с артрозом и артритом, а также для тех, кто находится в периоде реабилитации после травм и операций.`,
  },
  {
    number: 6,
    title: 'Развитие всех групп мышц',
    icon: Dumbbell,
    content: `Плавание — один из немногих видов спорта, который одновременно задействует практически все мышечные группы. За одну полноценную тренировку прорабатывается до 650 мышц организма.`,
  },
  {
    number: 7,
    title: 'Улучшение качества сна',
    icon: Moon,
    content: `Регулярное плавание нормализует циркадные ритмы и значительно улучшает качество ночного сна. Исследование Национального фонда сна США показало, что люди, занимающиеся плаванием, засыпают на 50% быстрее, реже просыпаются ночью и утром чувствуют себя более отдохнувшими.`,
  },
  {
    number: 8,
    title: 'Повышение иммунитета',
    icon: ShieldCheck,
    content: `Контраст температур (вода + воздух) тренирует терморегуляцию организма и укрепляет иммунную систему. Регулярные занятия в бассейне повышают количество лейкоцитов и активность иммунных клеток в крови. Статистикой подтверждено: дети-пловцы болеют простудными заболеваниями в 2–3 раза реже своих сверстников.`,
  },
  {
    number: 9,
    title: 'Контроль веса',
    icon: Flame,
    content: `Плавание — эффективный и при этом безопасный способ сжигания калорий. При этом плавание безопасно для суставов, что позволяет заниматься людям с любым исходным весом — от избыточного до недостаточного.`,
  },
  {
    number: 10,
    title: 'Улучшение настроения',
    icon: Smile,
    content: `Во время плавания в организме вырабатываются эндорфины — гормоны радости и хорошего настроения. Уже после 20 минут нахождения в воде отмечается объективное улучшение настроения и общего эмоционального состояния. Регулярные занятия плаванием снижают риск развития депрессии и тревожных расстройств.`,
  },
];

const caloriesTable = [
  { style: 'Брасс', calories: '500–700 ккал' },
  { style: 'Кроль', calories: '600–800 ккал' },
  { style: 'Плавание на спине', calories: '400–600 ккал' },
  { style: 'Баттерфляй', calories: '700–900 ккал' },
];

const muscleGroups = [
  { group: 'Спина', action: 'Стабилизация, разгибание, вращение', styles: 'Все стили' },
  { group: 'Плечи и руки', action: 'Гребковые движения', styles: 'Кроль, баттерфляй, брасс' },
  { group: 'Пресс', action: 'Стабилизация корпуса в воде', styles: 'Все стили' },
  { group: 'Ноги', action: 'Работа ног, отталкивание', styles: 'Все стили' },
  { group: 'Грудные мышцы', action: 'Дыхание, гребок брассом', styles: 'Брасс, кроль' },
];

export default function ArticlePolza() {
  return (
    <PageLayout
      title="Польза плавания: 10 научно доказанных причин"
      description="10 научно обоснованных причин заниматься плаванием: укрепление сердца, суставов, осанки, иммунитета. Бассейн «Дельфин» Хабаровск."
      breadcrumbs={[
        { label: 'Статьи', path: '/articles' },
        { label: 'Польза плавания' },
      ]}
      sidebar={<SidebarNav title="Статьи" items={articlesNavItems} />}
    >
      <article className="space-y-10">
        {/* Intro */}
        <p className="text-[#64748B] leading-relaxed text-lg">
          Плавание — один из немногих видов спорта, который оказывает комплексное
          положительное воздействие на весь организм человека. В отличие от
          многих наземных нагрузок, плавание не травмирует суставы и
          позвоночник, при этом прорабатывает все группы мышц, укрепляет
          сердечно-сосудистую систему и улучшает психоэмоциональное состояние.
        </p>

        {/* 10 причин */}
        <div className="space-y-6">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <section key={reason.number}>
                <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#005F8C] w-12 h-12 rounded-[12px] flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-[#005F8C]/10 text-[#005F8C] text-xs font-bold px-2 py-0.5 rounded-full">
                          #{reason.number}
                        </span>
                      </div>
                      <h2 className="font-display font-bold text-xl text-[#1E293B] mb-3">
                        {reason.title}
                      </h2>
                      <p className="text-[#64748B] leading-relaxed text-sm">
                        {reason.content}
                      </p>
                      {reason.recommendation && (
                        <div className="mt-4 bg-[#FFF8E1] border-l-4 border-[#F39C12] p-4 rounded">
                          <div className="flex items-start gap-2">
                            <Lightbulb className="w-4 h-4 text-[#F39C12] shrink-0 mt-0.5" />
                            <p className="text-[#1E293B] text-sm">
                              <strong>Рекомендация:</strong>{' '}
                              {reason.recommendation}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Таблица мышц */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Какие мышцы работают при плавании
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Группа мышц</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Как работает</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Основные стили</th>
                  </tr>
                </thead>
                <tbody>
                  {muscleGroups.map((row, i) => (
                    <tr key={i} className="border-b border-[#F0F4F8] last:border-b-0">
                      <td className="py-3 px-6 text-[#1E293B] font-medium">{row.group}</td>
                      <td className="py-3 px-6 text-[#64748B]">{row.action}</td>
                      <td className="py-3 px-6 text-[#64748B]">{row.styles}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-[#64748B] text-sm mt-4">
            За одну полноценную тренировку прорабатывается{' '}
            <strong className="text-[#1E293B]">до 650 мышц</strong> организма.
          </p>
        </section>

        {/* Таблица калорий */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Сколько калорий сжигается при плавании
          </h2>
          <p className="text-[#64748B] mb-4">
            Плавание — эффективный способ сжигания калорий. За час интенсивного
            плавания сжигается (вес 70 кг):
          </p>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Стиль плавания</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Калории за 60 минут</th>
                  </tr>
                </thead>
                <tbody>
                  {caloriesTable.map((row, i) => (
                    <tr key={i} className="border-b border-[#F0F4F8] last:border-b-0">
                      <td className="py-3 px-6 text-[#1E293B] font-medium">{row.style}</td>
                      <td className="py-3 px-6 text-[#FF9800] font-bold">{row.calories}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-[#005F8C] to-[#00A8C6] rounded-[16px] p-8 text-center text-white">
          <h2 className="font-display font-bold text-2xl mb-3">
            Начните заниматься плаванием сегодня
          </h2>
          <p className="text-white/85 mb-6 max-w-lg mx-auto">
            СШОР «Дельфин» приглашает всех желающих в свой бассейн в Хабаровске.
            5 дорожек по 25 метров, комфортная температура воды 27–28°C,
            опытные тренеры.
          </p>
          <Link
            to="/services/signup"
            className="inline-flex items-center gap-2 bg-white text-[#005F8C] px-6 py-3 rounded-[12px] font-medium hover:bg-[#FFF8E1] transition-colors"
          >
            Записаться на занятия
          </Link>
        </section>

        {/* Cross-links */}
        <section className="bg-[#F1F5F9] rounded-[16px] p-6">
          <h3 className="font-display font-bold text-lg text-[#1E293B] mb-4">
            Полезные ссылки
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { to: '/services/signup', label: 'Запись на занятия' },
              { to: '/services/groups', label: 'Группы для детей' },
              { to: '/services/adult-swim', label: 'Обучение взрослых' },
              { to: '/services/free-swim', label: 'Свободное плавание' },
              { to: '/services/schedule', label: 'Расписание занятий' },
            ].map((link) => (
              <Link key={link.to} to={link.to} className="text-[#005F8C] hover:underline text-sm">
                {link.label}
              </Link>
            ))}
          </div>
        </section>
      </article>
    </PageLayout>
  );
}
