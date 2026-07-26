import { Link } from 'react-router-dom';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { articlesNavItems } from '@/components/pages/SidebarNav';
import {
  Sun,
  Sunset,
  Sunrise,

  Clock,
  Lightbulb,
  Users,
  AlertTriangle,
} from 'lucide-react';

const scheduleData = [
  { session: 'Утренний', time: '7:00–9:00', features: 'Наименее загруженный' },
  { session: 'Утренний', time: '9:00–11:00', features: 'Свободно, подходит для мам в декрете' },
  { session: 'Дневной', time: '11:00–14:00', features: 'Программа «Добрый день» для пенсионеров' },
  { session: 'Дневной', time: '14:00–16:00', features: 'Удобно для студентов' },
  { session: 'Вечерний', time: '16:00–18:00', features: 'Послешкольное время' },
  { session: 'Вечерний', time: '18:00–20:00', features: 'Самый популярный' },
  { session: 'Вечерний', time: '20:00–22:00', features: 'Для тех, кто работает допоздна' },
];

const weekendTable = [
  { criterion: 'Загруженность', weekdays: 'Средняя (утро и день свободны)', weekends: 'Высокая (особенно дневные часы)' },
  { criterion: 'Детские группы', weekdays: 'Больше тренировок', weekends: 'Меньше занятий, чаще свободное плавание' },
  { criterion: 'Свободные дорожки', weekdays: 'Есть утром и днём', weekends: 'Ограниченно, особенно в обед' },
  { criterion: 'Абонементы', weekdays: 'Действуют все виды', weekends: 'Действуют все виды' },
  { criterion: 'Атмосфера', weekdays: 'Спокойнее', weekends: 'Более оживлённая' },
];

export default function ArticleVremya() {
  return (
    <PageLayout
      title="В какое время лучше плавать: советы для занятых людей"
      description="Утро, день или вечер — когда лучше плавать? Расписание свободного плавания в бассейне «Дельфин» Хабаровск. Советы для занятых людей."
      breadcrumbs={[
        { label: 'Статьи', path: '/articles' },
        { label: 'В какое время лучше плавать' },
      ]}
      sidebar={<SidebarNav title="Статьи" items={articlesNavItems} />}
    >
      <article className="space-y-10">
        {/* Intro */}
        <p className="text-[#64748B] leading-relaxed text-lg">
          Выбор времени для плавания влияет не только на комфорт посещения
          бассейна, но и на эффективность тренировки, настроение на весь день и
          даже на качество ночного сна. В этой статье подробно разберём
          особенности утренних, дневных и вечерних занятий в бассейне СШОР
          «Дельфин» в Хабаровске.
        </p>

        {/* Утренние сеансы */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Утренние сеансы: плюсы и минусы
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-6">
            <p className="text-[#64748B] leading-relaxed">
              Утреннее плавание — предпочтительный выбор для тех, кто хочет
              зарядиться энергией на весь день и начать утро с полезной
              привычки.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-[#1E293B] mb-3 flex items-center gap-2">
                  <Sunrise className="w-5 h-5 text-[#4CAF50]" />
                  Плюсы
                </h3>
                <ul className="space-y-2 text-[#64748B] text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#4CAF50] shrink-0">+</span>
                    Бассейн значительно менее загружен, дорожки свободны
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#4CAF50] shrink-0">+</span>
                    Организм отдохнул за ночь, мышцы готовы к нагрузке
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#4CAF50] shrink-0">+</span>
                    Активируется метаболизм на весь день
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#4CAF50] shrink-0">+</span>
                    Можно успеть позаниматься до работы или учёбы
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#4CAF50] shrink-0">+</span>
                    Утреннее плавание повышает концентрацию и работоспособность
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-[#1E293B] mb-3 flex items-center gap-2">
                  <Sunset className="w-5 h-5 text-[#FF9800]" />
                  Минусы
                </h3>
                <ul className="space-y-2 text-[#64748B] text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#FF9800] shrink-0">−</span>
                    Нужно рано вставать (сеансы начинаются с 7:00)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FF9800] shrink-0">−</span>
                    Требуется более тщательная разминка — с утра суставы «холоднее»
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FF9800] shrink-0">−</span>
                    Не всем комфортно плыть натощак
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FF9800] shrink-0">−</span>
                    После тренировки может быть лёгкое головокружение
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-[#FFF8E1] border-l-4 border-[#F39C12] p-4 rounded">
              <div className="flex items-start gap-2">
                <Lightbulb className="w-5 h-5 text-[#F39C12] shrink-0 mt-0.5" />
                <p className="text-[#1E293B] text-sm">
                  <strong>Рекомендация:</strong> за 30–40 минут до утреннего
                  сеанса выпейте стакан воды и съешьте лёгкий перекус (банан,
                  небольшая порция йогурта, горсть орехов).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Дневные сеансы */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Дневные сеансы: программа «Добрый день»
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-4">
            <p className="text-[#64748B] leading-relaxed">
              Дневные часы — идеальное время для пенсионеров, людей с гибким
              графиком работы, молодых мам в декрете, студентов с окнами между
              парами и фрилансеров.
            </p>
            <ul className="space-y-2 text-[#64748B] text-sm">
              <li className="flex items-start gap-2">
                <Sun className="w-4 h-4 text-[#005F8C] shrink-0 mt-0.5" />
                Максимально спокойная и расслабленная обстановка
              </li>
              <li className="flex items-start gap-2">
                <Sun className="w-4 h-4 text-[#005F8C] shrink-0 mt-0.5" />
                Полное отсутствие спешки и очередей на дорожки
              </li>
              <li className="flex items-start gap-2">
                <Sun className="w-4 h-4 text-[#005F8C] shrink-0 mt-0.5" />
                Вода в бассейне прогрета до оптимальной температуры
              </li>
              <li className="flex items-start gap-2">
                <Sun className="w-4 h-4 text-[#005F8C] shrink-0 mt-0.5" />
                Можно заниматься в собственном темпе
              </li>
            </ul>

            <div className="bg-[#E8F5E9] rounded-[12px] p-5 mt-4">
              <h3 className="font-semibold text-[#1E293B] mb-3">
                Программа «Добрый день» для пенсионеров
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b border-[#C8E6C9]">
                      <td className="py-2 px-3 text-[#1E293B] font-medium">Время</td>
                      <td className="py-2 px-3 text-[#64748B]">Будни с 11:00 до 14:00</td>
                    </tr>
                    <tr className="border-b border-[#C8E6C9]">
                      <td className="py-2 px-3 text-[#1E293B] font-medium">Стоимость</td>
                      <td className="py-2 px-3 text-[#64748B]">Специальный льготный тариф</td>
                    </tr>
                    <tr className="border-b border-[#C8E6C9]">
                      <td className="py-2 px-3 text-[#1E293B] font-medium">Требования</td>
                      <td className="py-2 px-3 text-[#64748B]">Предъявление пенсионного удостоверения</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 text-[#1E293B] font-medium">Длительность</td>
                      <td className="py-2 px-3 text-[#64748B]">45 минут</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Вечерние сеансы */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Вечерние сеансы
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-6">
            <p className="text-[#64748B] leading-relaxed">
              Вечер — самое популярное время для посещения бассейна среди
              работающих хабаровцев.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-[#1E293B] mb-3 flex items-center gap-2">
                  <Sunset className="w-5 h-5 text-[#4CAF50]" />
                  Плюсы
                </h3>
                <ul className="space-y-2 text-[#64748B] text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#4CAF50] shrink-0">+</span>
                    Удобное время после работы или учёбы
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#4CAF50] shrink-0">+</span>
                    Организм разогрет за день — меньше времени на разминку
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#4CAF50] shrink-0">+</span>
                    Помогает снять накопленный за день стресс
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#4CAF50] shrink-0">+</span>
                    Улучшает качество сна (если завершить за 2 часа до сна)
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-[#1E293B] mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-[#FF9800]" />
                  Минусы
                </h3>
                <ul className="space-y-2 text-[#64748B] text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#FF9800] shrink-0">−</span>
                    Повышенная загруженность бассейна
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FF9800] shrink-0">−</span>
                    Может потребоваться подождать свободную дорожку
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FF9800] shrink-0">−</span>
                    После интенсивной тренировки нужно время на отдых перед сном
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FF9800] shrink-0">−</span>
                    В раздевалках после 19:00 больше народа
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-[#FFF8E1] border-l-4 border-[#F39C12] p-4 rounded">
              <p className="text-[#1E293B] text-sm">
                <strong>Рекомендация:</strong> завершайте тренировку минимум за
                2 часа до сна. Если вы планируете лечь спать в 23:00 — последний
                сеанс должен закончиться до 21:00.
              </p>
            </div>
          </div>
        </section>

        {/* Выходные vs будни */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Выходные vs будни
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Критерий</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Будни</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Выходные</th>
                  </tr>
                </thead>
                <tbody>
                  {weekendTable.map((row, i) => (
                    <tr key={i} className="border-b border-[#F0F4F8] last:border-b-0">
                      <td className="py-3 px-6 text-[#1E293B] font-medium">{row.criterion}</td>
                      <td className="py-3 px-6 text-[#64748B]">{row.weekdays}</td>
                      <td className="py-3 px-6 text-[#64748B]">{row.weekends}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-[#64748B] text-sm mt-4">
            В выходные дни бассейн работает по сокращённому расписанию.
            Утренние часы (8:00–10:00) остаются наименее загруженными.
          </p>
        </section>

        {/* Расписание */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Расписание свободного плавания
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Сеанс</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Время</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Особенности</th>
                  </tr>
                </thead>
                <tbody>
                  {scheduleData.map((row, i) => (
                    <tr key={i} className="border-b border-[#F0F4F8] last:border-b-0">
                      <td className="py-3 px-6 text-[#1E293B] font-medium">{row.session}</td>
                      <td className="py-3 px-6 text-[#005F8C] font-medium">{row.time}</td>
                      <td className="py-3 px-6 text-[#64748B]">{row.features}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-sm mt-4">
            Актуальное расписание всегда доступно на странице{' '}
            <Link to="/services/free-swim" className="text-[#005F8C] hover:underline">
              Свободное плавание
            </Link>
            .
          </p>
        </section>

        {/* Рекомендации */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Как выбрать своё время: рекомендации
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: Users, title: 'Для офисных работников', text: 'Вечерние сеансы 19:00–21:00 или раннее утро 7:00–8:00' },
              { icon: Users, title: 'Для пенсионеров', text: 'Дневные часы 11:00–14:00 по программе «Добрый день»' },
              { icon: Users, title: 'Для студентов', text: 'Дневные окна между парами (14:00–16:00) или вечер' },
              { icon: Users, title: 'Для молодых мам', text: 'Утренние часы 9:00–11:00, пока ребёнок в саду или школе' },
              { icon: Users, title: 'Для спортсменов', text: 'Утро — лучшее время для интенсивных тренировок' },
              { icon: Clock, title: 'Для занятых людей', text: 'Любое удобное время — главное регулярность' },
            ].map((rec, i) => {
              const Icon = rec.icon;
              return (
                <div key={i} className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-5 flex gap-3">
                  <div className="bg-[#E0F7FA] w-9 h-9 rounded-[8px] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#005F8C]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1E293B] text-sm mb-1">{rec.title}</h3>
                    <p className="text-[#64748B] text-sm">{rec.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Cross-links */}
        <section className="bg-[#F1F5F9] rounded-[16px] p-6">
          <h3 className="font-display font-bold text-lg text-[#1E293B] mb-4">
            Полезные ссылки
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { to: '/services/free-swim', label: 'Свободное плавание' },
              { to: '/services/schedule', label: 'Расписание занятий' },
              { to: '/services/signup', label: 'Запись на занятия' },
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
