import { Anchor, Users, MapPin, Clock, ExternalLink } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { departmentsNavItems } from '@/components/pages/SidebarNav';

const coaches = [
  { name: 'Брал Семён Георгиевич', qualification: 'Высшая категория' },
  { name: 'Быков Анатолий Сергеевич', qualification: 'Высшая категория' },
  { name: 'Нахамяев Вячеслав Тофикович', qualification: 'Президент федерации гребли на байдарках и каноэ' },
  { name: 'Десятников Станислав Андреевич', qualification: 'Кандидат в мастера спорта' },
];

const stages = [
  { name: 'Начальная подготовка', duration: '3 года', desc: 'Обучение плаванию, общая физическая подготовка, знакомство с техникой гребли' },
  { name: 'Учебно-тренировочный', duration: '5 лет', desc: 'Освоение техники гребли на байдарках и каноэ, участие в соревнованиях' },
  { name: 'УТЭ-совершенствование', duration: 'Без ограничений', desc: 'Специализация, выполнение разрядных нормативов, выступления на краевых и окружных стартах' },
  { name: 'Высшее спортивное мастерство', duration: 'Без ограничений', desc: 'Подготовка спортсменов резерва сборных команд, выступления на чемпионатах России и международных соревнованиях' },
];

export default function RowingPage() {
  return (
    <PageLayout
      title="Гребля на байдарках и каноэ"
      description="Одно из самых престижных направлений СШОР «Дельфин». 24 спортсмена, тренировки на реке Амур. Воспитанник — Иван Штыль, бронзовый призёр ОИ-2012."
      breadcrumbs={[
        { label: 'Отделения', path: '/departments' },
        { label: 'Гребля на байдарках и каноэ' },
      ]}
      sidebar={<SidebarNav title="Отделения" items={departmentsNavItems} />}
    >
      {/* Описание */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Описание отделения</h2>
        <p className="text-[#64748B] leading-relaxed mb-4">
          Отделение гребли на байдарках и каноэ — одно из самых престижных направлений СШОР «Дельфин»,
          славящееся богатой историей подготовки спортсменов мирового уровня. В отделении занимаются{' '}
          <strong className="text-[#1E293B]">24 воспитанника</strong>, все — на бюджетной основе в рамках программы спортивной подготовки.
        </p>
        <p className="text-[#64748B] leading-relaxed mb-4">
          Гребля на байдарках и каноэ — олимпийский вид спорта, входящий в программу Игр с 1936 года,
          и Хабаровск традиционно занимает одно из ведущих мест в России по этому виду.
        </p>
        <p className="text-[#64748B] leading-relaxed mb-4">
          Тренировки проводятся на уникальной природной акватории — <strong className="text-[#1E293B]">затоне РЭБ Флота</strong> на реке Амур
          по адресу <strong className="text-[#1E293B]">ул. Юнгов, 15/1</strong>. Это идеальное место для гребного спорта:
          защищённая от течения акватория позволяет отрабатывать технику в любых погодных условиях.
        </p>
        <p className="text-[#64748B] leading-relaxed">
          Спортсмены отделения выступают в олимпийских классах байдарок и каноэ, осваивая дистанции от 200 метров (спринт) до 5000 метров (длинная дистанция).
        </p>
      </section>

      {/* Тренерский состав */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-[#005F8C]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Тренерский состав</h2>
        </div>
        <p className="text-[#64748B] leading-relaxed mb-4">
          Отделение располагает высококвалифицированным тренерским составом, включающим специалистов высшей категории и действующих спортсменов:
        </p>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#F1F5F9]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Ф.И.О.</th>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Квалификация</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {coaches.map((c) => (
                <tr key={c.name}>
                  <td className="px-4 py-3 text-[#1E293B]">{c.name}</td>
                  <td className="px-4 py-3 text-[#64748B]">{c.qualification}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Знаменитые воспитанники */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Anchor className="w-5 h-5 text-[#F39C12]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Знаменитые воспитанники</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
          <h3 className="font-display font-bold text-lg text-[#1E293B] mb-3">Иван Штыль</h3>
          <p className="text-[#64748B] leading-relaxed mb-4">
            Гордость школы и всего хабаровского спорта — выпускник гребной школы Хабаровска:
          </p>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F39C12] mt-2 shrink-0" />
              <span className="text-[#64748B]"><strong className="text-[#1E293B]">Бронзовый призёр Олимпийских игр 2012 года</strong> в Лондоне (байдарка-одиночка, 200 метров)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F39C12] mt-2 shrink-0" />
              <span className="text-[#64748B]"><strong className="text-[#1E293B]">17-кратный чемпион мира</strong> в спринтерской гребле</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F39C12] mt-2 shrink-0" />
              <span className="text-[#64748B]">Многократный чемпион России, Европы и мира</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F39C12] mt-2 shrink-0" />
              <span className="text-[#64748B]">Яркий пример того, как хабаровская школа гребли готовит спортсменов элитного мирового уровня</span>
            </li>
          </ul>
        </div>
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

      {/* Место тренировок */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-5 h-5 text-[#00A8C6]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Место тренировок</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
          <ul className="space-y-2 text-[#64748B]">
            <li><strong className="text-[#1E293B]">Адрес:</strong> ул. Юнгов, 15/1, затон РЭБ Флота</li>
            <li><strong className="text-[#1E293B]">Акватория:</strong> река Амур</li>
            <li><strong className="text-[#1E293B]">Инфраструктура:</strong> элинг, раздевалки, площадка для сушки и хранения инвентаря</li>
            <li><strong className="text-[#1E293B]">Транспорт:</strong> уточняйте у тренеров отделения</li>
          </ul>
        </div>
      </section>

      {/* Как записаться */}
      <section className="mb-6">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Как записаться</h2>
        <div className="bg-[#F1F5F9] rounded-[12px] border border-[#E2E8F0] p-5 mb-4">
          <p className="text-[#64748B] leading-relaxed mb-3">
            Набор в отделение гребли на байдарках и каноэ осуществляется через АИС «Мой спорт":{' '}
            <a
              href="https://enrollment.moisport.ru/schools/1866/announcements"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#005F8C] hover:underline inline-flex items-center gap-1"
            >
              enrollment.moisport.ru
              <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
          <h3 className="font-display font-bold text-lg text-[#1E293B] mb-3">Требования к кандидатам</h3>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#005F8C] mt-2 shrink-0" />
              <span className="text-[#64748B]">Возраст 8-10 лет (для групп начальной подготовки)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#005F8C] mt-2 shrink-0" />
              <span className="text-[#64748B]">Умение плавать</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#005F8C] mt-2 shrink-0" />
              <span className="text-[#64748B]">Хорошая физическая подготовка</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#005F8C] mt-2 shrink-0" />
              <span className="text-[#64748B]">Медицинская справка об отсутствии противопоказаний</span>
            </li>
          </ul>
        </div>
      </section>
    </PageLayout>
  );
}
