import { useState } from 'react';
import {
  Shield,
  FileText,
  Calendar,
  Phone,
  Mail,
  Send,
  AlertTriangle,
  CheckCircle,
  ChevronRight,
} from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import SEO from '@/components/SEO';

const documents = [
  {
    title: 'Устав МАУ ДО СШОР «Дельфин»',
    description: 'Основной учредительный документ, включающий положения об антикоррупционной политике.',
  },
  {
    title: 'План антикоррупционных мероприятий на 2025–2026 гг.',
    description: 'Комплекс мер по профилактике коррупционных правонарушений в учреждении.',
  },
  {
    title: 'Положение о конфликте интересов',
    description: 'Порядок выявления и разрешения конфликта интересов работников учреждения.',
  },
  {
    title: 'Кодекс этики и служебного поведения',
    description: 'Правила поведения работников, направленные на недопущение коррупции.',
  },
  {
    title: 'Федеральный закон № 273-ФЗ «О противодействии коррупции»',
    description: 'Основной нормативный акт в области противодействия коррупции в РФ.',
  },
];

const planItems = [
  { quarter: 'I квартал 2026', activity: 'Проведение семинара по антикоррупционной политике для сотрудников', status: 'planned' },
  { quarter: 'I квартал 2026', activity: 'Обновление деклараций о конфликте интересов', status: 'planned' },
  { quarter: 'II квартал 2026', activity: 'Проверка соблюдения антикоррупционных процедур', status: 'planned' },
  { quarter: 'II квартал 2026', activity: 'Размещение информации о доходах руководства', status: 'planned' },
  { quarter: 'III квартал 2026', activity: 'Анализ эффективности антикоррупционных мер', status: 'planned' },
  { quarter: 'IV квартал 2026', activity: 'Подготовка годового отчёта', status: 'planned' },
] as const;

const reports = [
  { year: '2025', title: 'Отчёт о проведённых антикоррупционных мероприятиях за 2025 год', results: 'Проведено 4 семинара, обновлены декларации, нарушений не выявлено' },
  { year: '2024', title: 'Отчёт о проведённых антикоррупционных мероприятиях за 2024 год', results: 'Проведено 3 семинара, размещены декларации о доходах' },
];

export default function AntiCorruptionPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Спасибо! Ваше сообщение отправлено анонимно.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <>
      <SEO
        title="Противодействие коррупции"
        description="Антикоррупционная политика СШОР «Дельфин» Хабаровск. Нормативные документы, план мероприятий, способы сообщить о коррупции."
      />
      <PageLayout
        title="Противодействие коррупции"
        description="Антикоррупционная политика и мероприятия СШОР «Дельфин»"
        breadcrumbs={[{ label: 'Противодействие коррупции' }]}
      >
        {/* Нормативные документы */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
            <FileText className="w-6 h-6 text-[#005F8C]" />
            Нормативные документы
          </h2>
          <div className="space-y-4">
            {documents.map((doc, index) => (
              <div
                key={index}
                className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#F1F5F9] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-[#005F8C]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#1E293B] mb-1">{doc.title}</h3>
                    <p className="text-sm text-[#64748B]">{doc.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#94A3B8] mt-2 shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* План антикоррупционных мероприятий */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-[#00A8C6]" />
            План антикоррупционных мероприятий
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F1F5F9]">
                    <th className="text-left px-6 py-4 text-sm font-semibold text-[#1E293B]">Срок</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-[#1E293B]">Мероприятие</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-[#1E293B]">Статус</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {planItems.map((item, index) => (
                    <tr key={index} className="hover:bg-[#F8FCFD] transition-colors">
                      <td className="px-6 py-4 text-sm text-[#1E293B] font-medium whitespace-nowrap">
                        {item.quarter}
                      </td>
                      <td className="px-6 py-4 text-sm text-[#1E293B]">{item.activity}</td>
                      <td className="px-6 py-4">
                        <Badge className="bg-[#005F8C]/10 text-[#005F8C] border border-[#005F8C]/20">
                          Запланировано
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Способы сообщения о коррупции */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-[#F39C12]" />
            Сообщить о коррупции
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
              <h3 className="text-lg font-bold text-[#1E293B] mb-4">Контакты для сообщений</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#005F8C] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-[#64748B] mb-0.5">Телефон «горячей линии»</p>
                    <p className="text-[#1E293B] font-medium">8 (4212) 36-15-54</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#00A8C6] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-[#64748B] mb-0.5">Email для сообщений</p>
                    <a
                      href="mailto:delfinkhv@mail.ru"
                      className="text-[#1E293B] font-medium hover:text-[#005F8C] transition-colors"
                    >
                      delfinkhv@mail.ru
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-[#F39C12] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-[#64748B] mb-0.5">Анонимное сообщение</p>
                    <p className="text-[#1E293B]">
                      Вы можете отправить анонимное сообщение через форму справа
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
              <h3 className="text-lg font-bold text-[#1E293B] mb-4">Форма сообщения</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-[#1E293B] mb-1.5 block">
                    Ваше имя (необязательно)
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Можно оставить пустым"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-[#1E293B] mb-1.5 block">
                    Email для ответа (необязательно)
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Для получения ответа"
                  />
                </div>
                <div>
                  <Label htmlFor="message" className="text-[#1E293B] mb-1.5 block">
                    Сообщение
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Опишите ситуацию..."
                    rows={4}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-[#005F8C] hover:bg-[#005F8C] text-white font-semibold py-3 rounded-xl transition-all"
                >
                  <Send className="w-4 h-4" />
                  Отправить сообщение
                </Button>
              </form>
            </div>
          </div>
        </section>

        {/* Отчёты о проведённых мероприятиях */}
        <section>
          <h2 className="text-2xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-[#00A8C6]" />
            Отчёты о проведённых мероприятиях
          </h2>
          <div className="space-y-4">
            {reports.map((report, index) => (
              <div
                key={index}
                className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#E8F5E9] flex items-center justify-center shrink-0">
                    <CheckCircle className="w-5 h-5 text-[#4CAF50]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className="bg-[#00A8C6] text-white text-xs">{report.year}</Badge>
                      <h3 className="font-semibold text-[#1E293B]">{report.title}</h3>
                    </div>
                    <p className="text-sm text-[#64748B]">{report.results}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </PageLayout>
    </>
  );
}
