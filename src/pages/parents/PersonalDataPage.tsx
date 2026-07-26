import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { parentsNavItems } from '@/components/pages/SidebarNav';
import {
  ShieldCheck,
  Target,
  Database,
  Lock,
  UserCheck,
  FileX,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react';

const purposes = [
  { goal: 'Идентификация', description: 'Подтверждение личности законного представителя и ребёнка' },
  { goal: 'Заключение договора', description: 'Оформление документов для оказания услуг' },
  { goal: 'Организация занятий', description: 'Формирование групп, учёт посещаемости' },
  { goal: 'Информирование', description: 'Связь с родителями по вопросам расписания, замен, важных объявлений' },
  { goal: 'Медицинская безопасность', description: 'Хранение информации о противопоказаниях и особенностях здоровья' },
  { goal: 'Отчётность', description: 'Ведение внутренней документации и отчётности' },
];

export default function PersonalDataPage() {
  return (
    <PageLayout
      title="Согласие на обработку персональных данных"
      description="Основания и цели обработки персональных данных в СШОР «Дельфин» Хабаровск. Меры защиты информации, права субъектов ПДн, порядок отзыва согласия."
      breadcrumbs={[
        { label: 'Родителям', path: '/parents' },
        { label: 'Обработка персональных данных' },
      ]}
      sidebar={<SidebarNav title="Родителям" items={parentsNavItems} />}
    >
      <div className="space-y-10">
        {/* Основания обработки */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#005F8C] w-10 h-10 rounded-[10px] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-display font-bold text-xl text-[#1E293B]">
              Основания обработки
            </h2>
          </div>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-4">
            <p className="text-[#64748B] leading-relaxed">
              СШОР «Дельфин» осуществляет обработку персональных данных в
              соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О
              персональных данных».
            </p>
            <p className="text-[#1E293B] font-medium">
              Основанием для обработки персональных данных является:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-[#64748B]">
                <CheckCircle className="w-4 h-4 text-[#4CAF50] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1E293B]">
                    Согласие субъекта персональных данных
                  </strong>{' '}
                  — родителя (законного представителя) несовершеннолетнего
                  ребёнка
                </span>
              </li>
              <li className="flex items-start gap-2 text-[#64748B]">
                <CheckCircle className="w-4 h-4 text-[#4CAF50] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1E293B]">
                    Договор об оказании услуг
                  </strong>
                  , стороной которого является субъект персональных данных
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Цели обработки */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#00A8C6] w-10 h-10 rounded-[10px] flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-display font-bold text-xl text-[#1E293B]">
              Цели обработки персональных данных
            </h2>
          </div>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">
                      Цель
                    </th>
                    <th className="text-left py-3 px-6 font-semibold text-[#1E293B]">
                      Описание
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {purposes.map((p, i) => (
                    <tr
                      key={i}
                      className="border-b border-[#F0F4F8] last:border-b-0"
                    >
                      <td className="py-3 px-6 text-[#1E293B] font-medium whitespace-nowrap">
                        {p.goal}
                      </td>
                      <td className="py-3 px-6 text-[#64748B]">
                        {p.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Состав обрабатываемых данных */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#005F8C] w-10 h-10 rounded-[10px] flex items-center justify-center">
              <Database className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-display font-bold text-xl text-[#1E293B]">
              Состав обрабатываемых данных
            </h2>
          </div>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-6">
            <p className="text-[#64748B] leading-relaxed">
              В рамках оказания услуг могут обрабатываться следующие категории
              персональных данных:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-[#1E293B] mb-3">
                  О ребёнке:
                </h3>
                <ul className="space-y-2 text-[#64748B] text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#005F8C] shrink-0">•</span>
                    Фамилия, имя, отчество
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#005F8C] shrink-0">•</span>
                    Дата рождения
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#005F8C] shrink-0">•</span>
                    Сведения о состоянии здоровья (из справки 083/4-89)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#005F8C] shrink-0">•</span>
                    Фотографии (при размещении на информационных ресурсах —
                    только с отдельного согласия)
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-[#1E293B] mb-3">
                  О законном представителе:
                </h3>
                <ul className="space-y-2 text-[#64748B] text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#005F8C] shrink-0">•</span>
                    Фамилия, имя, отчество
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#005F8C] shrink-0">•</span>
                    Паспортные данные
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#005F8C] shrink-0">•</span>
                    Контактный телефон
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#005F8C] shrink-0">•</span>
                    Адрес электронной почты (при наличии)
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Меры защиты */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#00A8C6] w-10 h-10 rounded-[10px] flex items-center justify-center">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-display font-bold text-xl text-[#1E293B]">
              Меры защиты персональных данных
            </h2>
          </div>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <p className="text-[#64748B] leading-relaxed mb-4">
              СШОР «Дельфин» принимает все необходимые организационные и
              технические меры для защиты персональных данных:
            </p>
            <ul className="space-y-3">
              {[
                'Доступ к документам с персональными данными имеют только уполномоченные сотрудники',
                'Документы хранятся в запираемых помещениях/сейфах',
                'Электронные носители защищены паролями',
                'Запрещено передавать персональные данные третьим лицам без согласия субъекта (за исключением случаев, предусмотренных законодательством РФ)',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-[#64748B]">
                  <CheckCircle className="w-4 h-4 text-[#4CAF50] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Права субъекта */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#005F8C] w-10 h-10 rounded-[10px] flex items-center justify-center">
              <UserCheck className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-display font-bold text-xl text-[#1E293B]">
              Права субъекта персональных данных
            </h2>
          </div>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <p className="text-[#64748B] leading-relaxed mb-4">
              Законный представитель (субъект персональных данных) имеет право:
            </p>
            <ol className="space-y-4">
              <li className="flex gap-3">
                <span className="bg-[#005F8C] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  1
                </span>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  <strong className="text-[#1E293B]">
                    Получать информацию
                  </strong>{' '}
                  об обработке персональных данных ребёнка, включая сведения о
                  месте нахождения базы данных, её наименовании, целях
                  обработки, правовом основании, составе обрабатываемых данных.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="bg-[#005F8C] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  2
                </span>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  <strong className="text-[#1E293B]">
                    Требовать уточнения, блокирования или уничтожения
                  </strong>{' '}
                  персональных данных в случае, если они являются неполными,
                  устаревшими, неточными.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="bg-[#005F8C] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  3
                </span>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  <strong className="text-[#1E293B]">
                    Отозвать согласие
                  </strong>{' '}
                  на обработку персональных данных — в порядке, описанном ниже.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="bg-[#005F8C] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  4
                </span>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  <strong className="text-[#1E293B]">
                    Обжаловать действия
                  </strong>{' '}
                  СШОР «Дельфин» в уполномоченный орган по защите прав
                  субъектов персональных данных или в судебном порядке.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* Порядок отзыва согласия */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#F39C12] w-10 h-10 rounded-[10px] flex items-center justify-center">
              <FileX className="w-5 h-5 text-[#1E293B]" />
            </div>
            <h2 className="font-display font-bold text-xl text-[#1E293B]">
              Порядок отзыва согласия
            </h2>
          </div>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-6">
            <p className="text-[#64748B] leading-relaxed">
              Согласие на обработку персональных данных может быть отозвано
              путём подачи{' '}
              <strong className="text-[#1E293B]">письменного заявления</strong>.
            </p>

            <div>
              <h3 className="font-semibold text-[#1E293B] mb-3">
                Порядок отзыва:
              </h3>
              <ol className="space-y-3">
                <li className="flex gap-3">
                  <span className="bg-[#F39C12] text-[#1E293B] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    1
                  </span>
                  <p className="text-[#64748B] text-sm">
                    Написать заявление об отзыве согласия на имя руководителя
                    СШОР «Дельфин».
                  </p>
                </li>
                <li className="flex gap-3">
                  <span className="bg-[#F39C12] text-[#1E293B] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    2
                  </span>
                  <p className="text-[#64748B] text-sm">
                    Подать заявление лично администратору бассейна при
                    предъявлении паспорта.
                  </p>
                </li>
                <li className="flex gap-3">
                  <span className="bg-[#F39C12] text-[#1E293B] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    3
                  </span>
                  <p className="text-[#64748B] text-sm">
                    Получить отметку о принятии заявления с указанием даты.
                  </p>
                </li>
              </ol>
            </div>

            <div className="bg-[#FFF3E0] p-4 rounded-[10px]">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-[#FF9800] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#1E293B] text-sm mb-1">
                    Последствия отзыва:
                  </p>
                  <ul className="space-y-1 text-[#64748B] text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-[#FF9800] shrink-0">•</span>
                      Отзыв согласия влечёт за собой{' '}
                      <strong className="text-[#1E293B]">
                        невозможность дальнейшего оказания услуг
                      </strong>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#FF9800] shrink-0">•</span>
                      Договор об оказании услуг подлежит расторжению
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#FF9800] shrink-0">•</span>
                      Ранее предоставленные данные подлежат уничтожению в срок,
                      не превышающий 30 дней с даты отзыва согласия
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-[#FFF8E1] border-l-4 border-[#F39C12] p-4 rounded">
              <p className="text-[#1E293B] text-sm">
                <strong>Важно:</strong> отзыв согласия на обработку
                персональных данных не влияет на законность обработки данных,
                осуществлявшейся до момента отзыва.
              </p>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
