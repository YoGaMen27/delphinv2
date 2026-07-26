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
} from 'lucide-react';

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

export default function SvedenObjects() {
  return (
    <PageLayout
      title="Материально-техническое обеспечение"
      description="Спортивные объекты и инфраструктура СШОР «Дельфин»: бассейн 5 дорожек по 25 метров, спортивный зал, раздевалки, душевые, медицинский кабинет."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Материально-техническое обеспечение' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      <Helmet>
        <title>Материально-техническое обеспечение — СШОР Дельфин</title>
      </Helmet>

      {/* Pool */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Waves className="w-5 h-5 text-[hsl(var(--primary))]" />
          Плавательный бассейн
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
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Помещение
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Описание
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                {auxiliaryRooms.map((r, i) => (
                  <tr key={i}>
                    <td className="px-6 py-3.5 text-[hsl(var(--foreground))] font-medium whitespace-nowrap">
                      {r.name}
                    </td>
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
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Объект
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Описание
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                {waterObjects.map((o, i) => (
                  <tr key={i}>
                    <td className="px-6 py-3.5 text-[hsl(var(--foreground))] font-medium whitespace-nowrap">
                      {o.name}
                    </td>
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
    </PageLayout>
  );
}
