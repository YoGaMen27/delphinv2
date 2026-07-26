import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  PieChart,
  Landmark,
  FileText,
  TrendingUp,
  Wallet,
  Download,
  Phone,
  Mail,
} from 'lucide-react';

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

const archiveData = [
  { year: '2025', doc: 'План ФХД на 2025 год' },
  { year: '2025', doc: 'Отчёт об исполнении плана ФХД за 2024' },
  { year: '2024', doc: 'План ФХД на 2024 год' },
  { year: '2024', doc: 'Отчёт об исполнении плана ФХД за 2023' },
  { year: '2023', doc: 'План ФХД на 2023 год' },
  { year: '2023', doc: 'Отчёт об исполнении плана ФХД за 2022' },
];

export default function SvedenBudget() {
  return (
    <PageLayout
      title="Финансово-хозяйственная деятельность"
      description="Информация о бюджетных ассигнованиях и финансовой деятельности МАУ ДО СШОР «Дельфин»."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Финансово-хозяйственная деятельность' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* About */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Landmark className="w-5 h-5 text-[#005F8C]" />
          Общие сведения
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#1E293B] leading-relaxed mb-3">
            МАУ ДО СШОР «Дельфин» является муниципальным автономным учреждением, финансируемым из
            бюджета городского округа «Город Хабаровск». Основные средства на содержание
            учреждения, реализацию образовательных программ и выплату заработной платы
            педагогическому составу выделяются в виде субсидий из местного бюджета.
          </p>
          <p className="text-[#64748B] leading-relaxed">
            Дополнительно учреждение осуществляет приносящую доход деятельность в виде оказания
            платных образовательных услуг, которая направляется на развитие материально-технической
            базы и стимулирование педагогических работников.
          </p>
        </div>
      </section>

      {/* Budget Allocations */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Wallet className="w-5 h-5 text-[#005F8C]" />
          Бюджетные ассигнования
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-[#F1F5F9] rounded-[12px] p-5">
              <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#005F8C] to-[#00A8C6] flex items-center justify-center mb-3">
                <PieChart className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-display font-bold text-[#1E293B] text-sm mb-1">
                Субсидия на выполнение муниципального задания
              </h3>
              <p className="text-[#64748B] text-xs leading-relaxed">
                Финансирование образовательных программ по плаванию, ГБК и парусному спорту
              </p>
            </div>
            <div className="bg-[#F1F5F9] rounded-[12px] p-5">
              <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#F39C12] to-[#FFE066] flex items-center justify-center mb-3">
                <TrendingUp className="w-5 h-5 text-[#1E293B]" />
              </div>
              <h3 className="font-display font-bold text-[#1E293B] text-sm mb-1">
                Содержание имущества
              </h3>
              <p className="text-[#64748B] text-xs leading-relaxed">
                Расходы на содержание здания бассейна, коммунальные услуги, текущий ремонт
              </p>
            </div>
            <div className="bg-[#F1F5F9] rounded-[12px] p-5">
              <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#00A8C6] to-[#005F8C] flex items-center justify-center mb-3">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-display font-bold text-[#1E293B] text-sm mb-1">
                Иные целевые средства
              </h3>
              <p className="text-[#64748B] text-xs leading-relaxed">
                Средства, выделяемые на проведение спортивных мероприятий и соревнований
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Reports */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#005F8C]" />
          Финансовые отчёты
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#64748B] mb-4">
            Финансовая отчётность учреждения формируется и размещается в соответствии с
            требованиями законодательства Российской Федерации.
          </p>
          <div className="space-y-3">
            {[
              'План финансово-хозяйственной деятельности на текущий финансовый год',
              'Отчёт об исполнении плана финансово-хозяйственной деятельности за предыдущий финансовый год',
              'Бухгалтерский баланс',
              'Отчёт о результатах деятельности',
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-[#F1F5F9] rounded-[8px] p-4"
              >
                <span className="text-[#1E293B] text-sm font-medium">{item}</span>
                <DownloadBtn />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Archive Table */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#005F8C]" />
          Архив планов и отчётов ФХД
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F1F5F9]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B]">
                    Год
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B]">
                    Документ
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B]">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {archiveData.map((item, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4 text-[#1E293B] font-medium">{item.year}</td>
                    <td className="px-6 py-4 text-[#1E293B] font-medium">{item.doc}</td>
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

      {/* Plan and Report */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-[#005F8C]" />
          План и отчёт о деятельности
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-5">
            <h3 className="font-display font-bold text-[#1E293B] mb-2">План ФХД</h3>
            <p className="text-[#64748B] text-sm leading-relaxed mb-3">
              План финансово-хозяйственной деятельности утверждается ежегодно и включает показатели
              по доходам и расходам учреждения.
            </p>
            <DownloadBtn />
          </div>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-5">
            <h3 className="font-display font-bold text-[#1E293B] mb-2">Отчёт об исполнении</h3>
            <p className="text-[#64748B] text-sm leading-relaxed mb-3">
              Отчёт о фактическом исполнении плана финансово-хозяйственной деятельности за
              отчётный период.
            </p>
            <DownloadBtn />
          </div>
        </div>
      </section>

      {/* Volume and Structure */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <PieChart className="w-5 h-5 text-[#005F8C]" />
          Объём и структура образовательной деятельности
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 bg-[#F1F5F9] rounded-[8px] p-4">
              <div className="w-10 h-10 rounded-[10px] bg-[#005F8C] flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-[#64748B] text-xs">Бюджетное финансирование</p>
                <p className="text-[#1E293B] font-bold">1203 обучающихся</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-[#FFF8E1] rounded-[8px] p-4">
              <div className="w-10 h-10 rounded-[10px] bg-[#F39C12] flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5 text-[#1E293B]" />
              </div>
              <div>
                <p className="text-[#64748B] text-xs">Платные образовательные услуги</p>
                <p className="text-[#1E293B] font-bold">153 обучающихся</p>
              </div>
            </div>
          </div>
          <p className="text-[#64748B] text-sm mt-4">
            Общий контингент обучающихся — <span className="font-medium text-[#1E293B]">1356 человек</span>.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section>
        <div className="bg-[#F1F5F9] rounded-[12px] p-5 border border-[#005F8C]/20">
          <h3 className="font-display font-bold text-[#1E293B] mb-2">
            Получить детальную информацию
          </h3>
          <p className="text-[#64748B] text-sm leading-relaxed mb-3">
            Детальная финансовая информация доступна по запросу в администрации учреждения.
          </p>
          <div className="space-y-1.5 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#005F8C]" />
              <a href="tel:84212361554" className="text-[#1E293B] font-medium">
                8 (4212) 36-15-54
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#005F8C]" />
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
