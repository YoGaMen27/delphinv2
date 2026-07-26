import { Link } from 'react-router-dom';
import { Waves, Users, UserCheck, Dumbbell, ClipboardList } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SEO from '@/components/SEO';

const services = [
  {
    title: 'Свободное плавание',
    description:
      'Сеансы свободного плавания для взрослых, детей, пенсионеров и родителей с малышами. Сеанс 40 минут.',
    price: 'от 200 ₽',
    icon: Waves,
    color: '#005F8C',
    path: '/services/free-swim',
  },
  {
    title: 'Обучение плаванию детей',
    description:
      'Групповые занятия по обучению плаванию для детей разного уровня подготовки. Малые группы, опытные тренеры.',
    price: '4 000 ₽/мес',
    icon: Users,
    color: '#00A8C6',
    path: '/services/groups',
  },
  {
    title: 'Обучение плаванию взрослых',
    description:
      'Индивидуальные и групповые занятия для взрослых всех возрастов и уровней подготовки.',
    price: '750 ₽/сеанс',
    icon: UserCheck,
    color: '#005F8C',
    path: '/services/adult-swim',
  },
  {
    title: 'Платные спортивные группы',
    description:
      'Платные спортивные группы по обучению плаванию на 2025–2026 учебный год.',
    price: '3 200 ₽/мес',
    icon: Dumbbell,
    color: '#F39C12',
    path: '/services/paid',
  },
  {
    title: 'Порядок прохода',
    description:
      'Подробная инструкция по проходу в бассейн: 8 этапов от входа до начала занятия.',
    price: 'Бесплатно',
    icon: ClipboardList,
    color: '#00A8C6',
    path: '/services/pass-rules',
  },
];

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Услуги"
        description="Услуги СШОР «Дельфин» Хабаровск. Свободное плавание, обучение детей и взрослых, платные группы, абонементы."
      />
      <PageLayout
      title="Услуги"
      description="Услуги СШОР «Дельфин»: свободное плавание, обучение плаванию детей и взрослых, платные спортивные группы"
      breadcrumbs={[{ label: 'Услуги' }]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Link
              key={service.path}
              to={service.path}
              className="group bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] transition-all duration-300"
            >
              {/* Color bar */}
              <div
                className="h-2 w-full"
                style={{ backgroundColor: service.color }}
              />

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-[12px] flex items-center justify-center"
                    style={{ backgroundColor: `${service.color}15` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: service.color }} />
                  </div>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: `${service.color}15`, color: service.color }}
                  >
                    {service.price}
                  </span>
                </div>

                <h2 className="font-display font-bold text-lg text-[#1E293B] mb-2 group-hover:text-[#005F8C] transition-colors">
                  {service.title}
                </h2>

                <p className="text-[#64748B] text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </PageLayout>
    </>
  );
}
