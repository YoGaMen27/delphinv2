import { DoorOpen, ClipboardCheck, Archive, Key, Shirt, Droplets, Waves, ClipboardList } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { servicesNavItems } from '@/components/pages/SidebarNav';

interface Step {
  icon: React.ElementType;
  title: string;
  content: React.ReactNode;
}

const steps: Step[] = [
  {
    icon: DoorOpen,
    title: 'Вход в холл',
    content: (
      <p className="text-[#64748B] leading-relaxed">
        При входе в здание бассейна обязательно переобуйтесь в <strong className="text-[#1E293B]">сменную обувь</strong> или наденьте{' '}
        <strong className="text-[#1E293B]">Бахилы</strong>. Уличная обувь не допускается в холле и помещениях бассейна.
      </p>
    ),
  },
  {
    icon: ClipboardCheck,
    title: 'Стойка администратора',
    content: (
      <div className="text-[#64748B] leading-relaxed">
        <p className="mb-2">Подойдите к стойке администратора и предъявите:</p>
        <ul className="space-y-1 ml-4">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00A8C6] mt-2 shrink-0" />
            <span>абонемент (при наличии);</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00A8C6] mt-2 shrink-0" />
            <span>документ, удостоверяющий личность (для первого посещения);</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00A8C6] mt-2 shrink-0" />
            <span>произведите оплату сеанса или услуги.</span>
          </li>
        </ul>
        <p className="mt-2">Администратор зарегистрирует ваше посещение и выдаст необходимые пропуски.</p>
      </div>
    ),
  },
  {
    icon: Archive,
    title: 'Гардероб',
    content: (
      <p className="text-[#64748B] leading-relaxed">
        Сдайте верхнюю одежду и личные вещи в гардероб. Вы получите <strong className="text-[#1E293B]">жетон</strong> — сохраняйте его до окончания посещения.
        Жетон необходим для получения вещей обратно.
      </p>
    ),
  },
  {
    icon: Key,
    title: 'Получение ключа',
    content: (
      <div className="text-[#64748B] leading-relaxed">
        <p className="mb-3">Получите ключ от индивидуального шкафчика в раздевалке:</p>
        <div className="bg-white rounded-[8px] border border-[#E2E8F0] overflow-hidden inline-block">
          <table className="text-sm">
            <thead className="bg-[#F1F5F9]">
              <tr>
                <th className="text-left px-4 py-2 font-semibold text-[#1E293B]">Цвет ключа</th>
                <th className="text-left px-4 py-2 font-semibold text-[#1E293B]">Раздевалка</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              <tr>
                <td className="px-4 py-2">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-blue-500" />
                    <span className="text-[#1E293B]">Синий</span>
                  </span>
                </td>
                <td className="px-4 py-2 text-[#64748B]">Мужская</td>
              </tr>
              <tr>
                <td className="px-4 py-2">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="text-[#1E293B]">Красный</span>
                  </span>
                </td>
                <td className="px-4 py-2 text-[#64748B]">Женская</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    icon: Shirt,
    title: 'Раздевалка',
    content: (
      <p className="text-[#64748B] leading-relaxed">
        Переоденьтесь в купальный костюм. Личные вещи и одежду оставьте в шкафчике, запертом на ключ.
        Не оставляйте ценные вещи без присмотра — администрация не несёт ответственность за утрату личных предметов.
      </p>
    ),
  },
  {
    icon: Droplets,
    title: 'Душ',
    content: (
      <div className="text-[#64748B] leading-relaxed">
        <p className="mb-2">
          Перед входом в бассейн <strong className="text-[#1E293B]">обязательно примите душ с мылом</strong>.
          Это санитарное требование, направленное на поддержание чистоты воды в бассейне.
        </p>
        <div className="bg-[#FFF8E1] rounded-[8px] border border-[#F39C12]/30 p-3 text-sm">
          <strong className="text-[#1E293B]">Важно:</strong> душ принимается <strong className="text-[#1E293B]">без купального костюма</strong>.
          Намыльтесь, смойте мыло, а затем наденьте купальный костюм.
        </div>
      </div>
    ),
  },
  {
    icon: Waves,
    title: 'Вход в ванну',
    content: (
      <p className="text-[#64748B] leading-relaxed">
        Вход в ванну (бассейн) осуществляется <strong className="text-[#1E293B]">по распоряжению тренера или администратора</strong>.
        Не входите в воду без разрешения.
      </p>
    ),
  },
  {
    icon: Waves,
    title: 'В воде',
    content: (
      <div className="text-[#64748B] leading-relaxed">
        <p className="mb-2">Находясь в воде, соблюдайте следующие правила:</p>
        <ul className="space-y-1.5">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#005F8C] mt-2 shrink-0" />
            <span>надевайте <strong className="text-[#1E293B]">плавательную шапочку</strong>;</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#005F8C] mt-2 shrink-0" />
            <span>двигайтесь <strong className="text-[#1E293B]">по правой стороне</strong> дорожки;</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#005F8C] mt-2 shrink-0" />
            <span>пропускайте пловцов, движущихся быстрее;</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#005F8C] mt-2 shrink-0" />
            <span>не останавливайтесь в конце дорожки — уступайте место следующим;</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#005F8C] mt-2 shrink-0" />
            <span>соблюдайте правила безопасности и слушайте указания тренера.</span>
          </li>
        </ul>
      </div>
    ),
  },
];

const items = [
  { name: 'Купальник / плавки', purpose: 'Для занятий в воде' },
  { name: 'Сланцы', purpose: 'Защита ног в душе и на палубе' },
  { name: 'Мыло и мочалка', purpose: 'Обязательный душ перед входом в ванну' },
  { name: 'Полотенце', purpose: 'Для вытирания после душа и бассейна' },
  { name: 'Плавательная шапочка', purpose: 'Обязательный атрибут в воде' },
  { name: 'Пакет для сменной обуви', purpose: 'Для хранения обуви в раздевалке' },
];

export default function PassRulesPage() {
  return (
    <PageLayout
      title="Порядок прохода в бассейн"
      description="Подробная инструкция по проходу в бассейн СШОР «Дельфин» Хабаровск. 8 этапов от входа до начала занятия."
      breadcrumbs={[
        { label: 'Услуги', path: '/services' },
        { label: 'Порядок прохода' },
      ]}
      sidebar={<SidebarNav title="Услуги" items={servicesNavItems} />}
    >
      {/* Инструкция */}
      <section className="mb-10">
        <p className="text-[#64748B] leading-relaxed mb-6">
          Для комфорта и безопасности всех посетителей просим строго соблюдать установленный порядок прохода в бассейн.
          Процедура состоит из 8 этапов:
        </p>

        <div className="space-y-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] overflow-hidden"
              >
                <div className="flex items-start gap-4 p-5">
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <div className="w-10 h-10 rounded-full bg-[#005F8C] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-[#005F8C]">Шаг {i + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0 pt-1">
                    <h3 className="font-display font-bold text-[#1E293B] mb-2">{step.title}</h3>
                    {step.content}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Необходимые принадлежности */}
      <section className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <ClipboardList className="w-5 h-5 text-[#00A8C6]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">
            Список необходимых принадлежностей
          </h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#F1F5F9]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Принадлежность</th>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Назначение</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {items.map((item) => (
                <tr key={item.name}>
                  <td className="px-4 py-3 font-medium text-[#1E293B]">{item.name}</td>
                  <td className="px-4 py-3 text-[#64748B]">{item.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PageLayout>
  );
}
