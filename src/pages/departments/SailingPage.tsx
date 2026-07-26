import { Users, Clock, MapPin, Phone } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { departmentsNavItems } from '@/components/pages/SidebarNav';

const stages = [
  { name: 'Начальная подготовка', duration: '3 года', desc: 'Знакомство с парусным вооружением, базовые навыки управления яхтой, обучение плаванию' },
  { name: 'Учебно-тренировочный', duration: '5 лет', desc: 'Отработка техники управления яхтой на различных курсах, участие в учебных регатах' },
  { name: 'УТЭ-совершенствование', duration: 'Без ограничений', desc: 'Специализация в олимпийском классе, участие в соревнованиях краевого и окружного уровня' },
  { name: 'Высшее спортивное мастерство', duration: 'Без ограничений', desc: 'Подготовка спортсменов резерва сборных, участие в чемпионатах России' },
];

const requirements = [
  'Возраст 8-10 лет (начальная подготовка)',
  'Умение плавать',
  'Хорошая физическая подготовка',
  'Медицинская справка об отсутствии противопоказаний',
  'Стремление к самостоятельности и готовность к работе в команде',
];

export default function SailingPage() {
  return (
    <PageLayout
      title="Парусный спорт"
      description="Единственное в Хабаровске муниципальное учреждение по подготовке юных яхтсменов. 22 спортсмена, тренировки на реке Амур."
      breadcrumbs={[
        { label: 'Отделения', path: '/departments' },
        { label: 'Парусный спорт' },
      ]}
      sidebar={<SidebarNav title="Отделения" items={departmentsNavItems} />}
    >
      {/* Описание */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Описание отделения</h2>
        <p className="text-[#64748B] leading-relaxed mb-4">
          Отделение парусного спорта СШОР «Дельфин» — <strong className="text-[#1E293B]">единственное в Хабаровске</strong>{' '}
          муниципальное учреждение, осуществляющее системную подготовку юных яхтсменов.
          В отделении занимаются <strong className="text-[#1E293B]">22 воспитанника</strong>, все — на бюджетной основе.
        </p>
        <p className="text-[#64748B] leading-relaxed mb-4">
          Парусный спорт — олимпийский вид спорта, который развивает у детей и подростков редкое сочетание физических
          и интеллектуальных качеств: выносливость, ловкость, тактическое мышление, умение считывать погодные условия
          и принимать решения в быстро меняющейся обстановке.
        </p>
        <p className="text-[#64748B] leading-relaxed mb-4">
          Тренировки проходят на уникальной акватории <strong className="text-[#1E293B]">затона РЭБ Флота на реке Амур</strong>{' '}
          по адресу <strong className="text-[#1E293B]">ул. Юнгов, 15/1</strong>.
        </p>
        <p className="text-[#64748B] leading-relaxed">
          Парусный спорт учит самостоятельности, дисциплине и ответственности — юный яхтсмен должен уметь контролировать
          своё судно в любых условиях, понимать воздействие ветра и течения, работать в команде экипажа.
        </p>
      </section>

      {/* Тренерский состав */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-[#005F8C]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Тренерский состав</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#F1F5F9]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Ф.И.О.</th>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Квалификация</th>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Контакты</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              <tr>
                <td className="px-4 py-3 text-[#1E293B] font-medium">Гоман Алексей Петрович</td>
                <td className="px-4 py-3 text-[#64748B]">Высшая категория</td>
                <td className="px-4 py-3 text-[#64748B]">
                  <a href="tel:89242022952" className="text-[#005F8C] hover:underline">8-924-202-29-52</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[#64748B] leading-relaxed mt-4">
          Тренер высшей квалификационной категории с многолетним опытом подготовки спортсменов по парусному спорту.
          Под руководством Алексея Петровича воспитанники отделения регулярно участвуют в соревнованиях регионального
          и окружного уровня, осваивают различные олимпийские классы яхт.
        </p>
      </section>

      {/* Этапы подготовки */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-[#005F8C]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Этапы спортивной подготовки</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#F1F5F9]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Этап</th>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Продолжительность</th>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Особенности</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {stages.map((s) => (
                <tr key={s.name}>
                  <td className="px-4 py-3 font-medium text-[#1E293B] whitespace-nowrap">{s.name}</td>
                  <td className="px-4 py-3 text-[#64748B] whitespace-nowrap">{s.duration}</td>
                  <td className="px-4 py-3 text-[#64748B]">{s.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Как записаться */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Как записаться</h2>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Phone className="w-5 h-5 text-[#005F8C]" />
            <h3 className="font-display font-bold text-lg text-[#1E293B]">Контакты для записи</h3>
          </div>
          <ul className="space-y-2 text-[#64748B]">
            <li><strong className="text-[#1E293B]">Время приёма:</strong> Пн-Пт, 10:00-17:00</li>
            <li>
              <strong className="text-[#1E293B]">Телефон тренера:</strong>{' '}
              <a href="tel:89242022952" className="text-[#005F8C] hover:underline">8-924-202-29-52</a>{' '}
              (Гоман Алексей Петрович)
            </li>
            <li><strong className="text-[#1E293B]">Адрес для записи:</strong> ул. Юнгов, 15/1, затон РЭБ Флота</li>
          </ul>
        </div>

        <h3 className="font-display font-bold text-lg text-[#1E293B] mb-3">Требования к кандидатам</h3>
        <ul className="space-y-2">
          {requirements.map((r, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-[#005F8C] text-white text-xs flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span className="text-[#64748B]">{r}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Место тренировок */}
      <section className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-5 h-5 text-[#00A8C6]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Место тренировок</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
          <ul className="space-y-2 text-[#64748B]">
            <li><strong className="text-[#1E293B]">Адрес:</strong> ул. Юнгов, 15/1, затон РЭБ Флота</li>
            <li><strong className="text-[#1E293B]">Акватория:</strong> река Амур</li>
            <li><strong className="text-[#1E293B]">Инфраструктура:</strong> элинг для хранения яхт, раздевалки, площадка для подготовки инвентаря</li>
            <li><strong className="text-[#1E293B]">Транспорт:</strong> уточняйте у тренера отделения</li>
          </ul>
        </div>
      </section>
    </PageLayout>
  );
}
