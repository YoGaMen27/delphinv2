import { UserCheck, Clock, Phone, CheckCircle2 } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { servicesNavItems } from '@/components/pages/SidebarNav';

const schedule = [
  { days: 'Понедельник, Вторник, Среда', time: '21:00–21:40' },
];

const programItems = [
  'Постановка правильного дыхания в воде',
  'Преодоление страха воды (для начинающих)',
  'Обучение технике кроля, брассу, спине',
  'Развитие выносливости и техники плавания',
  'Индивидуальные рекомендации по самостоятельным тренировкам',
];

const bringItems = [
  'Плавательный костюм',
  'Сланцы',
  'Мыло и мочалка',
  'Полотенце',
  'Плавательная шапочка',
  'Пакет для сменной обуви',
];

export default function AdultSwimPage() {
  return (
    <PageLayout
      title="Обучение плаванию взрослых"
      description="Индивидуальные и групповые занятия по обучению плаванию для взрослых в СШОР «Дельфин» Хабаровск. Тренер Бережанский Михаил Владимирович. 750 руб./сеанс."
      breadcrumbs={[
        { label: 'Услуги', path: '/services' },
        { label: 'Обучение плаванию взрослых' },
      ]}
      sidebar={<SidebarNav title="Услуги" items={servicesNavItems} />}
    >
      {/* О программе */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">О программе</h2>
        <p className="text-[#64748B] leading-relaxed">
          СШОР «Дельфин» предлагает занятия по обучению плаванию для взрослых всех возрастов и уровней подготовки.
          Программа подходит как для тех, кто никогда не плавал, так и для тех, кто хочет освоить технику различных
          стилей или улучшить навыки.
        </p>
      </section>

      {/* Тренер */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <UserCheck className="w-5 h-5 text-[#005F8C]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Тренер</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
          <h3 className="font-display font-bold text-lg text-[#1E293B] mb-2">
            Бережанский Михаил Владимирович
          </h3>
          <p className="text-[#64748B] leading-relaxed">
            Опытный тренер по плаванию. Проводит занятия с учётом индивидуальных особенностей каждого слушателя,
            подбирая оптимальную программу обучения.
          </p>
        </div>
      </section>

      {/* Стоимость */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <UserCheck className="w-5 h-5 text-[#00A8C6]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Стоимость</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
          <p className="font-display font-black text-3xl text-[#005F8C] mb-1">750 ₽</p>
          <p className="text-[#64748B] text-sm">за сеанс</p>
        </div>
      </section>

      {/* Расписание */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-[#F39C12]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Расписание</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#F1F5F9]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Дни недели</th>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Время</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {schedule.map((s) => (
                <tr key={s.days}>
                  <td className="px-4 py-3 text-[#1E293B]">{s.days}</td>
                  <td className="px-4 py-3 font-semibold text-[#005F8C]">{s.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Как записаться */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Phone className="w-5 h-5 text-[#005F8C]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Как записаться</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
          <p className="text-[#64748B] leading-relaxed mb-3">
            Запись на занятия осуществляется по телефону:
          </p>
          <a
            href="tel:+79141942427"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#005F8C] text-white rounded-[12px] font-display font-bold text-lg hover:opacity-90 transition-opacity"
          >
            <Phone className="w-5 h-5" />
            +7 914 194-24-27
          </a>
          <p className="text-[#64748B] text-sm mt-3">Предварительная запись обязательна.</p>
        </div>
      </section>

      {/* Что включено */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Что включено в программу</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {programItems.map((item) => (
            <div key={item} className="flex items-center gap-2 bg-white rounded-[8px] border border-[#E2E8F0] px-4 py-3">
              <CheckCircle2 className="w-4 h-4 text-[#00A8C6] shrink-0" />
              <span className="text-[#1E293B] text-sm">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Что взять с собой */}
      <section className="mb-6">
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
    </PageLayout>
  );
}
