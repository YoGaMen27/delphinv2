import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { parentsNavItems } from '@/components/pages/SidebarNav';
import {
  BookOpen,
  AlertTriangle,
  ShieldCheck,
  Clock,
  UserCheck,
  HeartPulse,
  Users,
  Ban,
  FileText,
  Settings,
  CheckCircle,
  Gavel,
  Footprints,
  Eye,
  Baby,
} from 'lucide-react';

interface RuleItem {
  number: number;
  title: string;
  description: string;
  icon: React.ElementType;
}

const rules: RuleItem[] = [
  {
    number: 1,
    title: 'Ознакомление и соблюдение Правил',
    description:
      'Каждый посетитель (или законный представитель несовершеннолетнего) обязан ознакомиться с настоящими Правилами поведения, Порядком прохода, иными локальными нормативными актами бассейна и строго соблюдать их в течение всего времени нахождения в СШОР «Дельфин».',
    icon: BookOpen,
  },
  {
    number: 2,
    title: 'Сменная обувь',
    description:
      'Переобувание в сменную обувь или надевание бахил обязательно при входе в холл бассейна. Уличная обувь не допускается.',
    icon: Footprints,
  },
  {
    number: 3,
    title: 'Балкон во время тренировок',
    description:
      'Родителям и сопровождающим запрещается заходить на балкон (зона наблюдения за тренировками) во время проведения занятий. Это требование направлено на снижение отвлекающих факторов и обеспечение безопасности детей.',
    icon: Eye,
  },
  {
    number: 4,
    title: 'Здоровье ребёнка',
    description:
      'Запрещается приводить ребёнка на занятия при наличии признаков заболевания: повышенной температуры, насморка, кашля, кожных высыпаний, а также в период карантина по инфекционным заболеваниям.',
    icon: HeartPulse,
  },
  {
    number: 5,
    title: 'Своевременный забор ребёнка',
    description:
      'Родители (законные представители) обязаны забрать ребёнка сразу после окончания занятий. Администрация не несёт ответственности за детей, оставшихся без присмотра после завершения тренировки.',
    icon: Baby,
  },
  {
    number: 6,
    title: 'Контроль за поведением детей',
    description:
      'Родители несут ответственность за поведение своих детей на территории СШОР «Дельфин» вне тренировочного процесса (в холле, раздевалках, коридорах).',
    icon: Users,
  },
  {
    number: 7,
    title: 'Приход за 10–15 минут до начала',
    description:
      'Родители обязаны приводить ребёнка в бассейн за 10–15 минут до начала занятия, чтобы ребёнок успел подготовиться к тренировке (переодеться, принять душ).',
    icon: Clock,
  },
  {
    number: 8,
    title: 'Опоздания',
    description:
      'Опоздавшие на занятие не допускаются к тренировке. Это связано с необходимостью полноценной разминки и соблюдением безопасности группы.',
    icon: AlertTriangle,
  },
  {
    number: 9,
    title: 'Занятия по абонементу',
    description:
      'Посещение групповых занятий осуществляется строго по приобретённому абонементу. Количество занятий в абонементе ограничено.',
    icon: CheckCircle,
  },
  {
    number: 10,
    title: 'Наличие договора',
    description:
      'Абонемент выдаётся и действует только при наличии заключённого Договора об оказании услуг между родителем (законным представителем) и СШОР «Дельфин».',
    icon: FileText,
  },
  {
    number: 11,
    title: 'Бережное отношение к имуществу',
    description:
      'Все посетители обязаны бережно относиться к имуществу СШОР «Дельфин». При нанесении ущерба материальным ценностям виновное лицо (или его законные представители) несут финансовую ответственность в соответствии с действующим законодательством РФ.',
    icon: ShieldCheck,
  },
  {
    number: 12,
    title: 'Запрет алкоголя',
    description:
      'Нахождение на территории СШОР «Дельфин» в состоянии алкогольного или наркотического опьянения строго запрещено. Посетители в таком состоянии к услугам не допускаются.',
    icon: Ban,
  },
  {
    number: 13,
    title: 'Объявления',
    description:
      'СШОР «Дельфин» имеет право размещать информационные объявления и уведомления в холле и иных общедоступных местах. Посетители обязаны знакомиться с размещаемой информацией.',
    icon: FileText,
  },
  {
    number: 14,
    title: 'Изменение Правил',
    description:
      'СШОР «Дельфин» оставляет за собой право вносить изменения в настоящие Правила поведения. Актуальная версия Правил размещается на информационных стендах и на официальном сайте.',
    icon: Settings,
  },
  {
    number: 15,
    title: 'Согласие с Правилами',
    description:
      'Подписание Договора об оказании услуг означает полное и безоговорочное согласие родителя (законного представителя) со всеми пунктами настоящих Правил поведения.',
    icon: UserCheck,
  },
  {
    number: 16,
    title: 'Ответственность за нарушение',
    description:
      'В случае грубого или систематического нарушения настоящих Правил СШОР «Дельфин» имеет право отказать в дальнейшем предоставлении услуг и расторгнуть Договор в одностороннем порядке.',
    icon: Gavel,
  },
];

export default function RulesPage() {
  return (
    <PageLayout
      title="Правила поведения"
      description="Правила посещения бассейна СШОР «Дельфин» Хабаровск. 16 обязательных правил для родителей и детей. Порядок прохода, оплата, безопасность."
      breadcrumbs={[
        { label: 'Родителям', path: '/parents' },
        { label: 'Правила поведения' },
      ]}
      sidebar={<SidebarNav title="Родителям" items={parentsNavItems} />}
    >
      <div className="space-y-10">
        {/* Общие положения */}
        <section>
          <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4">
            Общие положения
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <p className="text-[#64748B] leading-relaxed">
              Настоящие Правила поведения разработаны в целях обеспечения
              безопасности, поддержания порядка и создания комфортных условий
              для всех посетителей СШОР «Дельфин». Каждый посетитель, а также
              законный представитель несовершеннолетнего посетителя, обязан
              ознакомиться с Правилами и строго соблюдать их.
            </p>
          </div>
        </section>

        {/* Правила посещения */}
        <section>
          <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4">
            Правила посещения
          </h2>
          <div className="space-y-4">
            {rules.map((rule) => {
              const Icon = rule.icon;
              return (
                <div
                  key={rule.number}
                  className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-5 flex gap-4"
                >
                  <div className="bg-[#005F8C] w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-[#005F8C]/10 text-[#005F8C] text-xs font-bold px-2 py-0.5 rounded-full">
                        #{rule.number}
                      </span>
                      <h3 className="font-semibold text-[#1E293B]">
                        {rule.title}
                      </h3>
                    </div>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      {rule.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Important reminder */}
        <div className="bg-[#FFF3E0] border-l-4 border-[#FF9800] p-6 rounded-[12px]">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-[#FF9800] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-[#1E293B] mb-1">
                Важно помнить
              </h3>
              <p className="text-[#64748B] text-sm leading-relaxed">
                Подписание Договора об оказании услуг означает полное и
                безоговорочное согласие со всеми пунктами настоящих Правил
                поведения. В случае грубого или систематического нарушения
                СШОР «Дельфин» имеет право отказать в дальнейшем предоставлении
                услуг.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
