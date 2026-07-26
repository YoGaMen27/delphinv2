import { Helmet } from 'react-helmet-async';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import { Link } from 'react-router-dom';
import {
  Building2,
  CalendarDays,
  Landmark,
  Award,
  Phone,
  Mail,
  Globe,
  MapPin,
  FileText,
  ShieldCheck,
  ArrowRight,
  Clock,
} from 'lucide-react';

export default function SvedenCommon() {
  return (
    <PageLayout
      title="Основные сведения"
      description="Официальные сведения о муниципальном автономном учреждении дополнительного образования «Специализированная спортивная олимпийская резервная школа «Дельфин»»"
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Основные сведения' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      <Helmet>
        <title>Основные сведения — СШОР Дельфин</title>
      </Helmet>

      {/* Full Name */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-[hsl(var(--primary))]" />
          Полное наименование
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <p className="text-[hsl(var(--foreground))] leading-relaxed">
            Муниципальное автономное учреждение дополнительного образования «Специализированная
            спортивная олимпийская резервная школа «Дельфин» (сокращенное наименование — МАУ ДО
            СШОР «Дельфин»).
          </p>
        </div>
      </section>

      {/* Creation Date */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-[hsl(var(--primary))]" />
          Дата создания
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <p className="text-[hsl(var(--foreground))] leading-relaxed">22 января 2016 года.</p>
        </div>
      </section>

      {/* Working Hours */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-[hsl(var(--primary))]" />
          Режим работы
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-[hsl(var(--border))]">
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))] w-[220px]">Понедельник — Пятница</td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">07:00 — 20:00</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Суббота</td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">07:00 — 18:00</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Воскресенье</td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Выходной</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Landmark className="w-5 h-5 text-[hsl(var(--primary))]" />
          Учредитель
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <p className="text-[hsl(var(--foreground))] leading-relaxed">
            Городской округ «Город Хабаровск» (в лице Администрации города Хабаровска).
          </p>
          <p className="text-[hsl(var(--muted-foreground))] mt-2">
            Учреждено в форме муниципального автономного учреждения дополнительного образования.
          </p>
        </div>
      </section>

      {/* License */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-[hsl(var(--primary))]" />
          Лицензия на осуществление образовательной деятельности
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <ul className="space-y-2 text-[hsl(var(--foreground))]">
            <li>
              <span className="text-[hsl(var(--muted-foreground))]">Номер лицензии:</span>{' '}
              <span className="font-medium">№ ЛО35-01286-27/00237610</span>
            </li>
            <li>
              <span className="text-[hsl(var(--muted-foreground))]">Дата выдачи:</span>{' '}
              <span className="font-medium">15 ноября 2019 года</span>
            </li>
            <li>
              <span className="text-[hsl(var(--muted-foreground))]">Лицензиат:</span>{' '}
              <span className="font-medium">МАУ ДО СШОР «Дельфин»</span>
            </li>
            <li>
              <span className="text-[hsl(var(--muted-foreground))]">Виды образовательной деятельности:</span>{' '}
              <span className="font-medium">дополнительные общеобразовательные программы в сфере физической культуры и спорта</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Contact Info */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5 text-[hsl(var(--primary))]" />
          Контактная информация
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-[hsl(var(--border))]">
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))] whitespace-nowrap w-[220px]">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[hsl(var(--primary))]" />
                      Юридический адрес
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    680000, Россия, г. Хабаровск, ул. Королёва, 4В
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))] whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[hsl(var(--primary))]" />
                      Телефон (администратор)
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">8 (4212) 36-20-64</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))] whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[hsl(var(--primary))]" />
                      Телефон (администрация)
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">8 (4212) 36-15-54</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))] whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[hsl(var(--primary))]" />
                      Электронная почта
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">delfinkhv@mail.ru</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))] whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-[hsl(var(--primary))]" />
                      Официальный сайт
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">https://delfinkhv.ru</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Branches */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[hsl(var(--primary))]" />
          Структурные подразделения и филиалы
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <p className="text-[hsl(var(--foreground))] leading-relaxed mb-3">
            Учреждение не имеет филиалов и представительств. Основная деятельность осуществляется
            по адресу: г. Хабаровск, ул. Королёва, 4В.
          </p>
          <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">Спортивные отделения функционируют на базе:</p>
          <ul className="mt-2 space-y-1.5 text-[hsl(var(--foreground))]">
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-1">•</span>
              Бассейна СШОР «Дельфин» (ул. Королёва, 4В)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-1">•</span>
              Акватории реки Амур (затон РЭБ Флота) — для занятий парусным спортом
            </li>
          </ul>
        </div>
      </section>

      {/* Founding Documents */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[hsl(var(--primary))]" />
          Учредительные документы
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <ul className="space-y-2 text-[hsl(var(--foreground))]">
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-1">•</span>
              Устав МАУ ДО СШОР «Дельфин»
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-1">•</span>
              Свидетельство о государственной регистрации (ОГРН)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[hsl(var(--primary))] mt-1">•</span>
              Свидетельство о постановке на налоговый учет (ИНН)
            </li>
          </ul>
          <p className="mt-4 text-[hsl(var(--muted-foreground))]">
            Копии учредительных документов доступны в разделе{' '}
            <Link to="/sveden/document" className="text-[hsl(var(--primary))] hover:underline font-medium">
              Документы
            </Link>
          </p>
        </div>
      </section>

      {/* Anti-corruption Link */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[hsl(var(--primary))]" />
          Антикоррупционная информация
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-6 bg-[hsl(var(--card))]">
          <p className="text-[hsl(var(--foreground))] leading-relaxed mb-4">
            Информация о мерах по противодействию коррупции в образовательной организации
            размещена в отдельном разделе.
          </p>
          <Link
            to="/sveden/anticorruption"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[hsl(var(--primary))] to-[#00A8C6] text-white font-semibold px-6 py-3 rounded-[12px] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
          >
            <ShieldCheck className="w-5 h-5" />
            Перейти в раздел «Противодействие коррупции»
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Summary Table */}
      <section>
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[hsl(var(--primary))]" />
          Сводная таблица основных сведений
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Показатель
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Значение
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Полное наименование</td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Муниципальное автономное учреждение дополнительного образования
                    «Специализированная спортивная олимпийская резервная школа «Дельфин»
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Сокращённое наименование</td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">МАУ ДО СШОР «Дельфин»</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Дата создания</td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">22.01.2016</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Учредитель</td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Городской округ «Город Хабаровск»
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Форма собственности</td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Муниципальная</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Вид образовательной организации</td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    Организация дополнительного образования
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Тип образовательной организации</td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Спортивная школа</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Наличие филиалов</td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Нет</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Наличие представительств</td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">Нет</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[hsl(var(--muted-foreground))]">Лицензия</td>
                  <td className="px-6 py-4 text-[hsl(var(--foreground))] font-medium">
                    № ЛО35-01286-27/00237610 от 15.11.2019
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
