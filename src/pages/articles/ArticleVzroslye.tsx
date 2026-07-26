import { Link } from 'react-router-dom';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { articlesNavItems } from '@/components/pages/SidebarNav';
import {
  Users,
  GraduationCap,
  Target,
  Brain,
  Award,

  Lightbulb,

  ChevronRight,
} from 'lucide-react';

const stages = [
  {
    stage: 'Этап 1',
    title: 'Привыкание к воде',
    duration: '2–4 занятия',
    items: [
      'Знакомство с водной средой, преодоление страха',
      'Упражнения на задержку дыхания, погружение лица',
      'Открытие глаз под водой, дыхание в трубочку',
      'Плавание с доской, скольжение у бортика',
      'Первые попытки оттолкнуться от стены и проплыть несколько метров',
    ],
  },
  {
    stage: 'Этап 2',
    title: 'Основы кроля',
    duration: '6–10 занятий',
    items: [
      'Работа ног с доской у бортика и в свободном плавании',
      'Отработка работы рук на суше и в воде',
      'Координация дыхания с гребковыми движениями',
      'Первые самостоятельные заплывы на 10–25 метров',
      'Развитие уверенности в воде',
    ],
  },
  {
    stage: 'Этап 3',
    title: 'Совершенствование техники',
    duration: '10–20 занятий',
    items: [
      'Увеличение дистанции до 50–100 метров без остановки',
      'Работа над ошибками, корректировка техники',
      'Знакомство с другими стилями плавания (брасс, на спине)',
      'Развитие выносливости и скорости',
      'Тренировка стартов и поворотов',
    ],
  },
  {
    stage: 'Этап 4',
    title: 'Уверенное плавание',
    duration: '20+ занятий',
    items: [
      'Уверенное плавание на дистанции 200–500 метров без остановки',
      'Владение 2–4 стилями плавания на базовом уровне',
      'Готовность к самостоятельным тренировкам в режиме свободного плавания',
      'Возможность участия в любительских стартах',
    ],
  },
];

const groupVsIndividual = [
  { criterion: 'Стоимость', group: 'Более доступная', individual: 'Выше' },
  { criterion: 'Количество человек', group: '4–8 человек в группе', individual: '1 человек с тренером' },
  { criterion: 'Темп обучения', group: 'Общий для группы', individual: 'Полностью индивидуальный' },
  { criterion: 'Внимание тренера', group: 'Распределяется между участниками', individual: 'Максимальное внимание' },
  { criterion: 'Гибкость расписания', group: 'Фиксированное расписание группы', individual: 'Договариваетесь напрямую' },
  { criterion: 'Мотивация', group: 'Командный дух, поддержка', individual: 'Личная ответственность' },
  { criterion: 'Рекомендуется', group: 'Базовый уровень, обучение с нуля', individual: 'Страх воды, ускоренный темп, специальные цели' },
];

const schedule = [
  { day: 'Понедельник', time: '19:00–20:00', group: 'Взрослые начинающие', level: 'С нуля' },
  { day: 'Среда', time: '19:00–20:00', group: 'Взрослые начинающие', level: 'С нуля' },
  { day: 'Пятница', time: '19:00–20:00', group: 'Взрослые начинающие', level: 'С нуля' },
  { day: 'Вторник', time: '20:00–21:00', group: 'Взрослые продолжающие', level: 'Базовый' },
  { day: 'Четверг', time: '20:00–21:00', group: 'Взрослые продолжающие', level: 'Базовый' },
];

const tips = [
  'Не стесняйтесь — в группе такие же начинающие взрослые',
  'Будьте терпеливы — освоить базовое плавание получится через 10–15 регулярных тренировок',
  'Занимайтесь регулярно — минимум 2 раза в неделю для стабильного прогресса',
  'Практикуйтесь дома — сухопутные упражнения ускоряют обучение',
  'Не сравнивайте себя с другими — каждый человек учится в своём темпе',
  'Сообщайте тренеру о своих страхах — хороший тренер всегда поможет их преодолеть',
  'Не пропускайте разминку — она обязательна для предотвращения травм',
  'Надевайте очки — они не только защищают глаза, но и дают уверенность под водой',
];

export default function ArticleVzroslye() {
  return (
    <PageLayout
      title="Как научиться плавать взрослому: с нуля до уверенного пловца"
      description="Научитесь плавать с нуля в СШОР «Дельфин» Хабаровск. Групповые и индивидуальные занятия для взрослых. Опытные тренеры, удобное расписание."
      breadcrumbs={[
        { label: 'Статьи', path: '/articles' },
        { label: 'Обучение взрослых' },
      ]}
      sidebar={<SidebarNav title="Статьи" items={articlesNavItems} />}
    >
      <article className="space-y-10">
        {/* Intro */}
        <p className="text-[#64748B] leading-relaxed text-lg">
          Многие взрослые люди считают, что научиться плавать можно только в
          детстве, и если в школе не получилось освоить этот навык — то шанс
          упущен навсегда. Это глубокое заблуждение. В СШОР «Дельфин» в
          Хабаровске ежегодно десятки взрослых людей разного возраста успешно
          осваивают плавание с нуля и достигают уверенного уровня.
        </p>

        {/* Почему никогда не поздно */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Почему никогда не поздно
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <p className="text-[#64748B] leading-relaxed mb-4">
              Взрослый организм обладает рядом существенных преимуществ для
              обучения плаванию по сравнению с детьми:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: Brain, title: 'Осознанный подход', desc: 'Взрослые лучше понимают словесные инструкции тренера, могут осознанно контролировать свои движения' },
                { icon: Target, title: 'Дисциплина', desc: 'Регулярное посещение тренировок не требует родительского контроля' },
                { icon: Award, title: 'Высокая мотивация', desc: 'Чёткое понимание цели (здоровье, безопасность, новый навык, физическая форма)' },
                { icon: Users, title: 'Контроль страха', desc: 'Взрослые могут рационально работать со своими страхами, анализировать их и преодолевать' },
              ].map((adv, i) => {
                const Icon = adv.icon;
                return (
                  <div key={i} className="bg-[#F1F5F9] rounded-[12px] p-5 flex gap-3">
                    <div className="bg-[#E0F7FA] w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#005F8C]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1E293B] text-sm mb-1">{adv.title}</h3>
                      <p className="text-[#64748B] text-xs leading-relaxed">{adv.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 bg-[#FFF8E1] border-l-4 border-[#F39C12] p-4 rounded">
              <p className="text-[#1E293B] text-sm">
                Средний возраст учеников взрослых групп в СШОР «Дельфин» —{' '}
                <strong>30–50 лет</strong>, но среди них есть и молодые люди
                18–20 лет, и активные пенсионеры за 65. Главное — искреннее
                желание научиться и готовность регулярно посещать занятия.
              </p>
            </div>
          </div>
        </section>

        {/* Этапы обучения */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Этапы обучения
          </h2>
          <div className="space-y-4">
            {stages.map((s, i) => (
              <div
                key={i}
                className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-[#005F8C] w-10 h-10 rounded-full flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#005F8C] uppercase tracking-wider">
                      {s.stage}
                    </span>
                    <h3 className="font-semibold text-[#1E293B]">{s.title}</h3>
                  </div>
                  <span className="ml-auto bg-[#E0F7FA] text-[#005F8C] text-xs font-medium px-3 py-1 rounded-full">
                    {s.duration}
                  </span>
                </div>
                <ul className="space-y-2">
                  {s.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-[#64748B] text-sm">
                      <ChevronRight className="w-4 h-4 text-[#00A8C6] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Индивидуальные vs групповые */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Индивидуальные vs групповые занятия
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Критерий</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Групповые</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Индивидуальные</th>
                  </tr>
                </thead>
                <tbody>
                  {groupVsIndividual.map((row, i) => (
                    <tr key={i} className="border-b border-[#F0F4F8] last:border-b-0">
                      <td className="py-3 px-6 text-[#1E293B] font-medium">{row.criterion}</td>
                      <td className="py-3 px-6 text-[#64748B]">{row.group}</td>
                      <td className="py-3 px-6 text-[#64748B]">{row.individual}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-4 bg-[#FFF8E1] border-l-4 border-[#F39C12] p-4 rounded">
            <div className="flex items-start gap-2">
              <Lightbulb className="w-5 h-5 text-[#F39C12] shrink-0 mt-0.5" />
              <p className="text-[#1E293B] text-sm">
                <strong>Рекомендация:</strong> начните с групповых занятий,
                чтобы освоить базовые навыки в комфортной обстановке среди
                таких же начинающих. Если требуется индивидуальный подход —
                перейдите на персональные тренировки.
              </p>
            </div>
          </div>
        </section>

        {/* Тренер */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Тренер Бережанский Михаил Владимирович
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <p className="text-[#64748B] leading-relaxed mb-4">
              Одним из ведущих тренеров по обучению взрослых в СШОР «Дельфин»
              является{' '}
              <Link to="/sveden/teachers" className="text-[#005F8C] hover:underline font-medium">
                Бережанский Михаил Владимирович
              </Link>
              . Подробная информация о тренерском составе школы доступна на
              странице <Link to="/sveden/teachers" className="text-[#005F8C] hover:underline">Педагогический состав</Link>.
            </p>
            <p className="text-[#1E293B] font-medium mb-3">Все тренеры СШОР «Дельфин» имеют:</p>
            <ul className="space-y-2">
              {[
                'Профильное спортивное образование',
                'Многолетний опыт работы с взрослыми учениками',
                'Медицинскую подготовку и знание анатомии',
                'Сертификаты тренеров-преподавателей',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-[#64748B] text-sm">
                  <Award className="w-4 h-4 text-[#F39C12] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Расписание */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Расписание занятий взрослых
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">День</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Время</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Группа</th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">Уровень</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((row, i) => (
                    <tr key={i} className="border-b border-[#F0F4F8] last:border-b-0">
                      <td className="py-3 px-6 text-[#1E293B] font-medium">{row.day}</td>
                      <td className="py-3 px-6 text-[#005F8C] font-medium">{row.time}</td>
                      <td className="py-3 px-6 text-[#64748B]">{row.group}</td>
                      <td className="py-3 px-6 text-[#64748B]">{row.level}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-[#64748B] text-sm mt-4">
            Актуальное расписание уточняйте на странице{' '}
            <Link to="/services/adult-swim" className="text-[#005F8C] hover:underline">
              Обучение взрослых
            </Link>{' '}
            или по телефону администрации. Возможны изменения в связи с
            проведением соревнований.
          </p>
        </section>

        {/* Советы */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Советы для взрослых начинающих
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <div className="space-y-4">
              {tips.map((tip, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="bg-[#005F8C] w-6 h-6 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-white text-xs font-bold">{i + 1}</span>
                  </div>
                  <p className="text-[#64748B] text-sm leading-relaxed">{tip}</p>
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
              { to: '/services/adult-swim', label: 'Обучение взрослых — подробнее' },
              { to: '/sveden/teachers', label: 'Тренерский состав' },
              { to: '/services/signup', label: 'Запись на занятия' },
              { to: '/services/free-swim', label: 'Свободное плавание' },
              { to: '/articles/polza-plavaniya-dlya-zdorovya', label: 'Польза плавания' },
              { to: '/services/schedule', label: 'Расписание занятий' },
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
