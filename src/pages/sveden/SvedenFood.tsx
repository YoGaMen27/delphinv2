import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  UtensilsCrossed,
  Info,
  MapPin,
  Coffee,
} from 'lucide-react';

const nearbyOptions = [
  {
    type: 'Кафе и рестораны',
    description: 'В шаговой доступности от учреждения расположены различные кафе и рестораны города Хабаровска',
  },
  {
    type: 'Быстрое питание',
    description: 'Предприятия быстрого обслуживания вблизи спортивного комплекса',
  },
  {
    type: 'Продуктовые магазины',
    description: 'Возможность приобретения продуктов питания в ближайших торговых точках',
  },
];

export default function SvedenFood() {
  return (
    <PageLayout
      title="Организация питания"
      description="Информация об условиях питания обучающихся и посетителей СШОР «Дельфин»."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Организация питания' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* Main Info */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <UtensilsCrossed className="w-5 h-5 text-[#005F8C]" />
          Условия питания
        </h2>
        <div className="bg-[#FFF8E1] rounded-[16px] p-6 border border-[#F39C12]/30 mb-6">
          <div className="flex items-start gap-3">
            <Info className="w-6 h-6 text-[#F57F17] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-[#1E293B] mb-2">
                Пункт общественного питания отсутствует
              </h3>
              <p className="text-[#1E293B] leading-relaxed">
                На территории учреждения МАУ ДО СШОР «Дельфин»{' '}
                <span className="font-medium">
                  пункт общественного питания отсутствует
                </span>
                . Учреждение является спортивной школой дополнительного образования, основная
                деятельность которой направлена на спортивную подготовку.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#1E293B] leading-relaxed mb-3">
            Обучающиеся и посетители могут воспользоваться ближайшими кафе и ресторанами,
            расположенными в шаговой доступности от спортивного комплекса.
          </p>
          <p className="text-[#64748B] text-sm leading-relaxed">
            Для спортсменов, прибывающих на длительные тренировочные сборы, питание
            организовывается самостоятельно или через привлечённых подрядчиков на договорной
            основе.
          </p>
        </div>
      </section>

      {/* Nearby Options */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#005F8C]" />
          Варианты питания вблизи учреждения
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {nearbyOptions.map((o, i) => (
            <div
              key={i}
              className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-5"
            >
              <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#F39C12] to-[#FFE066] flex items-center justify-center mb-3">
                <Coffee className="w-5 h-5 text-[#1E293B]" />
              </div>
              <h3 className="font-display font-bold text-[#1E293B] mb-2">{o.type}</h3>
              <p className="text-[#64748B] text-sm leading-relaxed">{o.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recommendations */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <UtensilsCrossed className="w-5 h-5 text-[#005F8C]" />
          Рекомендации по питанию спортсменов
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#64748B] mb-4">
            Для достижения высоких спортивных результатов рекомендуется соблюдать принципы
            сбалансированного питания:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              'Сбалансированное питание с учётом спортивных нагрузок',
              'Достаточное потребление белка для восстановления мышц',
              'Употребление достаточного количества воды',
              'Регулярный приём пищи (3-4 раза в день)',
              'Ограничение жирной и жареной пищи',
              'Увеличение потребления фруктов и овощей',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#005F8C] shrink-0 mt-2" />
                <span className="text-[#1E293B] text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal Note */}
      <section>
        <div className="bg-[#F1F5F9] rounded-[12px] p-5 border border-[#005F8C]/20">
          <h3 className="font-display font-bold text-[#1E293B] mb-2">
            Правовое обоснование
          </h3>
          <p className="text-[#64748B] text-sm leading-relaxed">
            В соответствии с СанПиН 2.4.3648-20 «Санитарно-эпидемиологические требования к
            организации питания обучающихся» и особенностями организации деятельности
            спортивной школы дополнительного образования, пункт общественного питания на
            территории учреждения не предусмотрен.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
