import { Helmet } from 'react-helmet-async';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  Shield,
  BookOpen,
  GraduationCap,
  Phone,
  ExternalLink,
  FileText,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';

const laws = [
  {
    title: 'Федеральный закон от 07.12.2020 N 404-ФЗ',
    description: '«О противодействии употреблению допинга в спорте»',
    url: 'http://www.kremlin.ru/acts/bank/46612',
  },
  {
    title: 'Постановление Правительства РФ от 23.09.2015 N 1014',
    description: '«О правилах государственной координации и контроля в области противодействия употреблению допинга в спорте»',
    url: 'http://government.ru/docs/23566/',
  },
  {
    title: 'Федеральный закон от 22.11.2016 N 392-ФЗ',
    description: '«О внесении изменений в Уголовный кодекс РФ и отдельные законодательные акты РФ (в части усиления ответственности за нарушение антидопинговых правил)»',
    url: 'http://www.kremlin.ru/acts/bank/41482',
  },
  {
    title: 'Приказ Минспорта России от 18.01.2021 N 47',
    description: '«Об утверждении Порядка обучения антидопингу в сфере физической культуры и спорта»',
    url: '#',
  },
];

export default function SvedenAntidoping() {
  return (
    <PageLayout
      title="Антидопинговая информация"
      description="Антидопинговая политика и профилактика употребления допинга в СШОР «Дельфин»."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Антидопинговая информация' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      <Helmet>
        <title>Антидопинговая информация — СШОР Дельфин</title>
      </Helmet>

      {/* Main Info */}
      <section className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-[12px] bg-gradient-to-br from-[hsl(var(--destructive))] to-[hsl(var(--destructive))]/70 flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))]">
              Антидопинговая информация
            </h2>
            <p className="text-sm text-[hsl(var(--muted-foreground))]">
              Профилактика употребления допинга среди обучающихся
            </p>
          </div>
        </div>

        <div className="rounded-[16px] border border-[hsl(var(--destructive))]/20 p-6 bg-[hsl(var(--destructive))]/5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[hsl(var(--destructive))] shrink-0 mt-0.5" />
            <p className="text-[hsl(var(--foreground))] leading-relaxed">
              СШОР «Дельфин» проводит активную работу по профилактике употребления допинга среди
              обучающихся. Употребление допинга является грубым нарушением принципов спортивной
              этики и влечёт за собой дисциплинарную, административную и уголовную ответственность.
            </p>
          </div>
        </div>
      </section>

      {/* Laws */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[hsl(var(--primary))]" />
          Нормативные правовые акты
        </h2>
        <div className="space-y-3">
          {laws.map((law, i) => (
            <div
              key={i}
              className="rounded-[16px] border border-[hsl(var(--border))] p-5 bg-[hsl(var(--card))] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-shadow duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[hsl(var(--primary))] font-bold text-sm">{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[hsl(var(--foreground))] text-sm leading-snug">
                      {law.title}
                    </h3>
                    <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">{law.description}</p>
                  </div>
                </div>
                <a
                  href={law.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 text-[hsl(var(--primary))] font-medium text-sm hover:underline"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Training and Testing */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-[hsl(var(--primary))]" />
          Обучение и тестирование
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <div className="flex items-start gap-3 mb-4">
            <CheckCircle2 className="w-5 h-5 text-[hsl(var(--secondary))] shrink-0 mt-0.5" />
            <p className="text-[hsl(var(--foreground))] leading-relaxed">
              Все тренеры-преподаватели ежегодно проходят обучение по антидопинговой программе
              в соответствии с требованиями Минспорта России. По итогам обучения проводится
              тестирование на знание антидопинговых правил.
            </p>
          </div>
          <ul className="space-y-2.5 text-[hsl(var(--foreground))] pl-8">
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-0.5">•</span>
              Обязательное антидопинговое просвещение обучающихся и их законных представителей
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-0.5">•</span>
              Информирование о запрещённых веществах и методах (WADA)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-0.5">•</span>
              Разъяснение ответственности за употребление допинга
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-0.5">•</span>
              Консультирование по вопросам терапевтического использования исключений (TUE)
            </li>
          </ul>
        </div>
      </section>

      {/* Contacts */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5 text-[hsl(var(--primary))]" />
          Контакты
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <p className="text-[hsl(var(--foreground))] mb-3">
            Ответственный за антидопинговое направление:
          </p>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-[hsl(var(--primary))]" />
            <a
              href="tel:84212362064"
              className="text-[hsl(var(--foreground))] font-medium text-lg hover:text-[hsl(var(--primary))] transition-colors"
            >
              8 (4212) 36-20-64
            </a>
          </div>
          <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">
            По вопросам антидопингового просвещения и консультирования обращайтесь по указанному
            телефону в рабочие дни с 9:00 до 18:00.
          </p>
        </div>
      </section>

      {/* Resources */}
      <section>
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[hsl(var(--primary))]" />
          Полезные ресурсы
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href="https://www.wada-ama.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[16px] border border-[hsl(var(--border))] p-5 bg-[hsl(var(--card))] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-all duration-200 group"
          >
            <h3 className="font-display font-bold text-[hsl(var(--foreground))] mb-1 group-hover:text-[hsl(var(--primary))] transition-colors">
              WADA
            </h3>
            <p className="text-sm text-[hsl(var(--muted-foreground))]">
              Всемирное антидопинговое агентство
            </p>
            <span className="inline-flex items-center gap-1 text-[hsl(var(--primary))] text-sm mt-2 group-hover:gap-2 transition-all">
              Перейти <ExternalLink className="w-3 h-3" />
            </span>
          </a>
          <a
            href="https://rusada.ru/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[16px] border border-[hsl(var(--border))] p-5 bg-[hsl(var(--card))] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-all duration-200 group"
          >
            <h3 className="font-display font-bold text-[hsl(var(--foreground))] mb-1 group-hover:text-[hsl(var(--primary))] transition-colors">
              РУСАДА
            </h3>
            <p className="text-sm text-[hsl(var(--muted-foreground))]">
              Российское антидопинговое агентство
            </p>
            <span className="inline-flex items-center gap-1 text-[hsl(var(--primary))] text-sm mt-2 group-hover:gap-2 transition-all">
              Перейти <ExternalLink className="w-3 h-3" />
            </span>
          </a>
        </div>
      </section>
    </PageLayout>
  );
}
