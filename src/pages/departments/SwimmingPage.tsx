import { Link } from 'react-router-dom';
import { Trophy, Users, Clock, Phone } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { departmentsNavItems } from '@/components/pages/SidebarNav';

const seniorCoaches = [
  { name: 'Остроушко Сергей Викторович', spec: 'Спортивное плавание' },
  { name: 'Халазий Наталья Владимировна', spec: 'Спортивное плавание' },
  { name: 'Вергулес Инна Петровна', spec: 'Обучение плаванию' },
  { name: 'Малых Елена Витальевна', spec: 'Обучение плаванию' },
  { name: 'Парунина Татьяна Вениаминовна', spec: 'Спортивное плавание' },
  { name: 'Яблонская Фаина Геннадьевна', spec: 'Обучение плаванию' },
];

const teachers = [
  { name: 'Бережанский Михаил Владимирович', spec: 'Обучение взрослых, спортивное плавание' },
  { name: 'Кашуба Елена Васильевна', spec: 'Обучение детей' },
  { name: 'Литвинчук Арина Александровна', spec: 'Обучение детей' },
  { name: 'Калашникова Анна Юрьевна', spec: 'Обучение, спортивное плавание' },
];

const stages = [
  { name: 'Начальная подготовка (НП)', duration: '2 года', desc: 'Освоение базовых техник плавания, привыкание к воде, развитие общей физической подготовки' },
  { name: 'Учебно-тренировочный (УТЭ)', duration: '5 лет', desc: 'Углублённая техническая подготовка, участие в соревнованиях городского и краевого уровня' },
  { name: 'УТЭ-совершенствование', duration: '3 года', desc: 'Специализация по спортивным дисциплинам, выполнение разрядных нормативов' },
  { name: 'Высшее спортивное мастерство', duration: 'Без ограничений', desc: 'Подготовка крупных спортсменов, выполнение нормативов КМС и МС' },
];

const requirements = [
  'Пройти спортивный отбор, проводимый штатными тренерами школы.',
  'Иметь медицинскую справку об отсутствии противопоказаний для занятий плаванием.',
  'Для групп НП — возраст 6-8 лет (по согласованию с тренером возможен другой возраст).',
  'Для групп УТЭ — наличие спортивного разряда или рекомендации тренера.',
];

export default function SwimmingPage() {
  return (
    <PageLayout
      title="Отделение плавания"
      description="Флагманское направление МАУ ДО СШОР «Дельфин». 1157 обучающихся, 10 тренеров. Спортивная и оздоровительная подготовка."
      breadcrumbs={[
        { label: 'Отделения', path: '/departments' },
        { label: 'Плавание' },
      ]}
      sidebar={<SidebarNav title="Отделения" items={departmentsNavItems} />}
    >
      {/* Описание */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Описание отделения</h2>
        <p className="text-[#64748B] leading-relaxed mb-4">
          Отделение плавания — флагманское направление МАУ ДО СШОР «Дельфин» и основа всей деятельности школы.
          С момента основания учреждения в 2016 году именно плавание стало базовым видом спорта, на базе которого
          выстроена вся инфраструктура, методическая система и тренерский корпус. Сегодня отделение объединяет{' '}
          <strong className="text-[#1E293B]">1157 обучающихся</strong>, из которых 157 занимаются в группах
          спортивной подготовки на бюджетной основе и 1000 — в платных группах по спортивному и оздоровительному плаванию.
        </p>
        <p className="text-[#64748B] leading-relaxed mb-4">
          Занятия проводятся в плавательном бассейне на 5 дорожек длиной 25 метров, расположенном по адресу{' '}
          <strong className="text-[#1E293B]">ул. Королёва, 4В</strong> в Хабаровске. Бассейн оборудован современной
          системой водоподготовки, раздевалками, душевыми и гардеробом.
        </p>
        <p className="text-[#64748B] leading-relaxed">
          Отделение реализует полный цикл спортивной подготовки: от начального обучения плаванию детей дошкольного и
          младшего школьного возраста до этапа высшего спортивного мастерства.
        </p>
      </section>

      {/* Тренерский состав */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-[#005F8C]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Тренерский состав</h2>
        </div>
        <p className="text-[#64748B] leading-relaxed mb-4">
          В отделении плавания работают <strong className="text-[#1E293B]">10 специалистов</strong>, из которых 6 имеют высшую квалификационную категорию.
        </p>

        <h3 className="font-display font-bold text-lg text-[#1E293B] mb-3">Тренеры высшей категории</h3>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] overflow-hidden mb-6">
          <table className="w-full text-sm">
            <thead className="bg-[#F1F5F9]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Ф.И.О.</th>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Специализация</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {seniorCoaches.map((coach) => (
                <tr key={coach.name}>
                  <td className="px-4 py-3 text-[#1E293B]">{coach.name}</td>
                  <td className="px-4 py-3 text-[#64748B]">{coach.spec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="font-display font-bold text-lg text-[#1E293B] mb-3">Тренеры-преподаватели</h3>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#F1F5F9]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Ф.И.О.</th>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Специализация</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {teachers.map((t) => (
                <tr key={t.name}>
                  <td className="px-4 py-3 text-[#1E293B]">{t.name}</td>
                  <td className="px-4 py-3 text-[#64748B]">{t.spec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Достижения */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="w-5 h-5 text-[#F39C12]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Достижения спортсменов</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <Trophy className="w-5 h-5 text-[#F39C12] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#1E293B]">Алина Церегородцева</strong> — присвоено звание{' '}
                <strong className="text-[#1E293B]">Мастер спорта России</strong> (10 апреля 2024 года). Знаковое событие для школы и всего Хабаровского края.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Trophy className="w-5 h-5 text-[#00A8C6] shrink-0 mt-0.5" />
              <span className="text-[#64748B]"><strong className="text-[#1E293B]">Анастасия Котельникова</strong> — серебряный призёр IX Российско-Китайских молодёжных игр.</span>
            </li>
            <li className="flex items-start gap-3">
              <Trophy className="w-5 h-5 text-[#005F8C] shrink-0 mt-0.5" />
              <span className="text-[#64748B]">Победы и призовые места в краевых соревнованиях <strong className="text-[#1E293B]">«Амурские тигрята»</strong>.</span>
            </li>
            <li className="flex items-start gap-3">
              <Trophy className="w-5 h-5 text-[#005F8C] shrink-0 mt-0.5" />
              <span className="text-[#64748B]">Успешные выступления на межрегиональных соревнованиях <strong className="text-[#1E293B]">«Сахалинский рубеж»</strong>.</span>
            </li>
            <li className="flex items-start gap-3">
              <Trophy className="w-5 h-5 text-[#005F8C] shrink-0 mt-0.5" />
              <span className="text-[#64748B]">Участие в крупнейших всероссийских стартах: <strong className="text-[#1E293B]">Спартакиада учащихся России</strong>, международные игры <strong className="text-[#1E293B]">«Дети Азии»</strong>.</span>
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
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Описание</th>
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

      {/* Нормативы */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Нормативы для зачисления</h2>
        <p className="text-[#64748B] leading-relaxed mb-4">
          Для поступления в группы спортивной подготовки необходимо:
        </p>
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

      {/* Как записаться */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Как записаться</h2>
        <div className="space-y-4">
          <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
            <h3 className="font-display font-bold text-lg text-[#1E293B] mb-2">Бюджетные группы спортивной подготовки</h3>
            <p className="text-[#64748B] leading-relaxed">
              Зачисление через АИС «Мой спорт»:{' '}
              <a
                href="https://enrollment.moisport.ru/schools/1866/announcements"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#005F8C] hover:underline"
              >
                enrollment.moisport.ru
              </a>
              . В 2026 году объявлен набор в СОГ «Плавание» (35 вакантных мест).
            </p>
          </div>
          <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
            <h3 className="font-display font-bold text-lg text-[#1E293B] mb-2">Платные группы обучения плаванию</h3>
            <p className="text-[#64748B] leading-relaxed">
              Запись через страницу <Link to="/services/signup" className="text-[#005F8C] hover:underline">«Онлайн-запись»</Link> или по телефону{' '}
              <a href="tel:+79141942427" className="text-[#005F8C] hover:underline">+7 914 194-24-27</a>.
            </p>
          </div>
          <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
            <h3 className="font-display font-bold text-lg text-[#1E293B] mb-2">Свободное плавание</h3>
            <p className="text-[#64748B] leading-relaxed">
              Расписание и цены на странице <Link to="/services/free-swim" className="text-[#005F8C] hover:underline">«Свободное плавание»</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Расписание */}
      <section className="mb-6">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Расписание занятий</h2>
        <div className="bg-[#F1F5F9] rounded-[12px] border border-[#E2E8F0] p-5 flex items-start gap-3">
          <Phone className="w-5 h-5 text-[#005F8C] shrink-0 mt-0.5" />
          <p className="text-[#64748B] leading-relaxed">
            Расписание тренировок формируется тренерским составом ежегодно и зависит от этапа подготовки и возрастной группы.
            Уточнить актуальное расписание можно на странице <Link to="/services/schedule" className="text-[#005F8C] hover:underline">«Расписание занятий»</Link>,
            по телефону администратора:{' '}
            <a href="tel:84212362064" className="text-[#005F8C] hover:underline">8 (4212) 36-20-64</a>,
            или у непосредственного тренера группы.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
