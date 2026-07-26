import { Link } from 'react-router-dom';
import { Waves, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { servicesNavItems } from '@/components/pages/SidebarNav';

const prices = [
  { category: 'Взрослые (от 16 лет)', price: '450 руб./сеанс' },
  { category: 'Дети 6–16 лет', price: '300 руб./сеанс' },
  { category: '«Родитель + ребёнок» (ребёнок до 5 лет)', price: '500 руб./сеанс' },
  { category: '«Добрый день» (пенсионеры, 9:00–14:00, кроме вс)', price: '200 руб./сеанс' },
  { category: 'Обучение плаванию взрослых', price: '750 руб./сеанс' },
];

const scheduleWeekdays = ['10:45', '11:30', '12:15', '13:00', '21:00'];
const scheduleSaturday = ['9:15', '10:00', '10:45', '11:30', '12:15', '18:20', '19:00', '19:40', '20:20'];
const scheduleSunday = ['9:00', '9:40', '10:20', '13:00', '13:40', '14:20', '15:00', '15:40', '16:20', '17:00', '18:30', '19:10'];

const visitSteps = [
  'Вход в холл бассейна — обязательна сменная обувь или бахилы.',
  'Стойка администратора — предъявление абонемента или оплата сеанса.',
  'Гардероб — сдача верхней одежды, получение жетона.',
  'Получение ключа от шкафчика в раздевалке (синий — мужская, красный — женская).',
  'Переодевание в купальный костюм.',
  'Обязательный душ с мылом до входа в ванну (в купальном костюме не мыться).',
  'Вход в бассейн — по распоряжению администратора или тренера.',
  'В воде — обязательно плавательная шапочка, движение по правой стороне дорожки.',
];

const bringItems = [
  'Плавательный костюм',
  'Сланцы',
  'Мыло и мочалка',
  'Полотенце',
  'Плавательная шапочка',
  'Пакет для сменной обуви',
];

export default function FreeSwimPage() {
  return (
    <PageLayout
      title="Свободное плавание"
      description="Свободное плавание в СШОР «Дельфин» Хабаровск. Стоимость от 200 до 750 руб. за сеанс. Расписание на будни и выходные. Сеанс 40 минут."
      breadcrumbs={[
        { label: 'Услуги', path: '/services' },
        { label: 'Свободное плавание' },
      ]}
      sidebar={<SidebarNav title="Услуги" items={servicesNavItems} />}
    >
      {/* Описание */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Описание услуги</h2>
        <p className="text-[#64748B] leading-relaxed mb-4">
          СШОР «Дельфин» предоставляет возможность свободного плавания для всех категорий посетителей — взрослых,
          детей, пенсионеров и родителей с малышами. Бассейн оснащён современной системой водоподготовки,
          поддерживающей оптимальную температуру воды, что обеспечивает комфортные условия для плавания в любое время года.
        </p>
        <div className="bg-[#F1F5F9] rounded-[12px] border border-[#E2E8F0] p-5 flex items-start gap-3">
          <Clock className="w-5 h-5 text-[#005F8C] shrink-0 mt-0.5" />
          <div className="text-[#64748B]">
            <p className="mb-1">
              Каждый сеанс свободного плавания длится <strong className="text-[#1E293B]">40 минут</strong>.
            </p>
            <p>
              Допуск в раздевальные помещения осуществляется <strong className="text-[#1E293B]">за 10 минут до начала сеанса</strong>.
              Просим планировать визит заранее и приходить вовремя — опоздавшие не допускаются к занятию.
            </p>
          </div>
        </div>
      </section>

      {/* Стоимость */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Waves className="w-5 h-5 text-[#005F8C]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Стоимость сеансов</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] overflow-hidden mb-4">
          <table className="w-full text-sm">
            <thead className="bg-[#F1F5F9]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Категория</th>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Стоимость</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {prices.map((p) => (
                <tr key={p.category}>
                  <td className="px-4 py-3 text-[#1E293B]">{p.category}</td>
                  <td className="px-4 py-3 font-semibold text-[#005F8C]">{p.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-start gap-2 text-sm text-[#64748B]">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <p>
            Приобрести билет или абонемент можно на стойке администратора перед началом сеанса.
            Оплата производится наличным и безналичным расчётом.
          </p>
        </div>
      </section>

      {/* Расписание */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-[#00A8C6]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Расписание свободного плавания</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Пн-Пт */}
          <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
            <h3 className="font-display font-bold text-[#1E293B] mb-3">Понедельник — Пятница</h3>
            <div className="flex flex-wrap gap-2">
              {scheduleWeekdays.map((t) => (
                <span key={t} className="px-3 py-1.5 bg-[#F1F5F9] rounded-[8px] text-sm text-[#1E293B] font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Сб */}
          <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
            <h3 className="font-display font-bold text-[#1E293B] mb-3">Суббота</h3>
            <div className="flex flex-wrap gap-2">
              {scheduleSaturday.map((t) => (
                <span key={t} className="px-3 py-1.5 bg-[#F1F5F9] rounded-[8px] text-sm text-[#1E293B] font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Вс */}
          <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
            <h3 className="font-display font-bold text-[#1E293B] mb-3">Воскресенье</h3>
            <div className="flex flex-wrap gap-2">
              {scheduleSunday.map((t) => (
                <span key={t} className="px-3 py-1.5 bg-[#F1F5F9] rounded-[8px] text-sm text-[#1E293B] font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Порядок посещения */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle2 className="w-5 h-5 text-[#005F8C]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Порядок посещения</h2>
        </div>
        <div className="space-y-3">
          {visitSteps.map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-[#005F8C] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              <p className="text-[#64748B] leading-relaxed pt-1">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Что взять с собой */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Что взять с собой</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {bringItems.map((item) => (
            <div key={item} className="flex items-center gap-2 bg-white rounded-[8px] border border-[#E2E8F0] px-4 py-3">
              <CheckCircle2 className="w-4 h-4 text-[#00A8C6] shrink-0" />
              <span className="text-[#1E293B] text-sm">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Особые условия */}
      <section className="mb-6">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Особые условия</h2>
        <div className="space-y-3">
          <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
            <h3 className="font-display font-bold text-[#1E293B] mb-2">«Родитель + ребёнок»</h3>
            <p className="text-[#64748B] text-sm leading-relaxed">
              Категория для родителей (или законных представителей) с детьми до 5 лет.
              Ребёнок находится в воде в непосредственной близости от взрослого.
            </p>
          </div>
          <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
            <h3 className="font-display font-bold text-[#1E293B] mb-2">«Добрый день»</h3>
            <p className="text-[#64748B] text-sm leading-relaxed">
              Льготная категория для пенсионеров, действует в будние дни с 9:00 до 14:00.
            </p>
          </div>
          <div className="bg-[#F1F5F9] rounded-[12px] border border-[#E2E8F0] p-5">
            <p className="text-[#64748B] text-sm leading-relaxed">
              Обучение плаванию взрослых проводится индивидуально под руководством тренера — подробнее в разделе{' '}
              <Link to="/services/adult-swim" className="text-[#005F8C] hover:underline">«Обучение плаванию взрослых»</Link>.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
