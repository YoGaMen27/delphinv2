import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  FileText,
  ListOrdered,
  MessageSquare,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  MousePointerClick,
} from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SEO from '@/components/SEO';

const receptionSchedule = [
  { day: 'Понедельник', time: '14:00 – 17:00', person: 'Подгорный А.В. — директор' },
  { day: 'Среда', time: '10:00 – 13:00', person: 'Литвинчук А.А. — зам. по УТР' },
  { day: 'Пятница', time: '14:00 – 17:00', person: 'Черевко Н.Б. — зам. по коммерческой работе' },
];

const appealSteps = [
  'Обращение регистрируется в день поступления в секретариате учреждения.',
  'В течение 3 рабочих дней обращение направляется ответственному лицу для рассмотрения.',
  'Ответ на обращение даётся в письменной или электронной форме не позднее 30 дней с даты регистрации.',
  'В случае необходимости получения дополнительной информации срок может быть продлён ещё на 30 дней с уведомлением заявителя.',
  'Ответ направляется по почте или на электронный адрес, указанный в обращении.',
];

export default function FeedbackPage() {
  return (
    <>
      <SEO
        title="Обращения граждан"
        description="Порядок подачи обращений в СШОР «Дельфин» Хабаровск. Подача через ПОС, личный приём, контакты."
      />
      <PageLayout
        title="Обращения граждан"
        description="Порядок подачи и рассмотрения обращений граждан в МАУ ДО СШОР «Дельфин»"
        breadcrumbs={[{ label: 'Обращения граждан' }]}
      >
        {/* Баннер ПОС */}
        <section className="mb-10">
          <div className="rounded-[20px] bg-gradient-to-r from-[hsl(var(--primary))] to-[#00A8C6] p-6 md:p-8 text-white shadow-lg">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl md:text-2xl font-bold mb-2">
                  Подать обращение через ПОС
                </h2>
                <p className="text-white/90 leading-relaxed mb-4">
                  В соответствии с требованиями законодательства РФ все обращения граждан
                  принимаются исключительно через единую платформу{' '}
                  <span className="font-bold">ПОС (Портал обращений граждан)</span> —
                  федеральную систему подачи обращений, интегрированную с ЕСИА.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://pos.gosuslugi.ru/landing/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white text-[hsl(var(--primary))] font-semibold px-6 py-3 rounded-xl hover:bg-white/90 transition-colors"
                  >
                    <MousePointerClick className="w-4 h-4" />
                    Перейти в ПОС
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Информация о ПОС */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <ExternalLink className="w-6 h-6 text-[hsl(var(--primary))]" />
            Как подать обращение через ПОС
          </h2>
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-[hsl(var(--border))] p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Шаги */}
              <div>
                <h3 className="font-display font-bold text-lg text-[hsl(var(--foreground))] mb-4">
                  Пошаговая инструкция
                </h3>
                <ol className="space-y-4">
                  {[
                    'Перейдите на портал ПОС по кнопке выше',
                    'Авторизуйтесь через учётную запись Госуслуг (ЕСИА)',
                    'Выберите категорию обращения и заполните форму',
                    'Укажите МАУ ДО СШОР «Дельфин» как получателя',
                    'Отправьте обращение и получите трек-номер для отслеживания',
                  ].map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center text-white font-bold text-sm shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-[hsl(var(--foreground))] leading-relaxed pt-0.5">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Информация */}
              <div className="space-y-4">
                <div className="rounded-xl bg-[hsl(var(--muted))] p-5">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-[hsl(var(--accent))] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-[hsl(var(--foreground))] mb-1">
                        Почему через ПОС?
                      </h4>
                      <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                        С 2024 года приём обращений через собственные формы на сайтах
                        государственных учреждений прекращён. Все обращения направляются
                        через единую федеральную платформу ПОС для обеспечения прозрачности
                        и контроля сроков рассмотрения.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-[hsl(var(--muted))] p-5">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[hsl(var(--secondary))] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-[hsl(var(--foreground))] mb-1">
                        Преимущества ПОС
                      </h4>
                      <ul className="text-sm text-[hsl(var(--muted-foreground))] space-y-1">
                        <li>• Гарантированная регистрация обращения</li>
                        <li>• Отслеживание статуса в личном кабинете</li>
                        <li>• Контроль сроков рассмотрения</li>
                        <li>• Защита персональных данных</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* График личного приёма */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-[hsl(var(--primary))]" />
            График личного приёма
          </h2>
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-[hsl(var(--border))] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[hsl(var(--muted))]">
                    <th className="text-left px-6 py-4 text-sm font-semibold text-[hsl(var(--foreground))]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-[hsl(var(--primary))]" />
                        День недели
                      </div>
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-[hsl(var(--foreground))]">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[hsl(var(--primary))]" />
                        Время
                      </div>
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-[hsl(var(--foreground))]">
                      <div className="flex items-center gap-1.5">
                        <User className="w-4 h-4 text-[hsl(var(--primary))]" />
                        Принимает
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[hsl(var(--border))]">
                  {receptionSchedule.map((item, index) => (
                    <tr key={index} className="hover:bg-[hsl(var(--muted))]/40 transition-colors">
                      <td className="px-6 py-4 text-sm text-[hsl(var(--foreground))] font-medium">{item.day}</td>
                      <td className="px-6 py-4 text-sm text-[hsl(var(--foreground))]">{item.time}</td>
                      <td className="px-6 py-4 text-sm text-[hsl(var(--foreground))]">{item.person}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Порядок рассмотрения */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <ListOrdered className="w-6 h-6 text-[hsl(var(--accent))]" />
            Порядок рассмотрения обращений
          </h2>
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-[hsl(var(--border))] p-6 md:p-8">
            <ol className="space-y-4">
              {appealSteps.map((step, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--primary))]/70 flex items-center justify-center text-[hsl(var(--primary-foreground))] font-bold text-sm shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-[hsl(var(--foreground))] leading-relaxed pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Контактные данные */}
        <section>
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-[hsl(var(--primary))]" />
            Контактные данные для обращений
          </h2>
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-[hsl(var(--border))] p-6 md:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[hsl(var(--primary))] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] mb-1">Телефон</p>
                  <p className="text-[hsl(var(--foreground))] font-medium">8 (4212) 36-15-54</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[hsl(var(--primary))] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] mb-1">Email</p>
                  <a
                    href="mailto:delfinkhv@mail.ru"
                    className="text-[hsl(var(--foreground))] font-medium hover:text-[hsl(var(--primary))] transition-colors"
                  >
                    delfinkhv@mail.ru
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-[hsl(var(--accent))] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] mb-1">Почтовый адрес</p>
                  <p className="text-[hsl(var(--foreground))]">680000, г. Хабаровск, ул. Королёва, 4В</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-[hsl(var(--muted-foreground))] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] mb-1">Ответственный за работу с обращениями</p>
                  <p className="text-[hsl(var(--foreground))]">Секретарь учреждения</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </PageLayout>
    </>
  );
}
