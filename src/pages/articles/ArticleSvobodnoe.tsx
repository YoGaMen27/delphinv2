import { Link } from 'react-router-dom';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { articlesNavItems } from '@/components/pages/SidebarNav';
import {
  Waves,
  Users,

  HandHeart,

  CheckCircle,
} from 'lucide-react';

const scheduleFull = [
  { days: 'Понедельник–пятница', time: '7:00–9:00, 9:00–11:00, 11:00–14:00, 14:00–16:00, 16:00–18:00, 18:00–20:00, 20:00–22:00', note: 'Полное расписание' },
  { days: 'Суббота', time: '8:00–10:00, 10:00–12:00, 12:00–14:00, 14:00–16:00, 16:00–18:00, 18:00–20:00', note: 'Сокращённое расписание' },
  { days: 'Воскресенье', time: '9:00–11:00, 11:00–14:00, 14:00–17:00, 17:00–20:00', note: 'Сокращённое расписание' },
];

const abonements = [
  { type: 'Разовое посещение', visits: '1', term: '1 день', features: 'Для разового посещения' },
  { type: 'Абонемент на 8 посещений', visits: '8', term: '30 дней', features: 'Для регулярных занятий' },
  { type: 'Абонемент на 12 посещений', visits: '12', term: '30 дней', features: 'Экономия по сравнению с разовыми' },
  { type: 'Абонемент безлимитный', visits: 'Неограниченно', term: '30 дней', features: 'Все сеансы свободного плавания' },
  { type: 'Абонемент безлимитный', visits: 'Неограниченно', term: '90 дней', features: 'Выгодный долгосрочный' },
  { type: 'Льготный (пенсионеры)', visits: '—', term: '30 дней', features: 'По программе «Добрый день»' },
];

const laneRules = [
  { num: 1, title: 'Выбор дорожки', desc: 'Занимайте дорожку, соответствующую вашему темпу плавания. Медленные пловцы — по краям, быстрые — в центральных дорожках.' },
  { num: 2, title: 'Направление движения', desc: 'Плавайте по правой стороне дорожки (правая рука при гребке направлена к середине бассейна).' },
  { num: 3, title: 'Обгон', desc: 'Обгоняйте только у стены после предупреждения касанием ноги впереди идущего пловца. Резкие обгоны в центре дорожки запрещены.' },
  { num: 4, title: 'Отдых', desc: 'Отдыхайте только в конце дорожки, уступая место для разворота плывущим мимо.' },
  { num: 5, title: 'Количество человек', desc: 'На одной дорожке допускается не более 6 человек одновременно.' },
  { num: 6, title: 'Старт', desc: 'Начинайте плыть только после того, как убедились, что впереди по дорожке никого нет.' },
];

const etiquette = [
  'Принимайте обязательный душ перед входом в воду — и делайте это без купальника',
  'Всегда используйте шапочку для плавания — это гигиеническая норма',
  'Не разговаривайте громко и не мешайте другим пловцам сосредоточиться',
  'Не плюйте в воду и не чистите нос в бассейне — уважайте других',
  'Соблюдайте личную гигиену: при кожных заболеваниях воздержитесь от посещения',
  'Не оставляйте личные вещи на стартовых тумбочках — они нужны для стартов',
  'Уважайте персонал и вежливо относитесь к другим посетителям',
  'Если видите, что кто-то нарушает правила — сообщите администратору',
];

export default function ArticleSvobodnoe() {
  return (
    <PageLayout
      title="Свободное плавание: цены, расписание, правила"
      description="Свободное плавание в бассейне «Дельфин» Хабаровск. Расписание, цены, правила. Абонементы на свободное плавание. 5 дорожек по 25 метров."
      breadcrumbs={[
        { label: 'Статьи', path: '/articles' },
        { label: 'Свободное плавание' },
      ]}
      sidebar={<SidebarNav title="Статьи" items={articlesNavItems} />}
    >
      <article className="space-y-10">
        {/* Intro */}
        <p className="text-[#64748B] leading-relaxed text-lg">
          Бассейн СШОР «Дельфин» в Хабаровске открыт не только для юных
          спортсменов, но и для всех желающих посещать свободное плавание.
          Независимо от возраста и уровня подготовки, каждый может найти
          подходящее время и комфортные условия для плавания.
        </p>

        {/* Что такое свободное плавание */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Что такое свободное плавание
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <p className="text-[#64748B] leading-relaxed mb-4">
              Свободное плавание — это формат посещения бассейна, при котором
              вы самостоятельно плаваете по заранее составленному расписанию
              без участия тренера. Вы сами определяете интенсивность, объём и
              стиль тренировки.
            </p>
            <p className="text-[#1E293B] font-medium mb-3">Этот формат подходит для:</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Взрослых, поддерживающих физическую форму',
                'Спортсменов, проводящих самостоятельные тренировки',
                'Пенсионеров, занимающихся оздоровительным плаванием',
                'Детей и подростков, отрабатывающих технику',
                'Всех, кто просто любит плавать в своём темпе',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-[#64748B] text-sm">
                  <Waves className="w-4 h-4 text-[#005F8C] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Кто может заниматься */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Кто может заниматься
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <p className="text-[#64748B] leading-relaxed mb-4">
              Свободное плавание доступно для лиц{' '}
              <strong className="text-[#1E293B]">от 14 лет</strong>. Дети
              младше 14 лет допускаются только в сопровождении взрослого
              (родителя или законного представителя).
            </p>
            <p className="text-[#1E293B] font-medium mb-3">Основные требования:</p>
            <ul className="space-y-2">
              {[
                'Умение уверенно плавать минимум 25 метров без остановки',
                'Наличие действующей медицинской справки (для взрослых — форма 083/4-89)',
                'Соблюдение правил поведения на дорожке и в бассейне',
                'Знание и выполнение правил этикета в бассейне',
              ].map((req, i) => (
                <li key={i} className="flex items-start gap-2 text-[#64748B] text-sm">
                  <CheckCircle className="w-4 h-4 text-[#4CAF50] shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Расписание */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Полное расписание свободного плавания
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Дни недели</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Время сеансов</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Примечания</th>
                  </tr>
                </thead>
                <tbody>
                  {scheduleFull.map((row, i) => (
                    <tr key={i} className="border-b border-[#F0F4F8] last:border-b-0">
                      <td className="py-3 px-6 text-[#1E293B] font-medium whitespace-nowrap">{row.days}</td>
                      <td className="py-3 px-6 text-[#64748B]">{row.time}</td>
                      <td className="py-3 px-6 text-[#64748B] text-xs">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-4 bg-[#E8F5E9] rounded-[12px] p-5">
            <h3 className="font-semibold text-[#1E293B] mb-2 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#4CAF50]" />
              Программа «Добрый день» для пенсионеров
            </h3>
            <ul className="space-y-1 text-[#64748B] text-sm">
              <li>• Время проведения: будни с 11:00 до 14:00</li>
              <li>• Льготная стоимость при предъявлении пенсионного удостоверения</li>
              <li>• Спокойная атмосфера, комфортный темп</li>
            </ul>
          </div>
        </section>

        {/* Цены */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Цены и абонементы
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Вид абонемента</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Количество</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Срок</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Особенности</th>
                  </tr>
                </thead>
                <tbody>
                  {abonements.map((row, i) => (
                    <tr key={i} className="border-b border-[#F0F4F8] last:border-b-0">
                      <td className="py-3 px-6 text-[#1E293B] font-medium">{row.type}</td>
                      <td className="py-3 px-6 text-[#64748B]">{row.visits}</td>
                      <td className="py-3 px-6 text-[#005F8C]">{row.term}</td>
                      <td className="py-3 px-6 text-[#64748B] text-xs">{row.features}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-[#64748B] text-sm mt-4">
            <strong className="text-[#1E293B]">Способы оплаты:</strong>{' '}
            наличные в кассе бассейна, банковская карта, онлайн-оплата через сайт.
          </p>
        </section>

        {/* Правила на дорожке */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Правила на дорожке
          </h2>
          <div className="space-y-4">
            {laneRules.map((rule) => (
              <div
                key={rule.num}
                className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-5 flex gap-4"
              >
                <div className="bg-[#005F8C] w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white font-bold text-sm">{rule.num}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-[#1E293B] mb-1">{rule.title}</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed">{rule.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Этикет */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Этикет в бассейне
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <p className="text-[#64748B] leading-relaxed mb-4">
              Помимо официальных правил, существуют неписаные нормы поведения,
              которые делают посещение бассейна комфортным для всех:
            </p>
            <div className="space-y-3">
              {etiquette.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="bg-[#FFF8E1] w-7 h-7 rounded-full flex items-center justify-center shrink-0">
                    <HandHeart className="w-3.5 h-3.5 text-[#FF9800]" />
                  </div>
                  <p className="text-[#64748B] text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cross-links */}
        <section className="bg-[#F1F5F9] rounded-[16px] p-6">
          <h3 className="font-display font-bold text-lg text-[#1E293B] mb-4">
            Полезные ссылки
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { to: '/services/free-swim', label: 'Свободное плавание — подробнее' },
              { to: '/services/signup', label: 'Запись на занятия' },
              { to: '/parents/rules', label: 'Правила поведения' },
              { to: '/services/adult-swim', label: 'Обучение взрослых' },
              { to: '/services/aquafitness', label: 'Аквааэробика' },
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
