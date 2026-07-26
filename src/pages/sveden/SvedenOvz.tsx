import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  Accessibility,
  Phone,

  AlertTriangle,
  CheckCircle2,
  MapPin,
} from 'lucide-react';

const accessibilityRows = [
  {
    category: 'Инвалиды с нарушениями умственного развития',
    status: 'Частично доступно',
    parking: 'Отсутствует',
    entrance: 'С ограничениями',
    movement: 'Требуется сопровождение',
    service: 'По индивидуальному запросу',
    toilet: 'Отсутствует',
    phone: '8 (4212) 36-15-54',
  },
  {
    category: 'Инвалиды с нарушениями слуха',
    status: 'Частично доступно',
    parking: 'Отсутствует',
    entrance: 'Доступен',
    movement: 'Доступно',
    service: 'По индивидуальному запросу',
    toilet: 'Отсутствует',
    phone: '8 (4212) 36-15-54',
  },
  {
    category: 'Инвалиды с нарушениями опорно-двигательного аппарата (ОДА)',
    status: 'Частично доступно',
    parking: 'Отсутствует',
    entrance: 'С ограничениями',
    movement: 'С ограничениями',
    service: 'По индивидуальному запросу',
    toilet: 'Отсутствует',
    phone: '8 (4212) 36-15-54',
  },
  {
    category: 'Инвалиды с нарушениями зрения',
    status: 'Частично доступно',
    parking: 'Отсутствует',
    entrance: 'Доступен',
    movement: 'Требуется сопровождение',
    service: 'По индивидуальному запросу',
    toilet: 'Отсутствует',
    phone: '8 (4212) 36-15-54',
  },
  {
    category: 'Инвалиды на креслах-колясках',
    status: 'Временно недоступно',
    parking: 'Отсутствует',
    entrance: 'Недоступен',
    movement: 'Недоступно',
    service: 'По индивидуальному запросу',
    toilet: 'Отсутствует',
    phone: '8 (4212) 36-15-54',
  },
];

export default function SvedenOvz() {
  return (
    <PageLayout
      title="Доступная среда"
      description="Условия доступности для лиц с ограниченными возможностями здоровья в СШОР «Дельфин»."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Доступная среда' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* Intro */}
      <section className="mb-10">
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#1E293B] leading-relaxed mb-3">
            МАУ ДО СШОР «Дельфин» стремится обеспечить доступность образовательных услуг для всех
            категорий граждан, включая лиц с ограниченными возможностями здоровья. Учреждение
            работает над улучшением условий доступности для всех категорий лиц с ограниченными
            возможностями здоровья.
          </p>
          <p className="text-[#64748B] leading-relaxed">
            По вопросам доступности рекомендуется предварительно связываться с администрацией по
            телефону{' '}
            <a href="tel:84212361554" className="text-[#005F8C] font-medium">
              8 (4212) 36-15-54
            </a>
            .
          </p>
        </div>
      </section>

      {/* Accessibility Table */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Accessibility className="w-5 h-5 text-[#005F8C]" />
          Условия доступности
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead>
              <tr className="bg-[#F1F5F9]">
                <th className="px-4 py-3 text-left font-display font-bold text-[#1E293B] w-[200px]">
                  Категория инвалидности
                </th>
                <th className="px-4 py-3 text-left font-display font-bold text-[#1E293B]">
                  Доступность
                </th>
                <th className="px-4 py-3 text-left font-display font-bold text-[#1E293B]">
                  Парковка
                </th>
                <th className="px-4 py-3 text-left font-display font-bold text-[#1E293B]">
                  Вход
                </th>
                <th className="px-4 py-3 text-left font-display font-bold text-[#1E293B]">
                  Передвижение
                </th>
                <th className="px-4 py-3 text-left font-display font-bold text-[#1E293B]">
                  Обслуживание
                </th>
                <th className="px-4 py-3 text-left font-display font-bold text-[#1E293B]">
                  Туалет
                </th>
                <th className="px-4 py-3 text-left font-display font-bold text-[#1E293B]">
                  Телефон
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {accessibilityRows.map((row, i) => (
                <tr key={i}>
                  <td className="px-4 py-3.5 text-[#1E293B] font-medium">{row.category}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                        row.status === 'Частично доступно'
                          ? 'bg-[#FFF8E1] text-[#F57F17]'
                          : 'bg-[#FFEBEE] text-[#C62828]'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-[#64748B]">{row.parking}</td>
                  <td className="px-4 py-3.5 text-[#64748B]">{row.entrance}</td>
                  <td className="px-4 py-3.5 text-[#64748B]">{row.movement}</td>
                  <td className="px-4 py-3.5 text-[#64748B]">{row.service}</td>
                  <td className="px-4 py-3.5 text-[#64748B]">{row.toilet}</td>
                  <td className="px-4 py-3.5 text-[#1E293B] font-medium whitespace-nowrap">
                    {row.phone}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Special Conditions */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-[#005F8C]" />
          Специальные условия обучения
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-5">
            <div className="w-10 h-10 rounded-[10px] bg-[#E0F7FA] flex items-center justify-center mb-3">
              <Accessibility className="w-5 h-5 text-[#005F8C]" />
            </div>
            <h3 className="font-display font-bold text-[#1E293B] mb-2">Индивидуальный подход</h3>
            <p className="text-[#64748B] text-sm leading-relaxed">
              Для лиц с ограниченными возможностями здоровья разрабатываются индивидуальные
              программы обучения с учётом их особенностей и рекомендаций врачей.
            </p>
          </div>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-5">
            <div className="w-10 h-10 rounded-[10px] bg-[#E0F7FA] flex items-center justify-center mb-3">
              <CheckCircle2 className="w-5 h-5 text-[#005F8C]" />
            </div>
            <h3 className="font-display font-bold text-[#1E293B] mb-2">Адаптированные программы</h3>
            <p className="text-[#64748B] text-sm leading-relaxed">
              Возможность обучения по адаптированным программам с изменёнными нагрузками и
              специальными методиками преподавания.
            </p>
          </div>
        </div>
      </section>

      {/* Route Map */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#005F8C]" />
          Условия пребывания
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#F39C12] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#1E293B] text-sm">Парковка</p>
                <p className="text-[#64748B] text-sm">Специализированная парковка отсутствует</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#F39C12] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#1E293B] text-sm">Пандусы</p>
                <p className="text-[#64748B] text-sm">
                  Пандусы для входа в здание в настоящее время отсутствуют
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#00A8C6] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#1E293B] text-sm">Медицинский кабинет</p>
                <p className="text-[#64748B] text-sm">Наличие медицинского кабинета на объекте</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#00A8C6] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#1E293B] text-sm">Спасательный пост</p>
                <p className="text-[#64748B] text-sm">Постоянное дежурство спасателей</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#F39C12] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#1E293B] text-sm">Специализированный туалет</p>
                <p className="text-[#64748B] text-sm">Отсутствует</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#00A8C6] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#1E293B] text-sm">Индивидуальные занятия</p>
                <p className="text-[#64748B] text-sm">
                  Возможность проведения индивидуальных занятий
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section>
        <div className="bg-[#F1F5F9] rounded-[12px] p-5 border border-[#005F8C]/20">
          <h3 className="font-display font-bold text-[#1E293B] mb-2">
            Обращения по вопросам доступности
          </h3>
          <p className="text-[#64748B] text-sm leading-relaxed mb-3">
            По всем вопросам, связанным с условиями доступности для лиц с ограниченными
            возможностями здоровья, обращайтесь в администрацию учреждения.
          </p>
          <div className="space-y-1.5 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#005F8C]" />
              <a href="tel:84212361554" className="text-[#1E293B] font-medium">
                8 (4212) 36-15-54
              </a>
              <span className="text-[#64748B]">(администрация)</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#005F8C]" />
              <a href="tel:84212362064" className="text-[#1E293B] font-medium">
                8 (4212) 36-20-64
              </a>
              <span className="text-[#64748B]">(администратор)</span>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
