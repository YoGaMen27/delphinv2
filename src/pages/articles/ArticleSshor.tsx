import { Link } from 'react-router-dom';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { articlesNavItems } from '@/components/pages/SidebarNav';
import {

  History,
  Award,
  Users,

  Waves,
  Phone,

  Star,
} from 'lucide-react';

const historyTimeline = [
  { year: '2016', desc: 'Открытие школы, запуск первых групп по спортивному плаванию для детей, формирование методической базы' },
  { year: '2017–2018', desc: 'Активное формирование профессионального тренерского штаба, первые участия воспитанников в городских и областных соревнованиях' },
  { year: '2019–2020', desc: 'Открытие нового направления акваатлетики, запуск программы обучения взрослых, развитие инфраструктуры' },
  { year: '2021–2023', desc: 'Активное развитие плавания на открытой воде, участие в соревнованиях федерального уровня, подготовка первых мастеров спорта' },
  { year: '2024', desc: 'СШОР «Дельфин» входит в число ведущих плавательных школ Хабаровска, воспитанники представляют край на всероссийских стартах' },
];

const infrastructure = [
  { param: 'Бассейн', value: '5 дорожек × 25 метров' },
  { param: 'Глубина', value: '1,2 – 2,0 метра' },
  { param: 'Температура воды', value: '27–28°C (оптимальная для тренировок)' },
  { param: 'Система очистки', value: 'Современная многоступенчатая фильтрация и обеззараживание' },
  { param: 'Раздевалки', value: 'Отдельные мужская, женская и детская' },
  { param: 'Душевые', value: 'Горячая вода, индивидуальные кабины' },
  { param: 'Трибуны', value: 'Для зрителей и родителей' },
  { param: 'Парковка', value: 'Для посетителей' },
];

const sports = [
  {
    title: 'Спортивное плавание',
    desc: 'Основное направление школы. Обучение всем стилям, подготовка к соревнованиям, повышение спортивных разрядов, выступление на региональных и федеральных стартах.',
  },
  {
    title: 'Акваатлетика',
    desc: 'Синтез плавания и атлетических упражнений в воде. Развивает силу, выносливость, координацию и гибкость одновременно.',
  },
  {
    title: 'Плавание на открытой воде',
    desc: 'Специализированная подготовка к заплывам в естественных водоёмах. Включает особую тактику, ориентирование на воде, работу в различных погодных условиях.',
  },
  {
    title: 'Обучение плаванию и оздоровительные занятия',
    desc: 'Группы для детей от 5 лет, взрослых начинающих и продолжающих, пенсионеров.',
  },
];

const signupWays = [
  { num: '1', title: 'Онлайн', desc: 'Заполните форму на странице', link: '/services/signup', linkText: 'Запись на занятия' },
  { num: '2', title: 'По телефону', desc: 'Позвоните в администрацию бассейна' },
  { num: '3', title: 'Лично', desc: 'Приходите по адресу бассейна в рабочие часы администрации' },
];

export default function ArticleSshor() {
  return (
    <PageLayout
      title="СШОР «Дельфин»: ведущая школа плавания Хабаровска"
      description="СШОР «Дельфин» — ведущая школа плавания Хабаровска с 2016 года. Достижения, тренерский состав, инфраструктура. Запишитесь на обучение плаванию."
      breadcrumbs={[
        { label: 'Статьи', path: '/articles' },
        { label: 'О школе «Дельфин»' },
      ]}
      sidebar={<SidebarNav title="Статьи" items={articlesNavItems} />}
    >
      <article className="space-y-10">
        {/* Intro */}
        <p className="text-[#64748B] leading-relaxed text-lg">
          СШОР «Дельфин» — это современная спортивная школа Olympic reserve по
          плаванию, акваатлетике и плаванию на открытой воде, расположенная в
          Хабаровске. С момента основания в 2016 году школа прошла большой путь
          от небольшого учебного центра до одного из ведущих плавательных
          учреждений Дальнего Востока России.
        </p>

        {/* История */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            История школы с 2016 года
          </h2>
          <div className="space-y-4">
            {historyTimeline.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-5 flex gap-4"
              >
                <div className="bg-[#005F8C] w-12 h-12 rounded-[12px] flex items-center justify-center shrink-0">
                  <History className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-[#005F8C] font-bold text-sm">{item.year}</span>
                  <p className="text-[#64748B] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Достижения */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Достижения воспитанников
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-4">
            <div className="flex items-start gap-4 bg-[#FFF8E1] rounded-[12px] p-5">
              <div className="bg-[#F39C12] w-12 h-12 rounded-[12px] flex items-center justify-center shrink-0">
                <Star className="w-6 h-6 text-[#1E293B]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#1E293B] mb-1">
                  Алина Церегородцева — Мастер спорта России
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  Гордостью школы является воспитанница Алина Церегородцева,
                  которой присвоен высокий спортивный разряд —{' '}
                  <strong className="text-[#1E293B]">Мастер спорта России</strong>{' '}
                  по плаванию. Её достижения вдохновляют юных пловцов школы и
                  подтверждают высокий уровень тренерской работы.
                </p>
              </div>
            </div>
            <p className="text-[#64748B] text-sm">Воспитанники СШОР «Дельфин» на регулярной основе:</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Занимают призовые места на городских и областных соревнованиях',
                'Успешно повышают спортивные разряды',
                'Принимают участие в первенствах Дальнего Востока',
                'Достойно представляют Хабаровский край на федеральных соревнованиях',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-[#64748B] text-sm">
                  <Award className="w-4 h-4 text-[#F39C12] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Тренерский состав */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Тренерский состав
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-4">
            <p className="text-[#64748B] leading-relaxed">
              В СШОР «Дельфин» работает команда высококвалифицированных
              тренеров с профильным образованием и многолетним практическим
              опытом. Подробная информация о каждом специалисте размещена на
              странице{' '}
              <Link to="/sveden/teachers" className="text-[#005F8C] hover:underline">
                Педагогический состав
              </Link>
              .
            </p>
            <h3 className="font-semibold text-[#1E293B]">Основные требования к тренерам:</h3>
            <ul className="space-y-2">
              {[
                'Высшее спортивное образование по специальности',
                'Квалификационная категория тренера-преподавателя',
                'Опыт работы не менее 3 лет',
                'Регулярное повышение квалификации',
                'Знание современных методик обучения плаванию',
                'Умение работать с детьми и взрослыми',
              ].map((req, i) => (
                <li key={i} className="flex items-start gap-2 text-[#64748B] text-sm">
                  <Users className="w-4 h-4 text-[#005F8C] shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Инфраструктура */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Инфраструктура
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Характеристика</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Описание</th>
                  </tr>
                </thead>
                <tbody>
                  {infrastructure.map((row, i) => (
                    <tr key={i} className="border-b border-[#F0F4F8] last:border-b-0">
                      <td className="py-3 px-6 text-[#1E293B] font-medium">{row.param}</td>
                      <td className="py-3 px-6 text-[#64748B]">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-[#64748B] text-sm mt-4">
            Бассейн соответствует всем требованиям санитарных норм и правил
            безопасности. Вода проходит многоступенчатую очистку, качество воды
            контролируется ежедневно лабораторными методами.
          </p>
        </section>

        {/* 4 вида спорта */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            4 вида спорта
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sports.map((sport, i) => (
              <div
                key={i}
                className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="bg-[#005F8C] w-8 h-8 rounded-[8px] flex items-center justify-center">
                    <Waves className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-semibold text-[#1E293B]">{sport.title}</h3>
                </div>
                <p className="text-[#64748B] text-sm leading-relaxed">{sport.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Как записаться */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Как записаться в СШОР «Дельфин»
          </h2>
          <div className="space-y-4">
            {signupWays.map((way, i) => (
              <div
                key={i}
                className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-5 flex gap-4"
              >
                <div className="bg-[#005F8C] w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white font-bold">{way.num}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-[#1E293B]">{way.title}</h3>
                  <p className="text-[#64748B] text-sm">
                    {way.desc}{' '}
                    {way.link && (
                      <Link to={way.link} className="text-[#005F8C] hover:underline">
                        {way.linkText}
                      </Link>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-[#F1F5F9] rounded-[12px] p-5">
            <p className="text-[#1E293B] font-medium mb-2">При записи сообщите:</p>
            <ul className="space-y-1 text-[#64748B] text-sm">
              <li>• Возраст и уровень подготовки (для детей)</li>
              <li>• Желаемое время занятий</li>
              <li>• Контактный телефон для связи</li>
            </ul>
          </div>
        </section>

        {/* Контакты */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Контакты
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <p className="text-[#64748B] leading-relaxed mb-4">
              Вся актуальная контактная информация размещена на странице{' '}
              <Link to="/contacts" className="text-[#005F8C] hover:underline">
                Контакты
              </Link>
              :
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Адрес бассейна в Хабаровске',
                'Телефоны администрации',
                'Электронная почта',
                'Режим работы администрации',
                'Схема проезда и ориентиры',
                'Ссылки на социальные сети',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-[#64748B] text-sm">
                  <Phone className="w-4 h-4 text-[#005F8C] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-[#005F8C] to-[#00A8C6] rounded-[16px] p-8 text-center text-white">
          <h2 className="font-display font-bold text-2xl mb-3">
            Присоединяйтесь к СШОР «Дельфин»
          </h2>
          <p className="text-white/85 mb-6 max-w-lg mx-auto">
            СШОР «Дельфин» — это не просто бассейн, а полноценная спортивная
            школа с богатой историей, профессиональным тренерским составом и
            отличной инфраструктурой. Откройте для себя удивительный мир
            плавания!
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
              { to: '/contacts', label: 'Контакты' },
              { to: '/sveden/teachers', label: 'Тренерский состав' },
              { to: '/services/groups', label: 'Группы обучения' },
              { to: '/services/adult-swim', label: 'Обучение взрослых' },
              { to: '/services/free-swim', label: 'Свободное плавание' },
              { to: '/about', label: 'Информация о школе' },
              { to: '/parents/rules', label: 'Правила поведения' },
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
