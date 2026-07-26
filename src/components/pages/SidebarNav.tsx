import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  path: string;
}

interface SidebarNavProps {
  title: string;
  items: NavItem[];
}

export default function SidebarNav({ title, items }: SidebarNavProps) {
  const location = useLocation();

  return (
    <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] overflow-hidden">
      <div className="px-5 py-4 bg-gradient-to-r from-[hsl(var(--primary))]/10 to-[hsl(var(--primary))]/10 border-b border-[hsl(var(--border))]">
        <h3 className="font-display font-bold text-[hsl(var(--foreground))] text-sm uppercase tracking-wider">{title}</h3>
      </div>
      <nav className="p-3">
        <ul className="space-y-1">
          {items.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={cn(
                    'block px-4 py-2.5 rounded-[8px] text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-[hsl(var(--primary))] text-white shadow-sm'
                      : 'text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--primary))]'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

// Pre-defined navigation items for each section
export const svedenNavItems: NavItem[] = [
  { label: 'Основные сведения', path: '/sveden/common' },
  { label: 'Структура и органы управления', path: '/sveden/structure' },
  { label: 'Документы', path: '/sveden/document' },
  { label: 'Образование', path: '/sveden/education' },
  { label: 'Образовательные стандарты и требования', path: '/sveden/eduStandarts' },
  { label: 'Руководство', path: '/sveden/leadership' },
  { label: 'Педагогический состав', path: '/sveden/employees' },
  { label: 'МТО и оснащенность. Доступная среда', path: '/sveden/objects-ovz' },
  { label: 'Платные образовательные услуги', path: '/sveden/paid_edu' },
  { label: 'Финансово-хозяйственная деятельность', path: '/sveden/budget' },
  { label: 'Вакантные места для приёма (перевода)', path: '/sveden/vacant' },
  { label: 'Стипендии и меры поддержки', path: '/sveden/grants' },
  { label: 'Международное сотрудничество', path: '/sveden/inter' },
  { label: 'Организация питания', path: '/sveden/food' },
  // Дополнительные подразделы (п.5):
  { label: 'Антикоррупционная информация', path: '/sveden/anticorruption' },
  { label: 'Антидопинговая информация', path: '/sveden/antidoping' },
  { label: 'Охрана труда', path: '/sveden/safety' },
];

export const departmentsNavItems: NavItem[] = [
  { label: 'Все отделения', path: '/departments' },
  { label: 'Плавание', path: '/departments/swimming' },
  { label: 'Водное поло', path: '/departments/waterpolo' },
  { label: 'Гребля на байдарках и каноэ', path: '/departments/rowing' },
  { label: 'Парусный спорт', path: '/departments/sailing' },
];

export const servicesNavItems: NavItem[] = [
  { label: 'Все услуги', path: '/services' },
  { label: 'Свободное плавание', path: '/services/free-swim' },
  { label: 'Обучение плаванию детей', path: '/services/groups' },
  { label: 'Обучение плаванию взрослых', path: '/services/adult-swim' },
  { label: 'Платные спортивные группы', path: '/services/paid' },
  { label: 'Порядок прохода', path: '/services/pass-rules' },
];

export const parentsNavItems: NavItem[] = [
  { label: 'Информация для родителей', path: '/parents' },
  { label: 'Необходимые документы', path: '/parents/medical' },
  { label: 'Договор об оказании услуг', path: '/parents/contract' },
  { label: 'Обработка персональных данных', path: '/parents/personal-data' },
  { label: 'Частые вопросы (FAQ)', path: '/parents/faq' },
  { label: 'Правила поведения', path: '/parents/rules' },
];

export const articlesNavItems: NavItem[] = [
  { label: 'Все статьи', path: '/articles' },
  { label: 'Как собрать ребенка в бассейн', path: '/articles/kak-sobrat-rebenka-v-bassein' },
  { label: 'Какие справки нужны', path: '/articles/kakie-spravki-nuzhny-dlya-basseina' },
  { label: 'В какое время лучше плавать', path: '/articles/v-kakoe-vremya-luchshe-plavat' },
  { label: 'Польза плавания', path: '/articles/polza-plavaniya-dlya-zdorovya' },
  { label: 'Плавание для детей', path: '/articles/plavanie-dlya-detey' },
  { label: 'Свободное плавание', path: '/articles/svobodnoe-plavanie' },
  { label: 'Обучение взрослых', path: '/articles/obuchenie-plavaniyu-vzroslyh' },
  { label: 'О школе «Дельфин»', path: '/articles/sshor-delfin-shkola-plavaniya' },
];
