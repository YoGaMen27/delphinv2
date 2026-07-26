import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { parentsNavItems } from '@/components/pages/SidebarNav';
import {
  ClipboardList,
  FileSearch,
  UserCheck,
  PenLine,
  CreditCard,
  Ticket,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react';

const steps = [
  {
    step: 1,
    title: 'Подготовка документов',
    description:
      'Соберите полный пакет необходимых документов: справка 083/4-89, анализы на энтеробиоз и яйцеглист, согласие на обработку персональных данных, паспорт родителя/законного представителя.',
    icon: FileSearch,
  },
  {
    step: 2,
    title: 'Обращение к администратору',
    description:
      'Приходите в СШОР «Дельфин» с полным пакетом документов и паспортом. Администратор проверит наличие и корректность всех документов, подберёт подходящую группу по возрасту и уровню подготовки, предоставит текст договора для ознакомления.',
    icon: UserCheck,
  },
  {
    step: 3,
    title: 'Ознакомление с условиями',
    description:
      'Внимательно ознакомьтесь с условиями договора. При возникновении вопросов администратор даст пояснения.',
    icon: ClipboardList,
  },
  {
    step: 4,
    title: 'Подписание',
    description:
      'Договор подписывается обеими сторонами: со стороны Заказчика — родитель (законный представитель) при предъявлении паспорта; со стороны Исполнителя — уполномоченный представитель СШОР «Дельфин».',
    icon: PenLine,
  },
  {
    step: 5,
    title: 'Оплата',
    description:
      'После подписания договора производится оплата выбранного абонемента. Оплата возможна наличными, банковской картой или безналичным переводом.',
    icon: CreditCard,
  },
  {
    step: 6,
    title: 'Получение абонемента',
    description:
      'После оплаты вы получаете абонемент на занятия. Срок действия абонемента — 1 месяц с даты активации.',
    icon: Ticket,
  },
];

const mainConditions = [
  { section: 'Предмет договора', content: 'Оказание платных услуг по обучению плаванию' },
  { section: 'Срок действия', content: 'Определяется выбранным абонементом (1 месяц)' },
  { section: 'Расписание', content: 'Указывается в приложении к договору' },
  { section: 'Оплата', content: 'Производится авансом до начала занятий' },
  { section: 'Пропуски', content: 'Условия переноса и заморозки указываются в договоре' },
  { section: 'Ответственность сторон', content: 'Права и обязанности Исполнителя и Заказчика' },
  { section: 'Расторжение', content: 'Порядок досрочного расторжения договора' },
  { section: 'Форс-мажор', content: 'Условия при возникновении непреодолимых обстоятельств' },
];

export default function ContractPage() {
  return (
    <PageLayout
      title="Договор об оказании услуг"
      description="Условия договора об оказании услуг в СШОР «Дельфин» Хабаровск. Как заключить, что нужно для подписания, права и обязанности сторон."
      breadcrumbs={[
        { label: 'Родителям', path: '/parents' },
        { label: 'Договор об оказании услуг' },
      ]}
      sidebar={<SidebarNav title="Родителям" items={parentsNavItems} />}
    >
      <div className="space-y-10">
        {/* Общие сведения */}
        <section>
          <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4">
            Общие сведения
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-4">
            <p className="text-[#64748B] leading-relaxed">
              Договор об оказании услуг — это официальный документ, который
              заключается между СШОР «Дельфин» (Исполнитель) и родителем
              (законным представителем) ребёнка (Заказчик). Договор
              регламентирует права и обязанности сторон, условия
              предоставления услуг, порядок оплаты и иные важные аспекты.
            </p>
            <div className="flex items-start gap-2 bg-[#FFF3E0] p-4 rounded-[10px]">
              <AlertTriangle className="w-5 h-5 text-[#FF9800] shrink-0 mt-0.5" />
              <p className="text-[#64748B] text-sm">
                Без заключения договора оказание услуг и выдача абонемента
                невозможны.
              </p>
            </div>
          </div>
        </section>

        {/* Порядок заключения */}
        <section>
          <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4">
            Порядок заключения договора
          </h2>
          <div className="space-y-4">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 flex gap-4"
                >
                  <div className="bg-[#005F8C] w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-[#005F8C] uppercase tracking-wider">
                        Шаг {s.step}
                      </span>
                    </div>
                    <h3 className="font-semibold text-[#1E293B] mb-1">
                      {s.title}
                    </h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Основные условия */}
        <section>
          <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4">
            Основные условия договора
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">
                      Раздел
                    </th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">
                      Содержание
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {mainConditions.map((cond, i) => (
                    <tr
                      key={i}
                      className="border-b border-[#F0F4F8] last:border-b-0"
                    >
                      <td className="py-3 px-6 text-[#1E293B] font-medium">
                        {cond.section}
                      </td>
                      <td className="py-3 px-6 text-[#64748B]">
                        {cond.content}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Права и обязанности Заказчика */}
        <section>
          <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4">
            Права и обязанности Заказчика
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-[#4CAF50]" />
                <h3 className="font-semibold text-[#1E293B]">Права</h3>
              </div>
              <ul className="space-y-3 text-[#64748B] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] shrink-0">•</span>
                  Получать информацию о расписании, составе тренерского штаба,
                  условиях занятий
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] shrink-0">•</span>
                  Присутствовать на первом пробном занятии (при наличии
                  свободных мест)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] shrink-0">•</span>
                  Получать информацию о прогрессе ребёнка у тренера
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] shrink-0">•</span>
                  Расторгнуть договор в установленном порядке
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
              <div className="flex items-center gap-2 mb-4">
                <ClipboardList className="w-5 h-5 text-[#005F8C]" />
                <h3 className="font-semibold text-[#1E293B]">Обязанности</h3>
              </div>
              <ul className="space-y-3 text-[#64748B] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Своевременно оплачивать услуги
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Приводить ребёнка на занятия вовремя и в надлежащем состоянии
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Обеспечить наличие всех необходимых документов
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Соблюдать Правила поведения и Порядок прохода
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Информировать администрацию о болезни ребёнка или изменении
                  контактных данных
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Права и обязанности Исполнителя */}
        <section>
          <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4">
            Права и обязанности Исполнителя
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-[#4CAF50]" />
                <h3 className="font-semibold text-[#1E293B]">Права</h3>
              </div>
              <ul className="space-y-3 text-[#64748B] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] shrink-0">•</span>
                  Самостоятельно определять методику обучения
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] shrink-0">•</span>
                  Изменять расписание занятий с предварительным уведомлением
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] shrink-0">•</span>
                  Отстранять ребёнка от занятий при нарушении Правил или
                  состоянии здоровья
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] shrink-0">•</span>
                  Расторгнуть договор при систематических нарушениях условий
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
              <div className="flex items-center gap-2 mb-4">
                <ClipboardList className="w-5 h-5 text-[#005F8C]" />
                <h3 className="font-semibold text-[#1E293B]">Обязанности</h3>
              </div>
              <ul className="space-y-3 text-[#64748B] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Предоставлять услуги надлежащего качества в соответствии с
                  программой
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Обеспечить безопасность детей во время занятий
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Предоставить доступ к воде, соответствующую санитарным нормам
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Своевременно информировать об изменениях в расписании
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
