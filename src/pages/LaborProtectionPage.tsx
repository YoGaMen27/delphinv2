import {
  Shield,
  FileText,
  Phone,
  Mail,
  MapPin,
  Droplets,
  LifeBuoy,
  Stethoscope,
  Users,
  UserCheck,
  ClipboardCheck,
  CheckCircle,
  Info,
} from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SEO from '@/components/SEO';

const regulatoryDocuments = [
  {
    title: 'Трудовой кодекс Российской Федерации',
    description: 'Основной нормативный правовой акт, регулирующий трудовые отношения в Российской Федерации, включая права и обязанности работников и работодателей в области охраны труда.',
    code: 'ТК РФ',
  },
  {
    title: 'Федеральный закон от 28.12.2013 № 426-ФЗ',
    description: '"О специальной оценке условий труда". Устанавливает порядок проведения специальной оценки условий труда (СОУТ) на рабочих местах и меры по охране труда.',
    code: '426-ФЗ',
  },
  {
    title: 'Постановление Правительства РФ от 01.12.2004 № 781',
    description: 'Утверждает перечни вредных и (или) опасных производственных факторов и работ, при выполнении которых проводятся предварительные и периодические медицинские осмотры.',
    code: 'ПП РФ № 781',
  },
];

const safetyMeasures = [
  {
    icon: Droplets,
    title: 'Ежедневный контроль качества воды',
    description: 'Регулярное проведение химического и бактериологического анализа воды в бассейне согласно санитарным нормам. Результаты контроля документируются.',
    color: 'text-[hsl(var(--primary))]',
    bg: 'bg-[hsl(var(--primary))]/10',
  },
  {
    icon: LifeBuoy,
    title: 'Проверка спасательного оборудования',
    description: 'Регулярная проверка и техническое обслуживание спасательного оборудования: спасательных кругов, жилетов, шестов, верёвок и других средств.',
    color: 'text-[hsl(var(--accent))]',
    bg: 'bg-[hsl(var(--accent))]/10',
  },
  {
    icon: Stethoscope,
    title: 'Обучение персонала первой помощи',
    description: 'Все сотрудники проходят обучение правилам оказания первой помощи пострадавшим, включая сердечно-лёгочную реанимацию и действия при утоплении.',
    color: 'text-[hsl(var(--secondary))]',
    bg: 'bg-[hsl(var(--secondary))]/10',
  },
  {
    icon: Users,
    title: 'Инструктажи для обучающихся',
    description: 'Проведение обязательных инструктажей по технике безопасности для всех обучающихся перед началом занятий на водных объектах.',
    color: 'text-[hsl(var(--primary))]',
    bg: 'bg-[hsl(var(--primary))]/10',
  },
  {
    icon: UserCheck,
    title: 'Спасатели на водных объектах',
    description: 'Постоянное обеспечение водных объектов квалифицированными спасателями во время всех тренировок и мероприятий.',
    color: 'text-[hsl(var(--destructive))]',
    bg: 'bg-[hsl(var(--destructive))]/10',
  },
];

export default function LaborProtectionPage() {
  return (
    <>
      <SEO
        title="Охрана труда"
        description="Информация о мерах безопасности на объектах МАУ ДО СШОР «Дельфин»: нормативная база, специальная оценка условий труда, контакты ответственного."
      />
      <PageLayout
        title="Охрана труда"
        description="Информация о мерах безопасности на объектах МАУ ДО СШОР «Дельфин»"
        breadcrumbs={[{ label: 'Охрана труда' }]}
      >
        {/* Нормативная база */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <FileText className="w-6 h-6 text-[hsl(var(--primary))]" />
            Нормативная база
          </h2>
          <div className="space-y-4">
            {regulatoryDocuments.map((doc, index) => (
              <Card
                key={index}
                className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                      <FileText className="w-6 h-6 text-[hsl(var(--primary))]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h3 className="font-semibold text-[hsl(var(--foreground))]">{doc.title}</h3>
                        <Badge variant="outline" className="text-xs border-[hsl(var(--primary))]/30 text-[hsl(var(--primary))]">
                          {doc.code}
                        </Badge>
                      </div>
                      <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                        {doc.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Меры безопасности — Accordion */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <Shield className="w-6 h-6 text-[hsl(var(--secondary))]" />
            Меры безопасности на объектах
          </h2>
          <Accordion type="multiple" className="space-y-3">
            {safetyMeasures.map((measure, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-2xl border border-[hsl(var(--border))] shadow-[0_4px_16px_rgba(26,58,74,0.08)] bg-[hsl(var(--card))] px-6 data-[state=open]:shadow-[0_8px_24px_rgba(26,58,74,0.12)] transition-shadow"
              >
                <AccordionTrigger className="hover:no-underline py-4">
                  <div className="flex items-center gap-4 text-left">
                    <div className={`w-10 h-10 rounded-xl ${measure.bg} flex items-center justify-center shrink-0`}>
                      <measure.icon className={`w-5 h-5 ${measure.color}`} />
                    </div>
                    <span className="text-[hsl(var(--foreground))] font-semibold">{measure.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-4">
                  <div className="pl-14">
                    <p className="text-[hsl(var(--foreground))] leading-relaxed mb-3">
                      {measure.description}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-[hsl(var(--secondary))]">
                      <CheckCircle className="w-4 h-4" />
                      <span>Выполняется на регулярной основе</span>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Специальная оценка условий труда */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <ClipboardCheck className="w-6 h-6 text-[hsl(var(--accent))]" />
            Специальная оценка условий труда (СОУТ)
          </h2>
          <Card className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))]">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[hsl(var(--secondary))] to-[hsl(var(--secondary))]/70 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-[hsl(var(--foreground))] mb-2">
                    Все рабочие места прошли специальную оценку условий труда
                  </h3>
                  <p className="text-[hsl(var(--foreground))] leading-relaxed mb-4">
                    В соответствии с Федеральным законом № 426-ФЗ на всех рабочих местах МАУ ДО СШОР «Дельфин»
                    проведена специальная оценка условий труда. Результаты СОУТ подтверждают соответствие
                    условий труда установленным нормам.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge className="bg-[hsl(var(--secondary))]/10 text-[hsl(var(--secondary))] border border-[hsl(var(--secondary))]/20">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      СОУТ проведена
                    </Badge>
                    <Badge className="bg-[hsl(var(--primary))]/10 text-[hsl(var(--primary))] border border-[hsl(var(--primary))]/20">
                      <Shield className="w-3 h-3 mr-1" />
                      Соответствие нормам
                    </Badge>
                  </div>
                  <div className="flex items-start gap-3 bg-[hsl(var(--muted))] rounded-xl p-4">
                    <Info className="w-5 h-5 text-[hsl(var(--primary))] mt-0.5 shrink-0" />
                    <p className="text-sm text-[hsl(var(--muted-foreground))]">
                      Полные результаты специальной оценки условий труда доступны по запросу
                      в письменной форме у ответственного за охрану труда.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Ответственный за охрану труда */}
        <section>
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-[hsl(var(--primary))]" />
            Ответственный за охрану труда
          </h2>
          <Card className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))]">
            <CardContent className="p-6 md:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[hsl(var(--primary))]" />
                  </div>
                  <div>
                    <p className="text-sm text-[hsl(var(--muted-foreground))] mb-1">Телефон</p>
                    <a
                      href="tel:84212362064"
                      className="text-[hsl(var(--foreground))] font-medium hover:text-[hsl(var(--primary))] transition-colors"
                    >
                      8 (4212) 36-20-64
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--accent))]/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[hsl(var(--accent))]" />
                  </div>
                  <div>
                    <p className="text-sm text-[hsl(var(--muted-foreground))] mb-1">Email</p>
                    <a
                      href="mailto:delfinkhv@mail.ru"
                      className="text-[hsl(var(--foreground))] font-medium hover:text-[hsl(var(--accent))] transition-colors"
                    >
                      delfinkhv@mail.ru
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--muted))] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                  </div>
                  <div>
                    <p className="text-sm text-[hsl(var(--muted-foreground))] mb-1">Адрес</p>
                    <p className="text-[hsl(var(--foreground))] font-medium">
                      г. Хабаровск, ул. Королёва, 4В
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </PageLayout>
    </>
  );
}
