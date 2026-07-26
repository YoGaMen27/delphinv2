import { Link } from 'react-router-dom';
import { Waves, Shield, Sailboat, Anchor } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SEO from '@/components/SEO';

const departments = [
  {
    title: 'Плавание',
    description:
      'Флагманское направление МАУ ДО СШОР «Дельфин». Спортивная и оздоровительная подготовка, обучение детей и взрослых. Более 1000 платных мест.',
    count: 1157,
    countLabel: 'обучающихся',
    icon: Waves,
    color: '#005F8C',
    path: '/departments/swimming',
  },
  {
    title: 'Водное поло',
    description:
      'Один из старейших и наиболее зрелищных водных видов спорта. Командный вид спорта, развивающий силу, выносливость и тактическое мышление.',
    count: 46,
    countLabel: 'обучающихся',
    icon: Shield,
    color: '#00A8C6',
    path: '/departments/waterpolo',
  },
  {
    title: 'Гребля на байдарках и каноэ',
    description:
      'Олимпийский вид спорта с богатой историей подготовки спортсменов мирового уровня. Тренировки на реке Амур.',
    count: 24,
    countLabel: 'спортсмена',
    icon: Anchor,
    color: '#F39C12',
    path: '/departments/rowing',
  },
  {
    title: 'Парусный спорт',
    description:
      'Единственное в Хабаровске муниципальное учреждение по подготовке юных яхтсменов. Тренировки на затоне РЭБ Флота.',
    count: 22,
    countLabel: 'спортсмена',
    icon: Sailboat,
    color: '#005F8C',
    path: '/departments/sailing',
  },
];

export default function DepartmentsPage() {
  return (
    <>
      <SEO
        title="Отделения"
        description="Спортивные отделения СШОР «Дельфин» Хабаровск — плавание, водное поло, гребля на байдарках и каноэ, парусный спорт."
      />
      <PageLayout
      title="Отделения"
      description="Спортивные отделения СШОР «Дельфин» — плавание, водное поло, гребля на байдарках и каноэ, парусный спорт"
      breadcrumbs={[{ label: 'Отделения' }]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {departments.map((dept) => {
          const Icon = dept.icon;
          return (
            <div
              key={dept.path}
              className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] transition-shadow duration-300"
            >
              {/* Color bar */}
              <div
                className="h-2 w-full"
                style={{ backgroundColor: dept.color }}
              />

              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-[12px] flex items-center justify-center"
                    style={{ backgroundColor: `${dept.color}15` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: dept.color }} />
                  </div>
                  <h2 className="font-display font-bold text-xl text-[#1E293B]">
                    {dept.title}
                  </h2>
                </div>

                <p className="text-[#64748B] text-sm leading-relaxed mb-4">
                  {dept.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className="font-display font-black text-2xl"
                      style={{ color: dept.color }}
                    >
                      {dept.count}
                    </span>
                    <span className="text-[#64748B] text-sm">
                      {dept.countLabel}
                    </span>
                  </div>

                  <Link
                    to={dept.path}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] text-sm font-medium text-white transition-all duration-200 hover:opacity-90 hover:shadow-md"
                    style={{ backgroundColor: dept.color }}
                  >
                    Подробнее
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </PageLayout>
    </>
  );
}
