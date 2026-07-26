import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  GraduationCap,
  Layers,
  Waves,
  Timer,
  Users,
  ChevronDown,
  ChevronUp,
  MapPin,
  BookOpen,
  ExternalLink,
  Award,
} from 'lucide-react';

interface Program {
  id: string;
  name: string;
  sport: string;
  form: string;
  duration: string;
  age: string;
  count: number;
  funding: string;
  location: string;
  description: string;
  department: string;
  accreditation: string;
}

const programs: Program[] = [
  {
    id: 'swim-budget',
    name: 'Плавание спортивное',
    sport: 'Плавание',
    form: 'Очная',
    duration: '9 лет',
    age: '7–16 лет',
    count: 1157,
    funding: 'Федеральный бюджет + бюджет субъекта РФ',
    location: 'Бассейн СШОР «Дельфин» (ул. Королёва, 4В)',
    description: 'Программа спортивной подготовки по плаванию спортивных стилей (кроль, брасс, баттерфляй, спина, комплексное плавание). Включает этапы начальной подготовки, учебно-тренировочного этапа, этапа совершенствования спортивного мастерства.',
    department: 'Отделение плавания',
    accreditation: 'Государственная аккредитация отсутствует. Спортивные школы не подлежат обязательной государственной аккредитации в соответствии с частью 9 статьи 92 Федерального закона N 273-ФЗ. Образовательная деятельность осуществляется на основании лицензии.',
  },
  {
    id: 'swim-paid',
    name: 'Плавание спортивное (платное)',
    sport: 'Плавание',
    form: 'Очная',
    duration: '9 лет',
    age: '7–16 лет',
    count: 77,
    funding: 'Договоры об оказании платных образовательных услуг',
    location: 'Бассейн СШОР «Дельфин» (ул. Королёва, 4В)',
    description: 'Программа спортивной подготовки по плаванию на договорной основе. Идентичная программе бюджетного направления по содержанию и требованиям.',
    department: 'Отделение плавания',
    accreditation: 'Государственная аккредитация отсутствует. Спортивные школы не подлежат обязательной государственной аккредитации в соответствии с частью 9 статьи 92 Федерального закона N 273-ФЗ. Образовательная деятельность осуществляется на основании лицензии.',
  },
  {
    id: 'swim-learn',
    name: 'Плавание — обучение (группы)',
    sport: 'Плавание',
    form: 'Очная',
    duration: '1–3 года',
    age: '7–14 лет',
    count: 120,
    funding: 'Бюджет субъекта РФ (Хабаровский край)',
    location: 'Бассейн СШОР «Дельфин» (ул. Королёва, 4В)',
    description: 'Программа обучения плаванию детей в группах начальной подготовки. Формирование базовых навыков плавания, привитие интереса к занятиям физической культурой и спортом.',
    department: 'Отделение обучения плаванию',
    accreditation: 'Государственная аккредитация отсутствует. Спортивные школы не подлежат обязательной государственной аккредитации в соответствии с частью 9 статьи 92 Федерального закона N 273-ФЗ. Образовательная деятельность осуществляется на основании лицензии.',
  },
  {
    id: 'waterpolo',
    name: 'Водное поло',
    sport: 'Водное поло',
    form: 'Очная',
    duration: '7 лет',
    age: '10–18 лет',
    count: 46,
    funding: 'Бюджет субъекта РФ',
    location: 'Бассейн СШОР «Дельфин» (ул. Королёва, 4В)',
    description: 'Программа спортивной подготовки по водному поло. Обучение технике и тактике игры, физическая подготовка, участие в соревнованиях.',
    department: 'Отделение водного поло',
    accreditation: 'Государственная аккредитация отсутствует. Спортивные школы не подлежат обязательной государственной аккредитации в соответствии с частью 9 статьи 92 Федерального закона N 273-ФЗ. Образовательная деятельность осуществляется на основании лицензии.',
  },
  {
    id: 'rowing',
    name: 'Гребля на байдарках и каноэ',
    sport: 'Гребля на байдарках и каноэ',
    form: 'Очная',
    duration: '7 лет',
    age: '10–18 лет',
    count: 34,
    funding: 'Бюджет субъекта РФ',
    location: 'Акватория реки Амур (затон РЭБ Флота)',
    description: 'Программа спортивной подготовки по гребле на байдарках и каноэ. Освоение техники гребли, физическая подготовка, участие в соревнованиях краевого и регионального уровня.',
    department: 'Отделение гребли',
    accreditation: 'Государственная аккредитация отсутствует. Спортивные школы не подлежат обязательной государственной аккредитации в соответствии с частью 9 статьи 92 Федерального закона N 273-ФЗ. Образовательная деятельность осуществляется на основании лицензии.',
  },
  {
    id: 'sailing',
    name: 'Парусный спорт',
    sport: 'Парусный спорт',
    form: 'Очная',
    duration: '7 лет',
    age: '10–18 лет',
    count: 42,
    funding: 'Бюджет субъекта РФ',
    location: 'Акватория реки Амур (затон РЭБ Флота), элинг для лодок',
    description: 'Программа спортивной подготовки по парусному спорту. Обучение управлению парусными судами, теоретические занятия, практические выходы на акваторию.',
    department: 'Отделение парусного спорта',
    accreditation: 'Государственная аккредитация отсутствует. Спортивные школы не подлежат обязательной государственной аккредитации в соответствии с частью 9 статьи 92 Федерального закона N 273-ФЗ. Образовательная деятельность осуществляется на основании лицензии.',
  },
  {
    id: 'adult-swim',
    name: 'Обучение плаванию взрослых',
    sport: 'Плавание',
    form: 'Очная',
    duration: '3–6 месяцев',
    age: '16+ лет',
    count: 0,
    funding: 'Договоры об оказании платных образовательных услуг',
    location: 'Бассейн СШОР «Дельфин» (ул. Королёва, 4В)',
    description: 'Программа обучения плаванию взрослых. Индивидуальные и групповые занятия, адаптированная методика обучения для разного уровня подготовки.',
    department: 'Отделение обучения плаванию',
    accreditation: 'Государственная аккредитация отсутствует. Дополнительные образовательные программы не подлежат обязательной государственной аккредитации.',
  },
  {
    id: 'free-swim',
    name: 'Свободное плавание',
    sport: 'Плавание',
    form: 'Очная',
    duration: 'Без установленного срока',
    age: '7+ лет',
    count: 0,
    funding: 'Договоры об оказании платных услуг',
    location: 'Бассейн СШОР «Дельфин» (ул. Королёва, 4В)',
    description: 'Услуга по свободному посещению бассейна. Не является образовательной программой, не требует систематического обучения.',
    department: 'Отделение обучения плаванию',
    accreditation: 'Не является образовательной программой. Государственная аккредитация не требуется.',
  },
];

const stages = [
  {
    stage: 'Начальная подготовка (НП)',
    duration: '2–3 года',
    age: '7–9 лет',
    goals: 'Обучение основам плавания, формирование двигательных навыков, привитие интереса к спорту',
  },
  {
    stage: 'Учебно-тренировочный этап (УТЭ)',
    duration: '5 лет',
    age: '10–15 лет',
    goals: 'Совершенствование техники, развитие физических качеств, участие в соревнованиях',
  },
  {
    stage: 'Этап совершенствования спортивного мастерства',
    duration: '3 и более лет',
    age: '15–18 лет',
    goals: 'Достижение высоких спортивных результатов, выполнение спортивных разрядов',
  },
  {
    stage: 'Этап высшего спортивного мастерства',
    duration: 'Индивидуально',
    age: '18+ лет',
    goals: 'Подготовка кандидатов в сборные команды, участие в чемпионатах России и международных соревнованиях',
  },
];

const departments = [
  {
    name: 'Отделение плавания',
    location: 'Бассейн СШОР «Дельфин», ул. Королёва, 4В',
    programs: programs.filter((p) => p.department === 'Отделение плавания'),
  },
  {
    name: 'Отделение обучения плаванию',
    location: 'Бассейн СШОР «Дельфин», ул. Королёва, 4В',
    programs: programs.filter((p) => p.department === 'Отделение обучения плаванию'),
  },
  {
    name: 'Отделение водного поло',
    location: 'Бассейн СШОР «Дельфин», ул. Королёва, 4В',
    programs: programs.filter((p) => p.department === 'Отделение водного поло'),
  },
  {
    name: 'Отделение гребли',
    location: 'Акватория реки Амур (затон РЭБ Флота)',
    programs: programs.filter((p) => p.department === 'Отделение гребли'),
  },
  {
    name: 'Отделение парусного спорта',
    location: 'Акватория реки Амур (затон РЭБ Флота), элинг для лодок',
    programs: programs.filter((p) => p.department === 'Отделение парусного спорта'),
  },
];

function ProgramCard({ program }: { program: Program }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[hsl(var(--muted))] transition-colors duration-200"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="font-display font-bold text-[hsl(var(--foreground))]">{program.name}</h3>
            <span
              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                program.funding.includes('бюджет') || program.funding.includes('Бюджет')
                  ? 'bg-[hsl(var(--secondary))]/20 text-[hsl(var(--secondary))]'
                  : 'bg-[hsl(var(--accent))]/20 text-[hsl(var(--accent))]'
              }`}
            >
              {program.funding.includes('бюджет') || program.funding.includes('Бюджет')
                ? 'Бюджет'
                : 'Платные услуги'}
            </span>
          </div>
          <div className="flex items-center gap-4 mt-1.5 text-sm text-[hsl(var(--muted-foreground))]">
            <span>{program.form}</span>
            <span>•</span>
            <span>{program.duration}</span>
            <span>•</span>
            <span>{program.age}</span>
          </div>
        </div>
        <div className="ml-3 shrink-0">
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-[hsl(var(--primary))]" />
          ) : (
            <ChevronDown className="w-5 h-5 text-[hsl(var(--muted-foreground))]" />
          )}
        </div>
      </button>

      {isOpen && (
        <div className="px-5 pb-5 border-t border-[hsl(var(--border))]">
          <div className="pt-4 space-y-3">
            <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
              {program.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[hsl(var(--muted-foreground))]">Место реализации:</span>
                  <p className="text-[hsl(var(--foreground))] font-medium">{program.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Users className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[hsl(var(--muted-foreground))]">Численность:</span>
                  <p className="text-[hsl(var(--foreground))] font-medium">
                    {program.count > 0 ? `${program.count} человек` : 'Не ограничено'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <BookOpen className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[hsl(var(--muted-foreground))]">Форма обучения:</span>
                  <p className="text-[hsl(var(--foreground))] font-medium">{program.form}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Layers className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[hsl(var(--muted-foreground))]">Уровень финансирования:</span>
                  <p className="text-[hsl(var(--foreground))] font-medium">{program.funding}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Award className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[hsl(var(--muted-foreground))]">Государственная аккредитация:</span>
                  <p className="text-[hsl(var(--foreground))] font-medium">{program.accreditation}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SvedenEducation() {
  return (
    <PageLayout
      title="Образование"
      description="Перечень образовательных программ спортивной подготовки СШОР «Дельфин»: плавание, водное поло, гребля на байдарках и каноэ, парусный спорт."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Образование' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      <Helmet>
        <title>Образование — СШОР Дельфин</title>
      </Helmet>

      {/* FGOS Link */}
      <div className="mb-6 bg-[hsl(var(--primary))]/5 rounded-[12px] p-4 border border-[hsl(var(--primary))]/20">
        <div className="flex items-center gap-3">
          <BookOpen className="w-5 h-5 text-[hsl(var(--primary))] shrink-0" />
          <p className="text-sm text-[hsl(var(--foreground))]">
            Образовательные программы реализуются в соответствии с{' '}
            <a
              href="https://docs.edu.gov.ru/document/faa142ce6a4db9ef5b6ae3c7899afe16/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[hsl(var(--primary))] font-semibold hover:underline inline-flex items-center gap-1"
            >
              ФГОС дополнительного образования детей в области физической культуры и спорта
              <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </div>
      </div>

      {/* Programs by Departments */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-[hsl(var(--primary))]" />
          Образовательные программы
        </h2>
        <div className="space-y-8">
          {departments.map((dept) => (
            <div key={dept.name}>
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-[hsl(var(--primary))]" />
                <h3 className="font-display font-bold text-lg text-[hsl(var(--foreground))]">
                  {dept.name}
                </h3>
              </div>
              <p className="text-sm text-[hsl(var(--muted-foreground))] mb-3">
                Место реализации: {dept.location}
              </p>
              <div className="space-y-3">
                {dept.programs.map((program) => (
                  <ProgramCard key={program.id} program={program} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-4">
          <div className="flex items-center gap-2 bg-[hsl(var(--secondary))]/10 rounded-[8px] px-4 py-2">
            <Users className="w-4 h-4 text-[hsl(var(--secondary))]" />
            <span className="text-sm text-[hsl(var(--secondary))] font-medium">
              1203 чел. — бюджетные программы
            </span>
          </div>
          <div className="flex items-center gap-2 bg-[hsl(var(--accent))]/10 rounded-[8px] px-4 py-2">
            <Users className="w-4 h-4 text-[hsl(var(--accent))]" />
            <span className="text-sm text-[hsl(var(--accent))] font-medium">
              77 чел. — платные образовательные программы
            </span>
          </div>
        </div>
      </section>

      {/* Training Stages */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-[hsl(var(--primary))]" />
          Этапы спортивной подготовки
        </h2>
        <p className="text-[hsl(var(--muted-foreground))] mb-4">
          В СШОР «Дельфин» реализуется многоуровневая система спортивной подготовки, включающая
          следующие этапы:
        </p>
        <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Этап
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Сроки
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Возраст
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Цели
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                {stages.map((s, i) => (
                  <tr key={i}>
                    <td className="px-4 py-4 text-[hsl(var(--foreground))] font-medium whitespace-nowrap">
                      {s.stage}
                    </td>
                    <td className="px-4 py-4 text-[hsl(var(--foreground))] font-medium whitespace-nowrap">
                      {s.duration}
                    </td>
                    <td className="px-4 py-4 text-[hsl(var(--muted-foreground))] whitespace-nowrap">
                      {s.age}
                    </td>
                    <td className="px-4 py-4 text-[hsl(var(--muted-foreground))]">{s.goals}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Implementation Conditions */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Waves className="w-5 h-5 text-[hsl(var(--primary))]" />
          Условия реализации образовательных программ
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <ul className="space-y-2.5 text-[hsl(var(--foreground))]">
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-0.5">•</span>
              Образовательные программы реализуются в очной форме
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-0.5">•</span>
              Обучение ведётся на русском языке
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-0.5">•</span>
              Образовательный процесс осуществляется в соответствии с утверждёнными учебными
              планами и календарно-тематическим планированием
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-0.5">•</span>
              Используются индивидуальные и групповые формы организации занятий
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-0.5">•</span>
              Применяются современные технические средства обучения и спортивное оборудование
            </li>
          </ul>
        </div>
      </section>

      {/* Standard Terms */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Timer className="w-5 h-5 text-[hsl(var(--primary))]" />
          Нормативные сроки освоения программ
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Этап подготовки
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Срок освоения
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Начальная подготовка (НП)
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">2–3 года</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Учебно-тренировочный этап (УТЭ)
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">5 лет</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Этап совершенствования спортивного мастерства
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    3 и более лет
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Этап высшего спортивного мастерства
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Устанавливается индивидуально
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
