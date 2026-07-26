import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import { Link } from 'react-router-dom';
import {
  HandHeart,
  Info,
  Heart,
  Users,
  Tag,
  Percent,
} from 'lucide-react';

export default function SvedenGrants() {
  return (
    <PageLayout
      title="Стипендии и меры поддержки"
      description="Информация о стипендиях и мерах социальной поддержки обучающихся СШОР «Дельфин»."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Стипендии и меры поддержки' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* No Scholarships Notice */}
      <section className="mb-10">
        <div className="bg-[hsl(var(--primary))]/10 rounded-[16px] p-6 border border-[hsl(var(--primary))]/20">
          <div className="flex items-start gap-3">
            <Info className="w-6 h-6 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display font-bold text-lg text-[hsl(var(--foreground))] mb-2">
                Стипендии
              </h2>
              <p className="text-[hsl(var(--foreground))] leading-relaxed">
                В соответствии с законодательством Российской Федерации стипендии в организациях
                дополнительного образования{' '}
                <span className="font-medium">не предусмотрены</span>. СШОР «Дельфин» является
                учреждением дополнительного образования, реализующим программы спортивной
                подготовки, в связи с чем стипендиальное обеспечение не установлено.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Support Measures */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <HandHeart className="w-5 h-5 text-[hsl(var(--primary))]" />
          Меры социальной поддержки
        </h2>
        <p className="text-[hsl(var(--muted-foreground))] mb-5">
          Несмотря на отсутствие стипендиального обеспечения, СШОР «Дельфин» предоставляет
          следующие меры поддержки для отдельных категорий граждан:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Good Day Program */}
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] p-6">
            <div className="w-12 h-12 rounded-[12px] bg-gradient-to-br from-[hsl(var(--destructive))] to-[hsl(var(--destructive))]/60 flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-display font-bold text-lg text-[hsl(var(--foreground))] mb-2">
              Программа «Добрый день»
            </h3>
            <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed mb-3">
              Специальная программа льгот для пенсионеров. Предоставляет возможность посещения
              бассейна на льготных условиях в специально отведённое время.
            </p>
            <div className="bg-[hsl(var(--muted))] rounded-[8px] p-3">
              <p className="text-sm text-[hsl(var(--foreground))]">
                <span className="font-medium">Категория:</span> Пенсионеры
              </p>
              <p className="text-sm text-[hsl(var(--foreground))] mt-1">
                <span className="font-medium">Условия:</span> Льготные цены на посещение
              </p>
            </div>
            <Link
              to="/services/adult-swim"
              className="inline-flex items-center gap-1.5 text-[hsl(var(--primary))] font-medium text-sm mt-3 hover:underline"
            >
              Подробнее об услугах для взрослых →
            </Link>
          </div>

          {/* Family Subscription */}
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] p-6">
            <div className="w-12 h-12 rounded-[12px] bg-gradient-to-br from-[hsl(var(--accent))] to-[hsl(var(--accent))]/60 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-[hsl(var(--foreground))]" />
            </div>
            <h3 className="font-display font-bold text-lg text-[hsl(var(--foreground))] mb-2">
              Семейные абонементы
            </h3>
            <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed mb-3">
              Специальные условия приобретения абонементов для семейного посещения бассейна.
              Возможность совместного обучения и занятий членов одной семьи.
            </p>
            <div className="bg-[hsl(var(--accent))]/10 rounded-[8px] p-3">
              <p className="text-sm text-[hsl(var(--foreground))]">
                <span className="font-medium">Категория:</span> Семьи с детьми
              </p>
              <p className="text-sm text-[hsl(var(--foreground))] mt-1">
                <span className="font-medium">Условия:</span> Специальные цены на семейные
                абонементы
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-[hsl(var(--primary))] font-medium text-sm mt-3 hover:underline"
            >
              Все услуги и цены →
            </Link>
          </div>
        </div>
      </section>

      {/* Other Support */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Tag className="w-5 h-5 text-[hsl(var(--primary))]" />
          Дополнительные льготы
        </h2>
        <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-[8px] bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                <Percent className="w-4 h-4 text-[hsl(var(--primary))]" />
              </div>
              <div>
                <h4 className="font-medium text-[hsl(var(--foreground))] text-sm mb-1">
                  Льготы для многодетных семей
                </h4>
                <p className="text-[hsl(var(--muted-foreground))] text-sm">
                  Специальные условия при зачислении детей из многодетных семей
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-[8px] bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                <Percent className="w-4 h-4 text-[hsl(var(--primary))]" />
              </div>
              <div>
                <h4 className="font-medium text-[hsl(var(--foreground))] text-sm mb-1">
                  Льготы для детей-сирот
                </h4>
                <p className="text-[hsl(var(--muted-foreground))] text-sm">
                  Бесплатное обучение детей-сирот и детей, оставшихся без попечения родителей
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-[8px] bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                <Percent className="w-4 h-4 text-[hsl(var(--primary))]" />
              </div>
              <div>
                <h4 className="font-medium text-[hsl(var(--foreground))] text-sm mb-1">
                  Льготы для детей с ОВЗ
                </h4>
                <p className="text-[hsl(var(--muted-foreground))] text-sm">
                  Индивидуальный подход и адаптированные программы для детей с ограниченными
                  возможностями здоровья
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-[8px] bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                <Percent className="w-4 h-4 text-[hsl(var(--primary))]" />
              </div>
              <div>
                <h4 className="font-medium text-[hsl(var(--foreground))] text-sm mb-1">
                  Льготы для ветеранов спорта
                </h4>
                <p className="text-[hsl(var(--muted-foreground))] text-sm">
                  Специальные условия для ветеранов спорта и участников соревнований
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section>
        <div className="bg-[hsl(var(--muted))] rounded-[12px] p-5 border border-[hsl(var(--primary))]/20">
          <h3 className="font-display font-bold text-[hsl(var(--foreground))] mb-2">
            Узнать подробности о льготах
          </h3>
          <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed">
            По всем вопросам, касающимся мер социальной поддержки, обращайтесь в администрацию
            СШОР «Дельфин» по телефону{' '}
            <a href="tel:84212361554" className="text-[hsl(var(--primary))] font-medium">
              8 (4212) 36-15-54
            </a>{' '}
            или по электронной почте{' '}
            <a href="mailto:delfinkhv@mail.ru" className="text-[hsl(var(--primary))] font-medium">
              delfinkhv@mail.ru
            </a>
            .
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
