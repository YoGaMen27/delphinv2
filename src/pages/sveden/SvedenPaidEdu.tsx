import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  CreditCard,
  FileText,
  Award,
  Users,

  ClipboardList,
  Phone,
  Mail,
  RefreshCcw,
  CheckCircle2,
  Download,
} from 'lucide-react';

const paidServices = [
  { num: 1, name: 'Обучение плаванию (абонемент)', price: '4 800 рублей', sessions: '12 занятий' },
  { num: 2, name: 'Обучение плаванию (абонемент)', price: '3 200 рублей', sessions: '8 занятий' },
];

const contractSteps = [
  { num: 1, text: 'Подача заявления на оказание платных образовательных услуг' },
  { num: 2, text: 'Предоставление необходимых документов (паспорт/свидетельство о рождении, медицинская справка)' },
  { num: 3, text: 'Заключение договора на оказание платных образовательных услуг' },
  { num: 4, text: 'Оплата услуг в соответствии с утверждённым прейскурантом' },
  { num: 5, text: 'Зачисление в группу и начало занятий' },
];

const conditions = [
  'Обучение плаванию проводится в группах различного уровня подготовки (начальный, средний, продвинутый)',
  'Занятия проводятся квалифицированными тренерами-преподавателями',
  'Продолжительность одного занятия — 45–60 минут',
  'Группы формируются по возрастному принципу (дети, взрослые) и уровню подготовки',
  'Для начала занятий необходимо предоставить медицинскую справку о допуске к занятиям плаванием',
];

const legalBasis = [
  { doc: 'Лицензия на осуществление образовательной деятельности', detail: '№ ЛО35-01286-27/00237610 от 15.11.2019' },
  { doc: 'Устав МАУ ДО СШОР «Дельфин»', detail: 'Учредительный документ' },
  { doc: 'Положение о платных образовательных услугах', detail: 'Локальный нормативный акт' },
  { doc: 'Приказ об утверждении стоимости платных образовательных услуг', detail: 'От 01.12.2025' },
];

function DownloadBtn({ label = 'Скачать PDF' }: { label?: string }) {
  return (
    <button
      onClick={() => alert('Документ будет доступен для скачивания позднее')}
      className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#005F8C] bg-[#E3F2FD] rounded-[8px] hover:bg-[#005F8C] hover:text-white transition-all cursor-pointer"
    >
      <Download className="w-3.5 h-3.5" />
      {label}
    </button>
  );
}

export default function SvedenPaidEdu() {
  return (
    <PageLayout
      title="Платные образовательные услуги"
      description="Стоимость и условия оказания платных образовательных услуг СШОР «Дельфин»: обучение плаванию взрослых и детей. Прейскурант цен на платные группы."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Платные образовательные услуги' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* Main Provisions */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#005F8C]" />
          Основные положения
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#1E293B] leading-relaxed mb-3">
            МАУ ДО СШОР «Дельфин» вправе оказывать платные образовательные услуги в порядке и на
            условиях, определённых{' '}
            <span className="font-medium">
              Федеральным законом № 273-ФЗ «Об образовании в Российской Федерации»
            </span>
            , при наличии лицензии на осуществление образовательной деятельности.
          </p>
          <div className="bg-[#E0F7FA] rounded-[8px] p-4 flex items-center gap-3">
            <Award className="w-5 h-5 text-[#005F8C] shrink-0" />
            <p className="text-[#1E293B] text-sm">
              Стоимость платных образовательных услуг утверждена{' '}
              <span className="font-medium">Приказом от 01.12.2025</span>.
            </p>
            <DownloadBtn label="Скачать приказ" />
          </div>
        </div>
      </section>

      {/* Price List */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-[#005F8C]" />
          Перечень платных образовательных услуг
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F1F5F9]">
                  <th className="px-4 py-3 text-left font-display font-bold text-[#1E293B]">№</th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#1E293B]">
                    Наименование услуги
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#1E293B]">
                    Стоимость
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#1E293B]">
                    Количество занятий
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {paidServices.map((s) => (
                  <tr key={s.num}>
                    <td className="px-4 py-4 text-[#64748B]">{s.num}</td>
                    <td className="px-4 py-4 text-[#1E293B] font-medium">{s.name}</td>
                    <td className="px-4 py-4 text-[#005F8C] font-bold whitespace-nowrap">
                      {s.price}
                    </td>
                    <td className="px-4 py-4 text-[#1E293B] whitespace-nowrap">{s.sessions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Conditions */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-[#005F8C]" />
          Условия оказания платных услуг
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <ul className="space-y-3">
            {conditions.map((c, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#005F8C] shrink-0 mt-0.5" />
                <span className="text-[#1E293B] text-sm leading-relaxed">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contract Steps */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-[#005F8C]" />
          Порядок заключения договора
        </h2>
        <div className="space-y-3">
          {contractSteps.map((step) => (
            <div
              key={step.num}
              className="flex items-start gap-4 bg-white rounded-[12px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-4"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#005F8C] to-[#00A8C6] flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-sm">{step.num}</span>
              </div>
              <p className="text-[#1E293B] text-sm leading-relaxed pt-1.5">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Legal Basis */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-[#005F8C]" />
          Основание для оказания платных услуг
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F1F5F9]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B]">
                    Документ
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B]">
                    Реквизиты
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B]">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {legalBasis.map((l, i) => (
                  <tr key={i}>
                    <td className="px-6 py-3.5 text-[#1E293B] font-medium">{l.doc}</td>
                    <td className="px-6 py-3.5 text-[#64748B]">{l.detail}</td>
                    <td className="px-6 py-3.5">
                      <DownloadBtn />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Refund */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <RefreshCcw className="w-5 h-5 text-[#005F8C]" />
          Возврат денежных средств
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#1E293B] leading-relaxed">
            Возврат денежных средств за неоказанные платные образовательные услуги осуществляется в
            порядке, установленном законодательством Российской Федерации и договором на оказание
            платных образовательных услуг.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section>
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5 text-[#005F8C]" />
          Контактная информация
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#64748B] mb-3">
            По вопросам оказания платных образовательных услуг обращаться:
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#005F8C]" />
              <span className="text-[#64748B]">Телефон:</span>
              <a href="tel:84212361554" className="text-[#1E293B] font-medium">
                8 (4212) 36-15-54
              </a>
              <span className="text-[#64748B]">(администрация)</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#005F8C]" />
              <span className="text-[#64748B]">Телефон:</span>
              <a href="tel:84212362064" className="text-[#1E293B] font-medium">
                8 (4212) 36-20-64
              </a>
              <span className="text-[#64748B]">(администратор)</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#005F8C]" />
              <span className="text-[#64748B]">Email:</span>
              <a href="mailto:delfinkhv@mail.ru" className="text-[#1E293B] font-medium">
                delfinkhv@mail.ru
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
