import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  HardHat,
  ShieldCheck,
  HeartPulse,
  Flame,
  Waves,
  AlertTriangle,
  FileText,
  Users,
  CheckCircle2,
  Phone,
} from 'lucide-react';

const safetyAreas = [
  {
    icon: Waves,
    title: 'Безопасность на воде',
    items: [
      'Обязательное дежурство спасателей во время работы бассейна',
      'Наличие спасательного оборудования (спасательные круги, носилки, подручные средства)',
      'Контроль соблюдения правил поведения в бассейне',
      'Медицинский допуск к занятиям плаванием',
      'Соблюдение норм загрузки дорожек бассейна',
    ],
  },
  {
    icon: Flame,
    title: 'Пожарная безопасность',
    items: [
      'Соблюдение требований пожарной безопасности на объектах учреждения',
      'Наличие первичных средств пожаротушения',
      'Проведение противопожарных инструктажей для сотрудников',
      'Разработан план эвакуации при пожаре',
      'Регулярные проверки систем противопожарной защиты',
    ],
  },
  {
    icon: HeartPulse,
    title: 'Медицинское обеспечение',
    items: [
      'Наличие медицинского кабинета с дежурством медицинского работника',
      'Оказание первой помощи пострадавшим',
      'Обязательный медицинский допуск к занятиям',
      'Регулярный медицинский контроль состояния здоровья обучающихся',
      'Соблюдение санитарно-гигиенических норм содержания бассейна',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Охрана труда',
    items: [
      'Соблюдение требований охраны труда для всех категорий работников',
      'Проведение инструктажей по охране труда',
      'Обеспечение сотрудников средствами индивидуальной защиты',
      'Регулярные проверки состояния рабочих мест',
      'Обучение безопасным методам работы',
    ],
  },
];

const rules = [
  'Соблюдать правила личной гигиены (принимать душ перед входом в бассейн)',
  'Использовать только разрешённый инвентарь',
  'Следовать указаниям тренеров и спасателей',
  'Не находиться на территории бассейна без присмотра тренера',
  'Сообщать о недомогании тренеру или медицинскому работнику',
  'Соблюдать дисциплину и порядок во время занятий',
];

export default function SvedenSafety() {
  return (
    <PageLayout
      title="Охрана труда и безопасность"
      description="Правила охраны труда и обеспечения безопасности на объектах МАУ ДО СШОР «Дельфин»."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Охрана труда' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* Introduction */}
      <section className="mb-10">
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#1E293B] leading-relaxed mb-3">
            МАУ ДО СШОР «Дельфин» обеспечивает комплекс мер по охране труда и безопасности
            обучающихся, сотрудников и посетителей. Учреждение осуществляет свою деятельность в
            строгом соответствии с требованиями законодательства Российской Федерации в области
            охраны труда, промышленной и пожарной безопасности, санитарно-эпидемиологического
            благополучия.
          </p>
          <p className="text-[#64748B] leading-relaxed">
            Руководство учреждения несёт полную ответственность за организацию безопасных условий
            труда и обучения на территории и в помещениях СШОР «Дельфин».
          </p>
        </div>
      </section>

      {/* Safety Areas */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <HardHat className="w-5 h-5 text-[#005F8C]" />
          Направления обеспечения безопасности
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {safetyAreas.map((area, i) => {
            const Icon = area.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-5"
              >
                <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#005F8C] to-[#00A8C6] flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-bold text-[#1E293B] mb-3">{area.title}</h3>
                <ul className="space-y-2">
                  {area.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-[#64748B]">
                      <CheckCircle2 className="w-4 h-4 text-[#00A8C6] shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Rules for Trainees */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-[#005F8C]" />
          Правила безопасности для обучающихся
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#64748B] mb-4">
            Каждый обучающийся обязан соблюдать следующие правила безопасности:
          </p>
          <ul className="space-y-2.5">
            {rules.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-[#1E293B]">
                <span className="w-6 h-6 rounded-full bg-[#E0F7FA] flex items-center justify-center shrink-0 text-xs font-bold text-[#005F8C]">
                  {i + 1}
                </span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Emergency */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#005F8C]" />
          Действия в чрезвычайных ситуациях
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-[#FFEBEE] rounded-[12px] p-5 border border-[#E84C3D]/20">
            <h3 className="font-display font-bold text-[#C62828] mb-2">При пожаре</h3>
            <p className="text-[#1E293B] text-sm leading-relaxed">
              Немедленно покинуть помещение по указанным путям эвакуации. Вызвать пожарную
              охрану по телефону 101 или 112.
            </p>
          </div>
          <div className="bg-[#E0F7FA] rounded-[12px] p-5 border border-[#005F8C]/20">
            <h3 className="font-display font-bold text-[#00838F] mb-2">На воде</h3>
            <p className="text-[#1E293B] text-sm leading-relaxed">
              При возникновении угрозы на воде немедленно обратиться к спасателю. Не паниковать
              и следовать указаниям персонала.
            </p>
          </div>
          <div className="bg-[#FFF8E1] rounded-[12px] p-5 border border-[#F39C12]/20">
            <h3 className="font-display font-bold text-[#F57F17] mb-2">Медицинская помощь</h3>
            <p className="text-[#1E293B] text-sm leading-relaxed">
              При ухудшении самочувствия немедленно сообщить тренеру или обратиться в
              медицинский кабинет. Телефон скорой помощи — 103.
            </p>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#005F8C]" />
          Нормативные документы по охране труда
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <ul className="space-y-2">
            {[
              'Правила безопасности при занятиях плаванием',
              'Правила противопожарной безопасности',
              'Инструкции по охране труда для персонала',
              'План эвакуации при пожаре',
              'Положение о медицинских противопоказаниях',
            ].map((doc, i) => (
              <li key={i} className="flex items-center gap-2 text-[#1E293B]">
                <FileText className="w-4 h-4 text-[#005F8C] shrink-0" />
                {doc}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section>
        <div className="bg-[#F1F5F9] rounded-[12px] p-5 border border-[#005F8C]/20">
          <h3 className="font-display font-bold text-[#1E293B] mb-2">
            Контактная информация по вопросам безопасности
          </h3>
          <div className="space-y-1.5 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#005F8C]" />
              <span className="text-[#64748B]">Зам. директора по АХЧ:</span>
              <a href="tel:84212361554" className="text-[#1E293B] font-medium">
                8 (4212) 36-15-54
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#005F8C]" />
              <span className="text-[#64748B]">Администратор бассейна:</span>
              <a href="tel:84212362064" className="text-[#1E293B] font-medium">
                8 (4212) 36-20-64
              </a>
            </div>
          </div>
          <p className="text-[#64748B] text-xs mt-3">
            Единый телефон экстренных служб: <span className="font-medium text-[#1E293B]">112</span>
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
