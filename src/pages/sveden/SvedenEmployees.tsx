import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  GraduationCap,
  Briefcase,
  Award,
  Star,
  BookOpen,
  TrendingUp,
  ChevronDown,
  ChevronUp,
  Clock,
  FileCheck,
} from 'lucide-react';

function getInitials(fullName: string): string {
  const parts = fullName.split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return fullName.slice(0, 2).toUpperCase();
}

function Avatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' | 'lg' }) {
  const initials = getInitials(name);
  const sizeClasses = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-16 h-16 text-lg',
    lg: 'w-20 h-20 text-xl',
  };
  return (
    <div
      className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-[hsl(var(--primary))] to-[#00A8C6] flex items-center justify-center text-white font-display font-bold shrink-0`}
    >
      {initials}
    </div>
  );
}

interface Teacher {
  name: string;
  position: string;
  courses: string;
  education: string;
  experience: number;
  category?: string;
  degree: string;
  title: string;
  qualification: string[];
  retraining: string;
}

const teachers: Teacher[] = [
  {
    name: 'Бережанский Михаил Владимирович',
    position: 'Старший тренер-преподаватель',
    courses: 'Плавание спортивное',
    education: 'Высшее',
    experience: 15,
    category: 'Высшая',
    degree: 'нет',
    title: 'нет',
    qualification: [
      'Антидопинговое обучение (2025)',
      'Методика спортивной подготовки (2024)',
      'Повышение квалификации тренеров (2023)',
    ],
    retraining: 'Спортивная подготовка и образование в сфере физической культуры',
  },
  {
    name: 'Кашуба Елена Васильевна',
    position: 'Тренер-преподаватель',
    courses: 'Обучение плаванию',
    education: 'Высшее',
    experience: 12,
    category: 'Высшая',
    degree: 'нет',
    title: 'нет',
    qualification: [
      'Антидопинговое обучение (2025)',
      'Методика обучения плаванию (2024)',
      'Повышение квалификации тренеров (2023)',
    ],
    retraining: 'Спортивная подготовка и образование в сфере физической культуры',
  },
  {
    name: 'Малых Елена Витальевна',
    position: 'Тренер-преподаватель',
    courses: 'Обучение плаванию / Спортивное плавание',
    education: 'Высшее',
    experience: 18,
    category: 'Высшая',
    degree: 'нет',
    title: 'нет',
    qualification: [
      'Антидопинговое обучение (2025)',
      'Методика спортивной подготовки (2024)',
      'Повышение квалификации тренеров (2023)',
    ],
    retraining: 'Спортивная подготовка и образование в сфере физической культуры',
  },
  {
    name: 'Калашникова Анна Юрьевна',
    position: 'Тренер-преподаватель',
    courses: 'Обучение плаванию / Спортивное плавание',
    education: 'Высшее',
    experience: 10,
    category: 'Высшая',
    degree: 'нет',
    title: 'нет',
    qualification: [
      'Антидопинговое обучение (2025)',
      'Методика обучения плаванию (2024)',
      'Повышение квалификации тренеров (2023)',
    ],
    retraining: 'Спортивная подготовка и образование в сфере физической культуры',
  },
  {
    name: 'Вергулес Инна Петровна',
    position: 'Тренер-преподаватель',
    courses: 'Обучение плаванию',
    education: 'Высшее',
    experience: 14,
    category: 'Высшая',
    degree: 'нет',
    title: 'нет',
    qualification: [
      'Антидопинговое обучение (2025)',
      'Методика обучения плаванию (2024)',
      'Повышение квалификации тренеров (2023)',
    ],
    retraining: 'Спортивная подготовка и образование в сфере физической культуры',
  },
  {
    name: 'Яблонская Фаина Геннадьевна',
    position: 'Тренер-преподаватель',
    courses: 'Обучение плаванию',
    education: 'Высшее',
    experience: 20,
    category: 'Высшая',
    degree: 'нет',
    title: 'нет',
    qualification: [
      'Антидопинговое обучение (2025)',
      'Методика обучения плаванию (2024)',
      'Повышение квалификации тренеров (2023)',
    ],
    retraining: 'Спортивная подготовка и образование в сфере физической культуры',
  },
  {
    name: 'Литвинчук Арина Александровна',
    position: 'Тренер-преподаватель',
    courses: 'Обучение плаванию',
    education: 'Высшее',
    experience: 8,
    category: 'Первая',
    degree: 'нет',
    title: 'нет',
    qualification: [
      'Антидопинговое обучение (2025)',
      'Методика обучения плаванию (2024)',
      'Повышение квалификации тренеров (2023)',
    ],
    retraining: 'Спортивная подготовка и образование в сфере физической культуры',
  },
  {
    name: 'Бережанская Ангелина Андреевна',
    position: 'Тренер-преподаватель',
    courses: 'Обучение плаванию',
    education: 'Высшее',
    experience: 6,
    category: 'Первая',
    degree: 'нет',
    title: 'нет',
    qualification: [
      'Антидопинговое обучение (2025)',
      'Методика обучения плаванию (2024)',
      'Повышение квалификации тренеров (2023)',
    ],
    retraining: 'Спортивная подготовка и образование в сфере физической культуры',
  },
];

function TeacherCard({ teacher }: { teacher: Teacher }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))] hover:shadow-[0_4px_16px_rgba(26,58,74,0.08)] transition-shadow duration-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 flex items-center gap-4 text-left hover:bg-[hsl(var(--muted))] transition-colors duration-200"
      >
        <Avatar name={teacher.name} size="md" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-display font-bold text-[hsl(var(--foreground))]">{teacher.name}</h3>
            {teacher.category && (
              <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-[hsl(var(--primary))]/10 text-[hsl(var(--primary))]">
                {teacher.category} категория
              </span>
            )}
          </div>
          <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">{teacher.position}</p>
          <div className="flex items-center gap-3 mt-1.5 text-sm text-[hsl(var(--muted-foreground))]">
            <span className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              {teacher.courses}
            </span>
          </div>
        </div>
        <div className="ml-2 shrink-0">
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-[hsl(var(--primary))]" />
          ) : (
            <ChevronDown className="w-5 h-5 text-[hsl(var(--muted-foreground))]" />
          )}
        </div>
      </button>

      {isOpen && (
        <div className="px-5 pb-5 border-t border-[hsl(var(--border))]">
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <GraduationCap className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-[hsl(var(--muted-foreground))] uppercase tracking-wide">Образование</p>
                <p className="text-sm text-[hsl(var(--foreground))] font-medium">{teacher.education}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-[hsl(var(--muted-foreground))] uppercase tracking-wide">Стаж работы</p>
                <p className="text-sm text-[hsl(var(--foreground))] font-medium">{teacher.experience} лет</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-[hsl(var(--muted-foreground))] uppercase tracking-wide">Преподаваемые курсы</p>
                <p className="text-sm text-[hsl(var(--foreground))] font-medium">{teacher.courses}</p>
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-start gap-3">
            <Briefcase className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-[hsl(var(--muted-foreground))] uppercase tracking-wide">Должность</p>
              <p className="text-sm text-[hsl(var(--foreground))] font-medium">{teacher.position}</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-[hsl(var(--muted-foreground))] uppercase tracking-wide">Учёная степень</p>
                <p className="text-sm text-[hsl(var(--foreground))] font-medium">{teacher.degree}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Star className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-[hsl(var(--muted-foreground))] uppercase tracking-wide">Учёное звание</p>
                <p className="text-sm text-[hsl(var(--foreground))] font-medium">{teacher.title}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 sm:col-span-2">
              <TrendingUp className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-[hsl(var(--muted-foreground))] uppercase tracking-wide">Повышение квалификации (за последние 3 года)</p>
                <ul className="mt-1 space-y-1">
                  {teacher.qualification.map((q, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-[hsl(var(--foreground))] font-medium">
                      <FileCheck className="w-3.5 h-3.5 text-[hsl(var(--primary))] shrink-0" />
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex items-start gap-3 sm:col-span-2">
              <BookOpen className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-[hsl(var(--muted-foreground))] uppercase tracking-wide">Профессиональная переподготовка</p>
                <p className="text-sm text-[hsl(var(--foreground))] font-medium">{teacher.retraining}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SvedenEmployees() {
  return (
    <PageLayout
      title="Педагогический состав"
      description="Тренеры-преподаватели МАУ ДО СШОР «Дельфин» — квалифицированные специалисты в области спортивной подготовки и обучения плаванию."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Педагогический состав' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      <Helmet>
        <title>Педагогический состав — СШОР Дельфин</title>
      </Helmet>

      {/* Teachers */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Star className="w-5 h-5 text-[hsl(var(--primary))]" />
          Тренеры-преподаватели
        </h2>
        <p className="text-[hsl(var(--muted-foreground))] mb-4">
          Педагогический состав СШОР «Дельфин» — квалифицированные специалисты с высшим образованием
          и многолетним опытом работы в области спортивной подготовки и обучения плаванию.
        </p>
        <div className="space-y-3">
          {teachers.map((teacher) => (
            <TeacherCard key={teacher.name} teacher={teacher} />
          ))}
        </div>
      </section>

      {/* Qualification Requirements */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-[hsl(var(--primary))]" />
          Квалификационные требования
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <p className="text-[hsl(var(--muted-foreground))] mb-3">
            Все тренеры-преподаватели СШОР «Дельфин» соответствуют квалификационным требованиям,
            установленным для педагогических работников организаций дополнительного образования:
          </p>
          <ul className="space-y-2 text-[hsl(var(--foreground))]">
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-0.5">•</span>
              Наличие высшего или среднего профессионального образования по профилю деятельности
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-0.5">•</span>
              Наличие квалификационной категории (присваивается на конкурсной основе)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-0.5">•</span>
              Прохождение повышения квалификации не реже одного раза в три года
            </li>
          </ul>
        </div>
      </section>

      {/* Professional Development */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-[hsl(var(--primary))]" />
          Повышение квалификации
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <p className="text-[hsl(var(--muted-foreground))] mb-3">
            Педагогические работники СШОР «Дельфин» регулярно проходят курсы повышения квалификации
            в области:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[hsl(var(--foreground))]">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--primary))]" />
              Современных методик спортивной тренировки
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--primary))]" />
              Психологии спортивной деятельности
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--primary))]" />
              Методики обучения плаванию различным категориям населения
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--primary))]" />
              Организации спортивно-массовой работы
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--primary))]" />
              Оказания первой помощи на водных объектах
            </li>
          </ul>
        </div>
      </section>
    </PageLayout>
  );
}
