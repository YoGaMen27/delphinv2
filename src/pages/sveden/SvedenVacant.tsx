import { Helmet } from 'react-helmet-async';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  DoorOpen,
  ExternalLink,
  ClipboardList,
  FileText,
  Phone,
  Mail,
  MapPin,
  Info,
  CheckCircle2,
  Users,
  AlertCircle,
} from 'lucide-react';

interface VacantProgram {
  name: string;
  free: number;
  total: number;
}

const vacantPrograms: VacantProgram[] = [
  { name: 'Плавание спортивное (бюджет)', free: 5, total: 40 },
  { name: 'Плавание спортивное (платное)', free: 8, total: 30 },
  { name: 'Обучение плаванию (7–9 лет)', free: 10, total: 120 },
  { name: 'Обучение плаванию (10–14 лет)', free: 7, total: 100 },
  { name: 'Водное поло', free: 3, total: 20 },
  { name: 'Гребля на байдарках и каноэ', free: 2, total: 15 },
];

const totalFree = vacantPrograms.reduce((sum, p) => sum + p.free, 0);
const totalPlaces = vacantPrograms.reduce((sum, p) => sum + p.total, 0);

function getFillPercentage(free: number, total: number): number {
  if (total === 0) return 0;
  return Math.round(((total - free) / total) * 100);
}

function getIndicatorColor(free: number, total: number): string {
  const percentage = total > 0 ? (free / total) * 100 : 0;
  if (percentage > 30) return 'bg-[hsl(var(--secondary))]'; // green > 30%
  if (percentage >= 10) return 'bg-[hsl(var(--accent))]'; // yellow 10-30%
  return 'bg-[hsl(var(--destructive))]'; // red < 10%
}

function getIndicatorTextColor(free: number, total: number): string {
  const percentage = total > 0 ? (free / total) * 100 : 0;
  if (percentage > 30) return 'text-[hsl(var(--secondary))]';
  if (percentage >= 10) return 'text-[hsl(var(--accent))]';
  return 'text-[hsl(var(--destructive))]';
}

const admissionConditions = [
  'Возрастные ограничения: в соответствии с требованиями выбранной образовательной программы',
  'Медицинский допуск: наличие справки о допуске к занятиям плаванием по форме, установленной приказом Минздрава России',
  'Подача заявления: через АИС «Мой спорт» с приложением необходимых документов',
  'Зачисление: на основании приказа директора по результатам рассмотрения заявлений',
];

const requiredDocs = [
  'Заявление о приёме (подаётся через АИС «Мой спорт»)',
  'Паспорт законного представителя (для несовершеннолетних)',
  'Свидетельство о рождении ребёнка (для несовершеннолетних)',
  'Медицинская справка о допуске к занятиям плаванием',
  'Фотография (при необходимости)',
];

export default function SvedenVacant() {
  return (
    <PageLayout
      title="Вакантные места для приёма (перевода) обучающихся"
      description="Информация о вакантных местах для зачисления и перевода обучающихся в СШОР «Дельфин»."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Вакантные места для приёма' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      <Helmet>
        <title>Вакантные места — СШОР Дельфин</title>
      </Helmet>

      {/* Summary */}
      <section className="mb-10">
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-[12px] bg-gradient-to-br from-[hsl(var(--primary))] to-[#00A8C6] flex items-center justify-center">
              <Users className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">Общее количество вакантных мест</p>
              <p className="font-display font-bold text-3xl text-[hsl(var(--foreground))]">
                {totalFree} <span className="text-lg font-normal text-[hsl(var(--muted-foreground))]">из {totalPlaces}</span>
              </p>
            </div>
          </div>
          <div className="w-full h-3 bg-[hsl(var(--muted))] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[hsl(var(--primary))] to-[#00A8C6] rounded-full transition-all duration-500"
              style={{ width: `${getFillPercentage(totalFree, totalPlaces)}%` }}
            />
          </div>
          <div className="flex items-center gap-4 mt-3 text-sm">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[hsl(var(--secondary))]" />
              {'>'}30% свободно
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[hsl(var(--accent))]" />
              10–30% свободно
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[hsl(var(--destructive))]" />
              {'<'}10% свободно
            </span>
          </div>
        </div>
      </section>

      {/* Vacant Places by Program */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <DoorOpen className="w-5 h-5 text-[hsl(var(--primary))]" />
          Вакантные места по программам
        </h2>
        <div className="space-y-3">
          {vacantPrograms.map((program, i) => {
            const fillPercent = getFillPercentage(program.free, program.total);
            const indicatorColor = getIndicatorColor(program.free, program.total);
            const textColor = getIndicatorTextColor(program.free, program.total);

            return (
              <div
                key={i}
                className="rounded-[16px] border border-[hsl(var(--border))] p-5 bg-[hsl(var(--card))]"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display font-bold text-[hsl(var(--foreground))]">
                    {program.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${indicatorColor}`} />
                    <span className={`text-sm font-medium ${textColor}`}>
                      {program.free} свободно / {program.total} всего
                    </span>
                  </div>
                </div>
                <div className="w-full h-2.5 bg-[hsl(var(--muted))] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${indicatorColor}`}
                    style={{ width: `${fillPercent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-2 text-xs text-[hsl(var(--muted-foreground))]">
                  <span>Заполнено: {fillPercent}%</span>
                  <span>Свободно: {Math.round((program.free / program.total) * 100)}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Admission Procedure */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-[hsl(var(--primary))]" />
          Порядок зачисления
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <p className="text-[hsl(var(--foreground))] leading-relaxed mb-4">
            Зачисление в МАУ ДО СШОР «Дельфин» осуществляется через автоматизированную
            информационную систему <span className="font-medium">«Мой спорт»</span>.
          </p>
          <a
            href="https://enrollment.moisport.ru/schools/1866/announcements"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[hsl(var(--primary))] to-[#00A8C6] text-white font-semibold px-6 py-3 rounded-[12px] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
          >
            <ExternalLink className="w-5 h-5" />
            Подать заявление через АИС «Мой спорт"
          </a>
        </div>
      </section>

      {/* Admission Conditions */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-[hsl(var(--primary))]" />
          Условия приёма
        </h2>
        <div className="space-y-3">
          {admissionConditions.map((c, i) => (
            <div
              key={i}
              className="flex items-start gap-3 rounded-[12px] border border-[hsl(var(--border))] p-4 bg-[hsl(var(--card))]"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[hsl(var(--primary))] to-[#00A8C6] flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-white font-bold text-xs">{i + 1}</span>
              </div>
              <p className="text-[hsl(var(--foreground))] text-sm leading-relaxed pt-1">{c}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Required Documents */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[hsl(var(--primary))]" />
          Необходимые документы для зачисления
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <ul className="space-y-2.5">
            {requiredDocs.map((doc, i) => (
              <li key={i} className="flex items-start gap-2 text-[hsl(var(--foreground))]">
                <FileText className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
                {doc}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2025/2026 Info */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Info className="w-5 h-5 text-[hsl(var(--primary))]" />
          Информация о приёме в 2025/2026 учебный год
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
            <p className="text-[hsl(var(--foreground))] leading-relaxed">
              Приём заявлений на вакантные места осуществляется в текущем режиме через АИС «Мой
              спорт». Рекомендуется следить за обновлениями на странице учреждения в системе.
            </p>
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section>
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5 text-[hsl(var(--primary))]" />
          Контакты для справок
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <p className="text-[hsl(var(--muted-foreground))] mb-4">
            По вопросам зачисления и наличия вакантных мест обращаться:
          </p>
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[hsl(var(--primary))]" />
              <span className="text-[hsl(var(--muted-foreground))]">Телефон:</span>
              <a href="tel:84212361554" className="text-[hsl(var(--foreground))] font-medium">
                8 (4212) 36-15-54
              </a>
              <span className="text-[hsl(var(--muted-foreground))]">(администрация)</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[hsl(var(--primary))]" />
              <span className="text-[hsl(var(--muted-foreground))]">Телефон:</span>
              <a href="tel:84212362064" className="text-[hsl(var(--foreground))] font-medium">
                8 (4212) 36-20-64
              </a>
              <span className="text-[hsl(var(--muted-foreground))]">(администратор)</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[hsl(var(--primary))]" />
              <span className="text-[hsl(var(--muted-foreground))]">Email:</span>
              <a href="mailto:delfinkhv@mail.ru" className="text-[hsl(var(--foreground))] font-medium">
                delfinkhv@mail.ru
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[hsl(var(--primary))]" />
              <span className="text-[hsl(var(--muted-foreground))]">Адрес:</span>
              <span className="text-[hsl(var(--foreground))] font-medium">г. Хабаровск, ул. Королёва, 4В</span>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
