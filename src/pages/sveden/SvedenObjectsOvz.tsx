import { Helmet } from 'react-helmet-async';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  Waves,
  Dumbbell,
  Anchor,
  Cpu,
  UtensilsCrossed,
  HeartPulse,
  Thermometer,
  Wind,
  Info,
  Accessibility,
  Phone,
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Wifi,
  BookOpen,
  Home,
  GraduationCap,
} from 'lucide-react';

/* ────────────── Part 1: MTO data ────────────── */

const poolSpecs = [
  { label: 'Размеры', value: '5 дорожек × 25 метров' },
  { label: 'Глубина', value: 'от 1,2 м до 4,0 м (переменная)' },
  { label: 'Подогрев воды', value: 'Да' },
  { label: 'Температура воды', value: '27–28°C (спортивная зона)' },
  { label: 'Вентиляция', value: 'Принудительная приточно-вытяжная' },
];

const auxiliaryRooms = [
  { name: 'Спортивный зал', desc: 'Зал для сухопутной физической подготовки, оборудованный тренажёрами и спортивным инвентарём' },
  { name: 'Раздевалки', desc: 'Отдельные раздевальные для мужчин и женщин' },
  { name: 'Душевые', desc: 'Горячий душ, соблюдение санитарных норм' },
  { name: 'Гардероб', desc: 'Камеры хранения для личных вещей' },
  { name: 'Медицинский кабинет', desc: 'Кабинет медицинского работника для оказания первой помощи и проведения медицинского контроля' },
  { name: 'Спасательный пост', desc: 'Пост спасателя с постоянным дежурством во время работы бассейна' },
  { name: 'Административные помещения', desc: 'Кабинеты администрации, методические кабинеты' },
];

const waterObjects = [
  { name: 'Акватория реки Амур', desc: 'Затон РЭБ Флота — место проведения тренировок и соревнований по гребле на байдарках и каноэ, парусному спорту' },
  { name: 'Элинг для лодок', desc: 'Помещение для хранения и обслуживания спортивных судов (байдарки, каноэ, парусные лодки)' },
  { name: 'Пирс/причал', desc: 'Место спуска и подъёма спортивных судов' },
];

const techEquipment = [
  'Система водоподготовки и фильтрации бассейна',
  'Устройства стартовой сигнализации',
  'Электронное табло для отображения результатов',
  'Спортивный инвентарь (доски, ласты, трубки, палки, оборудование для водного поло)',
  'Тренажёры и оборудование для сухопутной подготовки',
  'Спасательное оборудование (спасательные круги, носилки, подручные средства)',
  'Медицинское оборудование для оказания первой помощи',
];

const healthConditions = [
  'Медицинский кабинет с дежурством медицинского работника',
  'Обязательный медицинский допуск к занятиям',
  'Соблюдение санитарно-гигиенических норм содержания бассейна',
  'Регулярный медицинский контроль состояния здоровья обучающихся',
];

/* ────────────── Part 2: Accessibility data ────────────── */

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

/* ────────────── Section divider component ────────────── */

function SectionPart({ number, title }: { number: number; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center">
        <span className="text-white font-display font-bold text-sm">{number}</span>
      </div>
      <div className="flex-1 h-px bg-[hsl(var(--border))]" />
      <span className="font-display font-bold text-lg text-[hsl(var(--foreground))]">{title}</span>
      <div className="flex-1 h-px bg-[hsl(var(--border))]" />
    </div>
  );
}

/* ────────────── Page ────────────── */

export default function SvedenObjectsOvz() {
  return (
    <PageLayout
      title="Материально-техническое обеспечение и оснащенность образовательного процесса. Доступная среда"
      description="Сведения о материально-техническом обеспечении образовательного процесса и условиях доступности для лиц с ограниченными возможностями здоровья в МАУ ДО СШОР «Дельфин»."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'МТО и доступная среда' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      <Helmet>
        <title>МТО и доступная среда — СШОР Дельфин</title>
      </Helmet>

      {/* ════════════════════════════════════════════
          Part 1: Материально-техническое обеспечение
          ════════════════════════════════════════════ */}
      <SectionPart number={1} title="Материально-техническое обеспечение и оснащённость образовательного процесса" />

      {/* а) Учебные кабинеты */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-[hsl(var(--primary))]" />
          Учебные кабинеты
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Кабинет</th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Назначение</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Кабинет метода плавания</td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    Теоретические занятия по методике обучения плаванию, разбор техники плавания по видеозаписям, планирование тренировочного процесса
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Класс теории спорта</td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    Проведение теоретических занятий по теории физической культуры и спорта, спортивной медицины, тактике спортивных соревнований
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* б) Объекты для практических занятий */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Waves className="w-5 h-5 text-[hsl(var(--primary))]" />
          Объекты для проведения практических занятий
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Объект</th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Характеристики</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Плавательный бассейн 25 м</td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">5 дорожек, глубина 1,2–4,0 м, подогрев воды, стартовые тумбы, электронное табло</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Плавательный бассейн 50 м</td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">8 дорожек, глубина 1,4–2,2 м, подогрев воды, стартовые тумбы, электронное табло</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Тренажёрный зал</td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    Сухопутная физическая подготовка: силовые и кардиотренажёры, гимнастический инвентарь, зона ОФП
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* г) Объекты спорта */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Anchor className="w-5 h-5 text-[hsl(var(--primary))]" />
          Объекты спорта
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Объект</th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Описание</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Плавательный бассейн (25 м)</td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">5 дорожек, глубина 1,2–4,0 м, подогрев воды, электронное табло</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Плавательный бассейн (50 м)</td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">8 дорожек, глубина 1,4–2,2 м, подогрев воды, электронное табло</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Гребной клуб</td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    База на акватории реки Амур (затон РЭБ Флота): элинг, причал, пирс для спуска спортивных судов
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Яхт-клуб</td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    База для занятий парусным спортом, хранение и обслуживание парусных лодок, место проведения тренировок
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* д) Средства обучения */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Dumbbell className="w-5 h-5 text-[hsl(var(--primary))]" />
          Средства обучения и воспитания
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[hsl(var(--foreground))]">
            {[
              'Спортивный инвентарь: доски, ласты, трубки, палки для плавания',
              'Оборудование для водного поло: мячи, каски, ворота',
              'Гребные суда: байдарки, каноэ, вёсла',
              'Парусное оборудование: парусные лодки, такелаж',
              'Силовые и кардиотренажёры для сухопутной подготовки',
              'Гимнастический инвентарь: маты, скакалки, обручи, эспандеры',
              'Учебно-методическая литература и пособия',
              'Видеооборудование для разбора техники плавания',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--primary))] shrink-0 mt-2" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* е) Доступ к ИС */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Wifi className="w-5 h-5 text-[hsl(var(--primary))]" />
          Условия доступа к информационным системам
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Ресурс</th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Описание</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Wi-Fi</td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    Беспроводной доступ к сети Интернет на территории учреждения для обучающихся, родителей и сотрудников
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Компьютерный класс</td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    Рабочие станции с выходом в Интернет, доступ к образовательным ресурсам и электронным библиотечным системам
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ж) Электронные образовательные ресурсы */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[hsl(var(--primary))]" />
          Электронные образовательные ресурсы
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <ul className="space-y-2.5 text-[hsl(var(--foreground))]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <span>
                Доступ к федеральным государственным образовательным стандартам (ФГОС) через{' '}
                <a href="https://fgos.ru" target="_blank" rel="noopener noreferrer" className="text-[hsl(var(--primary))] hover:underline font-medium">fgos.ru</a>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <span>Электронная библиотека учебно-методической литературы по плаванию и водным видам спорта</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <span>База видеоматериалов для анализа техники плавания и обучающих фильмов</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <span>
                Федеральная государственная информационная система «ФИС ФРДО» — учёт и хранение документов об образовании
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* з) Общежитие */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Home className="w-5 h-5 text-[hsl(var(--primary))]" />
          Общежитие и интернат
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <p className="text-[hsl(var(--foreground))] leading-relaxed">
            Общежитие и интернат для обучающихся{' '}
            <span className="font-medium">не предусмотрены</span>. МАУ ДО СШОР «Дельфин» является
            учреждением дополнительного образования, занятия проводятся в период свободного от
            учёбы в общеобразовательной организации времени.
          </p>
        </div>
      </section>

      {/* Pool detail section */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Waves className="w-5 h-5 text-[hsl(var(--primary))]" />
          Технические характеристики бассейна
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-[hsl(var(--border))]">
                {poolSpecs.map((s, i) => (
                  <tr key={i}>
                    <td className="px-6 py-3.5 text-[hsl(var(--muted-foreground))] w-[220px]">
                      <div className="flex items-center gap-2">
                        {i === 0 && <Waves className="w-4 h-4 text-[hsl(var(--primary))]" />}
                        {i === 1 && <Info className="w-4 h-4 text-[hsl(var(--primary))]" />}
                        {i === 2 && <Thermometer className="w-4 h-4 text-[hsl(var(--primary))]" />}
                        {i === 3 && <Thermometer className="w-4 h-4 text-[hsl(var(--primary))]" />}
                        {i === 4 && <Wind className="w-4 h-4 text-[hsl(var(--primary))]" />}
                        {s.label}
                      </div>
                    </td>
                    <td className="px-6 py-3.5 text-[hsl(var(--foreground))] font-medium">{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="text-[hsl(var(--muted-foreground))] mt-3 leading-relaxed">
          Бассейн оборудован стартовыми тумбами, электронным табло, разметкой для соревнований.
          Глубокая часть бассейна (до 4 метров) позволяет организовывать тренировки по прыжкам в
          воду и водному поло.
        </p>
      </section>

      {/* Auxiliary Rooms */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Dumbbell className="w-5 h-5 text-[hsl(var(--primary))]" />
          Вспомогательные помещения
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Помещение</th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Описание</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                {auxiliaryRooms.map((r, i) => (
                  <tr key={i}>
                    <td className="px-6 py-3.5 text-[hsl(var(--foreground))] font-medium whitespace-nowrap">{r.name}</td>
                    <td className="px-6 py-3.5 text-[hsl(var(--muted-foreground))]">{r.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Water Sports Objects */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Anchor className="w-5 h-5 text-[hsl(var(--primary))]" />
          Объекты для водных видов спорта (открытая акватория)
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Объект</th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Описание</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                {waterObjects.map((o, i) => (
                  <tr key={i}>
                    <td className="px-6 py-3.5 text-[hsl(var(--foreground))] font-medium whitespace-nowrap">{o.name}</td>
                    <td className="px-6 py-3.5 text-[hsl(var(--muted-foreground))]">{o.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Technical Equipment */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-[hsl(var(--primary))]" />
          Техническое оснащение
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[hsl(var(--foreground))]">
            {techEquipment.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--primary))] shrink-0 mt-2" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Food */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <UtensilsCrossed className="w-5 h-5 text-[hsl(var(--primary))]" />
          Условия питания
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <p className="text-[hsl(var(--foreground))] leading-relaxed">
            На территории учреждения пункт общественного питания{' '}
            <span className="font-medium">отсутствует</span>. Обучающиеся и посетители могут
            воспользоваться ближайшими кафе и ресторанами, расположенными в шаговой доступности.
          </p>
        </div>
      </section>

      {/* Health */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-[hsl(var(--primary))]" />
          Условия охраны здоровья
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[hsl(var(--foreground))]">
            {healthConditions.map((item, i) => (
              <li key={i} className="flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-[hsl(var(--primary))] shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          Part 2: Доступная среда
          ════════════════════════════════════════════ */}
      <SectionPart number={2} title="Доступная среда для лиц с ограниченными возможностями здоровья" />

      {/* Intro */}
      <section className="mb-10">
        <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] p-6">
          <p className="text-[hsl(var(--foreground))] leading-relaxed mb-3">
            МАУ ДО СШОР «Дельфин» стремится обеспечить доступность образовательных услуг для всех
            категорий граждан, включая лиц с ограниченными возможностями здоровья. Учреждение
            работает над улучшением условий доступности для всех категорий лиц с ограниченными
            возможностями здоровья.
          </p>
          <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
            По вопросам доступности рекомендуется предварительно связываться с администрацией по
            телефону{' '}
            <a href="tel:84212361554" className="text-[hsl(var(--primary))] font-medium">
              8 (4212) 36-15-54
            </a>
            .
          </p>
        </div>
      </section>

      {/* а) Доступ в здания */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[hsl(var(--primary))]" />
          Доступ в здания и помещения
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[hsl(var(--foreground))] text-sm">Пандусы</p>
                <p className="text-[hsl(var(--muted-foreground))] text-sm">Пандусы для входа в здание (в рамках реализуемых мероприятий)</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[hsl(var(--foreground))] text-sm">Широкие двери</p>
                <p className="text-[hsl(var(--muted-foreground))] text-sm">Дверные проёмы шириной не менее 90 см</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#F39C12] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[hsl(var(--foreground))] text-sm">Лифт</p>
                <p className="text-[hsl(var(--muted-foreground))] text-sm">В настоящее время лифт в здании отсутствует</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#F39C12] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[hsl(var(--foreground))] text-sm">Специализированный туалет</p>
                <p className="text-[hsl(var(--muted-foreground))] text-sm">Адаптированные санитарные помещения отсутствуют</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[hsl(var(--foreground))] text-sm">Медицинский кабинет</p>
                <p className="text-[hsl(var(--muted-foreground))] text-sm">Наличие медицинского кабинета на объекте</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[hsl(var(--foreground))] text-sm">Спасательный пост</p>
                <p className="text-[hsl(var(--muted-foreground))] text-sm">Постоянное дежурство спасателей</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* б) Специальные технические средства */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Accessibility className="w-5 h-5 text-[hsl(var(--primary))]" />
          Специальные технические средства обучения и воспитания
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[hsl(var(--foreground))]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <span>Кресло-коляска инвалидная (предоставляется по запросу)</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <span>Трости для ходьбы (опорные)</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <span>Слуховые аппараты (индивидуальное обеспечение)</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <span>Индивидуальные средства реабилитации по предписанию ИПРА</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Accessibility Table */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Accessibility className="w-5 h-5 text-[hsl(var(--primary))]" />
          Условия доступности по категориям
        </h2>
        <div className="rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] overflow-x-auto bg-[hsl(var(--card))]">
          <table className="w-full text-sm min-w-[900px]">
            <thead>
              <tr className="bg-[hsl(var(--muted))]">
                <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))] w-[200px]">
                  Категория инвалидности
                </th>
                <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Доступность</th>
                <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Парковка</th>
                <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Вход</th>
                <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Передвижение</th>
                <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Обслуживание</th>
                <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Туалет</th>
                <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">Телефон</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[hsl(var(--border))]">
              {accessibilityRows.map((row, i) => (
                <tr key={i}>
                  <td className="px-4 py-3.5 text-[hsl(var(--foreground))] font-medium">{row.category}</td>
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
                  <td className="px-4 py-3.5 text-[hsl(var(--muted-foreground))]">{row.parking}</td>
                  <td className="px-4 py-3.5 text-[hsl(var(--muted-foreground))]">{row.entrance}</td>
                  <td className="px-4 py-3.5 text-[hsl(var(--muted-foreground))]">{row.movement}</td>
                  <td className="px-4 py-3.5 text-[hsl(var(--muted-foreground))]">{row.service}</td>
                  <td className="px-4 py-3.5 text-[hsl(var(--muted-foreground))]">{row.toilet}</td>
                  <td className="px-4 py-3.5 text-[hsl(var(--foreground))] font-medium whitespace-nowrap">{row.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Special Conditions */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-[hsl(var(--primary))]" />
          Специальные условия обучения
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] p-5">
            <div className="w-10 h-10 rounded-[10px] bg-[hsl(var(--primary))]/10 flex items-center justify-center mb-3">
              <Accessibility className="w-5 h-5 text-[hsl(var(--primary))]" />
            </div>
            <h3 className="font-display font-bold text-[hsl(var(--foreground))] mb-2">Индивидуальный подход</h3>
            <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed">
              Для лиц с ограниченными возможностями здоровья разрабатываются индивидуальные
              программы обучения с учётом их особенностей и рекомендаций врачей.
            </p>
          </div>
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] p-5">
            <div className="w-10 h-10 rounded-[10px] bg-[hsl(var(--primary))]/10 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--primary))]" />
            </div>
            <h3 className="font-display font-bold text-[hsl(var(--foreground))] mb-2">Адаптированные программы</h3>
            <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed">
              Возможность обучения по адаптированным программам с изменёнными нагрузками и
              специальными методиками преподавания.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section>
        <div className="bg-[hsl(var(--muted))] rounded-[12px] p-5 border border-[hsl(var(--primary))]/20">
          <h3 className="font-display font-bold text-[hsl(var(--foreground))] mb-2">
            Обращения по вопросам доступности
          </h3>
          <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed mb-3">
            По всем вопросам, связанным с условиями доступности для лиц с ограниченными
            возможностями здоровья, обращайтесь в администрацию учреждения.
          </p>
          <div className="space-y-1.5 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[hsl(var(--primary))]" />
              <a href="tel:84212362064" className="text-[hsl(var(--foreground))] font-medium">
                8 (4212) 36-20-64
              </a>
              <span className="text-[hsl(var(--muted-foreground))]">(администратор)</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[hsl(var(--primary))]" />
              <a href="tel:84212361554" className="text-[hsl(var(--foreground))] font-medium">
                8 (4212) 36-15-54
              </a>
              <span className="text-[hsl(var(--muted-foreground))]">(администрация)</span>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
