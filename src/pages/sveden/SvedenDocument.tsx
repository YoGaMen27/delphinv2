import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  FileText,
  Award,
  ClipboardList,
  BookOpen,
  HeartPulse,
  PieChart,
  Download,
  BarChart3,
  ShieldAlert,
} from 'lucide-react';

function DownloadBtn() {
  return (
    <button
      onClick={() => alert('Документ будет доступен для скачивания позднее')}
      className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[hsl(var(--primary))] bg-[hsl(var(--primary))]/10 rounded-[8px] hover:bg-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))] transition-all cursor-pointer"
    >
      <Download className="w-3.5 h-3.5" />
      Скачать PDF
    </button>
  );
}

export default function SvedenDocument() {
  return (
    <PageLayout
      title="Документы"
      description="Учредительные и правовые документы СШОР «Дельфин»: Устав, лицензия, локальные нормативные акты."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Документы' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* Founding Documents */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[hsl(var(--primary))]" />
          Учредительные документы
        </h2>
        <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Документ
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Описание
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Устав МАУ ДО СШОР «Дельфин»
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    Основной учредительный документ, определяющий правовые основы деятельности,
                    цели и задачи учреждения, права и обязанности обучающихся
                  </td>
                  <td className="px-6 py-4">
                    <DownloadBtn />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Свидетельство о государственной регистрации (ОГРН)
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    Документ, подтверждающий государственную регистрацию юридического лица
                  </td>
                  <td className="px-6 py-4">
                    <DownloadBtn />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Свидетельство о постановке на налоговый учет (ИНН)
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    Документ о регистрации в налоговом органе
                  </td>
                  <td className="px-6 py-4">
                    <DownloadBtn />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* License */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-[hsl(var(--primary))]" />
          Лицензия и аккредитация
        </h2>
        <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Документ
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Реквизиты
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Лицензия на осуществление образовательной деятельности
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    № ЛО35-01286-27/00237610 от 15.11.2019
                  </td>
                  <td className="px-6 py-4">
                    <DownloadBtn />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Приложение к лицензии</td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Перечень образовательных программ</td>
                  <td className="px-6 py-4">
                    <DownloadBtn />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Local Regulations */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-[hsl(var(--primary))]" />
          Локальные нормативные акты
        </h2>
        <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Документ
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Описание
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                {[
                  {
                    doc: 'Положение о платных образовательных услугах',
                    desc: 'Порядок оказания платных услуг, стоимость, условия договоров',
                  },
                  {
                    doc: 'Правила внутреннего распорядка обучающихся',
                    desc: 'Режим занятий, требования к поведению, порядок посещения',
                  },
                  {
                    doc: 'Правила внутреннего трудового распорядка',
                    desc: 'Правила для сотрудников учреждения',
                  },
                  {
                    doc: 'Правила безопасности при занятиях плаванием',
                    desc: 'Требования безопасности на воде, в бассейне, при работе с оборудованием',
                  },
                  {
                    doc: 'Правила противопожарной безопасности',
                    desc: 'Меры пожарной безопасности на объектах учреждения',
                  },
                  {
                    doc: 'Коллективный договор',
                    desc: 'Соглашение между администрацией и трудовым коллективом',
                  },
                ].map((item, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">{item.doc}</td>
                    <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">{item.desc}</td>
                    <td className="px-6 py-4">
                      <DownloadBtn />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Educational Documents */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[hsl(var(--primary))]" />
          Образовательные документы
        </h2>
        <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Документ
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Описание
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                {[
                  { doc: 'Образовательная программа «Плавание»', desc: 'Программа спортивной подготовки по плаванию' },
                  { doc: 'Образовательная программа «Водное поло»', desc: 'Программа спортивной подготовки по водному поло' },
                  { doc: 'Образовательная программа «Гребля на байдарках и каноэ»', desc: 'Программа спортивной подготовки по ГБК' },
                  { doc: 'Образовательная программа «Парусный спорт»', desc: 'Программа спортивной подготовки по парусному спорту' },
                ].map((item, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">{item.doc}</td>
                    <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">{item.desc}</td>
                    <td className="px-6 py-4">
                      <DownloadBtn />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Medical Documents */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-[hsl(var(--primary))]" />
          Медицинские документы
        </h2>
        <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Документ
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Описание
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Положение о медицинских противопоказаниях
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    Перечень медицинских ограничений для занятий плаванием
                  </td>
                  <td className="px-6 py-4">
                    <DownloadBtn />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Правила допуска к занятиям</td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    Порядок прохождения медицинского осмотра
                  </td>
                  <td className="px-6 py-4">
                    <DownloadBtn />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Санитарно-эпидемиологические заключения
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    Заключения Роспотребнадзора о соответствии помещений
                  </td>
                  <td className="px-6 py-4">
                    <DownloadBtn />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Self-examination Report */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-[hsl(var(--primary))]" />
          Отчёт о результатах самообследования
        </h2>
        <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Документ
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Описание
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Ежегодный отчёт о результатах самообследования образовательной организации за 2024/2025 учебный год
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    Отчёт, содержащий результаты самообследования образовательной организации в целях оценки качества образовательной деятельности
                  </td>
                  <td className="px-6 py-4">
                    <DownloadBtn />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Regulatory Prescriptions */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-[hsl(var(--primary))]" />
          Предписания контролирующих органов
        </h2>
        <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Документ
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Описание
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Предписания органов, осуществляющих государственный контроль (надзор) в сфере образования, и отчёты об их исполнении
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                    Предписания контролирующих органов и отчёты об их исполнении, в том числе предписания Роспотребнадзора и Роспотребнадзора
                  </td>
                  <td className="px-6 py-4">
                    <DownloadBtn />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Financial Documents */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <PieChart className="w-5 h-5 text-[hsl(var(--primary))]" />
          Финансовые документы
        </h2>
        <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Документ
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Описание
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    План финансово-хозяйственной деятельности
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">План на текущий финансовый год</td>
                  <td className="px-6 py-4">
                    <DownloadBtn />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Отчёт об исполнении плана ФХД
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Отчёт за предыдущий финансовый год</td>
                  <td className="px-6 py-4">
                    <DownloadBtn />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Приказ об утверждении стоимости платных услуг
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Приказ от 01.12.2025</td>
                  <td className="px-6 py-4">
                    <DownloadBtn />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Note */}
      <div className="bg-[hsl(var(--accent))]/10 rounded-[12px] p-5 border border-[hsl(var(--accent))]/30">
        <p className="text-[hsl(var(--foreground))] leading-relaxed text-sm">
          <span className="font-medium">Примечание:</span> Все документы размещены в соответствии с
          требованиями Федерального закона № 273-ФЗ «Об образовании в Российской Федерации» и
          доступны для ознакомления в администрации учреждения либо в электронном виде по запросу на
          электронную почту{' '}
          <a
            href="mailto:delfinkhv@mail.ru"
            className="text-[hsl(var(--primary))] hover:underline font-medium"
          >
            delfinkhv@mail.ru
          </a>
          .
        </p>
      </div>
    </PageLayout>
  );
}
