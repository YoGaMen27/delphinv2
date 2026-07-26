import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import {
  Building2,
  Network,
  FileText,
  GraduationCap,
  BookOpen,
  Users,
  Dumbbell,
  HandHeart,
  CreditCard,
  PieChart,
  DoorOpen,
  Accessibility,
  Globe,
  UtensilsCrossed,
  ShieldCheck,
  HardHat,
  Shield,
  ArrowRight,
} from 'lucide-react';

const sections = [
  {
    icon: Building2,
    title: 'Основные сведения',
    path: '/sveden/common',
    description: 'Наименование, учредитель, лицензия и контактная информация образовательной организации.',
  },
  {
    icon: Network,
    title: 'Структура и органы управления',
    path: '/sveden/structure',
    description: 'Организационная структура, должностные лица и спортивные отделения.',
  },
  {
    icon: FileText,
    title: 'Документы',
    path: '/sveden/document',
    description: 'Учредительные документы, лицензия, локальные нормативные акты.',
  },
  {
    icon: GraduationCap,
    title: 'Образование',
    path: '/sveden/education',
    description: 'Перечень образовательных программ, этапы спортивной подготовки.',
  },
  {
    icon: BookOpen,
    title: 'Образовательные стандарты',
    path: '/sveden/eduStandarts',
    description: 'Федеральные государственные образовательные стандарты, применяемые в учреждении.',
  },
  {
    icon: Users,
    title: 'Руководство. Педагогический состав',
    path: '/sveden/employees',
    description: 'Директор, заместители, тренеры высшей категории и преподаватели.',
  },
  {
    icon: Dumbbell,
    title: 'Материально-техническое обеспечение',
    path: '/sveden/objects',
    description: 'Бассейн, вспомогательные помещения, техническое оснащение.',
  },
  {
    icon: HandHeart,
    title: 'Стипендии и меры поддержки',
    path: '/sveden/grants',
    description: 'Льготы для пенсионеров, семейные абонементы и другие меры поддержки.',
  },
  {
    icon: CreditCard,
    title: 'Платные образовательные услуги',
    path: '/sveden/paid_edu',
    description: 'Прейскурант цен, условия оказания и порядок заключения договора.',
  },
  {
    icon: PieChart,
    title: 'Финансово-хозяйственная деятельность',
    path: '/sveden/budget',
    description: 'Бюджетные ассигнования и финансовая отчётность учреждения.',
  },
  {
    icon: DoorOpen,
    title: 'Вакантные места для приёма',
    path: '/sveden/vacant',
    description: 'Информация о вакантных местах для приёма (перевода) обучающихся.',
  },
  {
    icon: Accessibility,
    title: 'Доступная среда',
    path: '/sveden/ovz',
    description: 'Условия доступности для лиц с ограниченными возможностями здоровья.',
  },
  {
    icon: Globe,
    title: 'Международное сотрудничество',
    path: '/sveden/inter',
    description: 'Участие в международных соревнованиях и молодёжных играх.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Организация питания',
    path: '/sveden/food',
    description: 'Информация об условиях питания обучающихся и посетителей.',
  },
  {
    icon: ShieldCheck,
    title: 'Противодействие коррупции',
    path: '/sveden/anticorruption',
    description: 'Меры по противодействию коррупции в образовательной организации.',
  },
  {
    icon: HardHat,
    title: 'Охрана труда и безопасность',
    path: '/sveden/safety',
    description: 'Правила охраны труда и обеспечения безопасности на объектах.',
  },
  {
    icon: Shield,
    title: 'Антидопинговая информация',
    path: '/sveden/antidoping',
    description: 'Антидопинговая политика, нормативные документы, обучение.',
  },
];

export default function SvedenPage() {
  return (
    <>
      <SEO
        title="Сведения об образовательной организации"
        description="Сведения об образовательной организации СШОР «Дельфин» Хабаровск. Основные сведения, документы, образование, руководство."
      />
      <PageLayout
      title="Сведения об образовательной организации"
      description="Официальная информация о муниципальном автономном учреждении дополнительного образования «Специализированная спортивная олимпийская резервная школа «Дельфин» в соответствии с Федеральным законом № 273-ФЗ «Об образовании в Российской Федерации»."
      breadcrumbs={[{ label: 'Сведения об ОО' }]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      <div className="mb-8">
        <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
          Дата актуальности данных: <span className="text-[hsl(var(--foreground))] font-medium">01.01.2026</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <Link
              key={section.path}
              to={section.path}
              className="group rounded-[16px] border border-[hsl(var(--border))] p-5 hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col bg-[hsl(var(--card))]"
            >
              <div className="w-12 h-12 rounded-[12px] bg-gradient-to-br from-[hsl(var(--primary))] to-[#00A8C6] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display font-bold text-[hsl(var(--foreground))] text-base mb-2 leading-snug">
                {section.title}
              </h3>
              <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed mb-4 flex-1">
                {section.description}
              </p>
              <span className="inline-flex items-center gap-1.5 text-[hsl(var(--primary))] font-semibold text-sm group-hover:gap-2.5 transition-all duration-200">
                Подробнее
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          );
        })}
      </div>

      <div className="mt-10 rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-3">
          Правовое регулирование
        </h2>
        <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
          Информация размещена в соответствии с требованиями{' '}
          <span className="text-[hsl(var(--foreground))] font-medium">
            Федерального закона от 29.12.2012 № 273-ФЗ «Об образовании в Российской Федерации»
          </span>{' '}
          и{' '}
          <span className="text-[hsl(var(--foreground))] font-medium">
            Приказа Рособрнадзора от 04.08.2023 № 1493
          </span>{' '}
          «Об утверждении требований к структуре официального сайта образовательной организации в информационно-телекоммуникационной сети «Интернет»».
        </p>
      </div>
    </PageLayout>
    </>
  );
}
