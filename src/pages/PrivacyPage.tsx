import {
  Shield,
  Database,
  Target,
  Lock,
  UserCheck,
  Cookie,
  Phone,
  Mail,
  Clock,
  Settings,
  AlertTriangle,
} from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SEO from '@/components/SEO';

export default function PrivacyPage() {
  return (
    <>
      <SEO
        title="Политика конфиденциальности"
        description="Политика обработки персональных данных СШОР «Дельфин» Хабаровск. Права пользователей, использование cookies."
      />
      <PageLayout
        title="Политика конфиденциальности"
        description="Порядок обработки и защиты персональных данных на сайте СШОР «Дельфин»"
        breadcrumbs={[{ label: 'Политика конфиденциальности' }]}
      >
        {/* Общие положения */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
            <Shield className="w-6 h-6 text-[hsl(var(--primary))]" />
            Общие положения
          </h2>
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] p-6 md:p-8">
            <p className="text-[hsl(var(--foreground))] leading-relaxed mb-4">
              Настоящая Политика конфиденциальности персональных данных (далее — Политика) 
              действует в отношении всей информации, которую муниципальное автономное учреждение 
              дополнительного образования «Спортивная школа олимпийского резерва «Дельфин»» 
              (далее — СШОР «Дельфин») может получить о пользователе во время использования 
              сайта, форм обратной связи и других сервисов.
            </p>
            <p className="text-[hsl(var(--foreground))] leading-relaxed mb-4">
              Использование сайта означает безоговорочное согласие пользователя с настоящей 
              Политикой и указанными в ней условиями обработки его персональных данных. 
              В случае несогласия с этими условиями пользователь должен воздержаться от 
              использования сайта.
            </p>
            <p className="text-[hsl(var(--muted-foreground))] text-sm">
              Дата последнего обновления: 20 июня 2026 г.
            </p>
          </div>
        </section>

        {/* Какие данные собираются */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
            <Database className="w-6 h-6 text-[hsl(var(--primary))]" />
            Какие данные собираются
          </h2>
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] p-6 md:p-8">
            <p className="text-[hsl(var(--foreground))] leading-relaxed mb-4">
              В рамках работы сайта и предоставления услуг мы можем собирать следующие 
              персональные данные пользователей:
            </p>
            <ul className="space-y-3">
              {[
                'Фамилия, имя, отчество — при заполнении форм обратной связи и обращений',
                'Контактный телефон — для связи по вопросам записи и консультаций',
                'Адрес электронной почты — для отправки ответов на обращения',
                'Технические данные: IP-адрес, cookies, сведения о браузере и операционной системе',
                'Информация о посещениях сайта и действиях на нём',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--primary))] mt-2 shrink-0" />
                  <span className="text-[hsl(var(--foreground))] leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Цели обработки данных */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
            <Target className="w-6 h-6 text-[hsl(var(--accent))]" />
            Цели обработки данных
          </h2>
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] p-6 md:p-8">
            <p className="text-[hsl(var(--foreground))] leading-relaxed mb-4">
              Персональные данные пользователей обрабатываются в следующих целях:
            </p>
            <ul className="space-y-3">
              {[
                'Обработка обращений граждан и предоставление консультаций',
                'Организация записи в группы и на занятия',
                'Информирование о расписании, соревнованиях и событиях школы',
                'Улучшение работы сайта и качества предоставляемых услуг',
                'Выполнение требований законодательства РФ',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--primary))] mt-2 shrink-0" />
                  <span className="text-[hsl(var(--foreground))] leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Хранение и защита данных */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
            <Lock className="w-6 h-6 text-[hsl(var(--destructive))]" />
            Хранение и защита данных
          </h2>
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] p-6 md:p-8">
            <p className="text-[hsl(var(--foreground))] leading-relaxed mb-4">
              СШОР «Дельфин» принимает все необходимые организационные и технические меры 
              для защиты персональных данных пользователей от неправомерного доступа, 
              уничтожения, изменения, блокирования, копирования, распространения и других 
              противоправных действий.
            </p>
            <p className="text-[hsl(var(--foreground))] leading-relaxed mb-4">
              К таким мерам относятся:
            </p>
            <ul className="space-y-3">
              {[
                'Использование защищённых каналов передачи данных (HTTPS)',
                'Ограничение доступа к персональным данным уполномоченных сотрудников',
                'Регулярное обновление программного обеспечения и систем безопасности',
                'Хранение данных только на территории Российской Федерации',
                'Уничтожение данных по истечении установленных сроков хранения',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--destructive))] mt-2 shrink-0" />
                  <span className="text-[hsl(var(--foreground))] leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Права пользователей */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-[hsl(var(--primary))]" />
            Права пользователей
          </h2>
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] p-6 md:p-8">
            <p className="text-[hsl(var(--foreground))] leading-relaxed mb-4">
              В соответствии с законодательством РФ пользователь имеет право:
            </p>
            <ul className="space-y-3">
              {[
                'Получать информацию об обработке своих персональных данных',
                'Требовать уточнения, блокирования или уничтожения своих данных',
                'Отозвать согласие на обработку персональных данных',
                'Обжаловать действия или бездействие оператора в уполномоченном органе',
                'Получать ответ на запрос в течение 30 дней с момента его поступления',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--primary))] mt-2 shrink-0" />
                  <span className="text-[hsl(var(--foreground))] leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cookies */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
            <Cookie className="w-6 h-6 text-[hsl(var(--accent))]" />
            Использование cookies
          </h2>
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] p-6 md:p-8 space-y-6">
            <p className="text-[hsl(var(--foreground))] leading-relaxed">
              Сайт использует файлы cookies (куки) для улучшения работы и повышения удобства 
              использования. Cookies — это небольшие текстовые файлы, которые сохраняются 
              на устройстве пользователя при посещении сайта.
            </p>

            {/* Типы cookie */}
            <div>
              <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-3 flex items-center gap-2">
                <Settings className="w-5 h-5 text-[hsl(var(--primary))]" />
                Типы используемых cookies
              </h3>
              <ul className="space-y-3">
                {[
                  'Технические cookies — обеспечивают корректную работу сайта, сохранение выбранной темы оформления и настроек отображения',
                  'Аналитические cookies — помогают анализировать посещаемость и поведение пользователей на сайте',
                  'Функциональные cookies — сохраняют настройки и предпочтения пользователей',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[hsl(var(--accent))] mt-2 shrink-0" />
                    <span className="text-[hsl(var(--foreground))] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Конкретные cookies */}
            <div>
              <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-3 flex items-center gap-2">
                <Database className="w-5 h-5 text-[hsl(var(--primary))]" />
                Перечень используемых cookies
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-[hsl(var(--border))] rounded-xl overflow-hidden">
                  <thead>
                    <tr className="bg-[hsl(var(--muted))]">
                      <th className="text-left px-4 py-3 font-semibold text-[hsl(var(--foreground))] border-b border-[hsl(var(--border))]">
                        Наименование
                      </th>
                      <th className="text-left px-4 py-3 font-semibold text-[hsl(var(--foreground))] border-b border-[hsl(var(--border))]">
                        Тип / Назначение
                      </th>
                      <th className="text-left px-4 py-3 font-semibold text-[hsl(var(--foreground))] border-b border-[hsl(var(--border))]">
                        Срок хранения
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[hsl(var(--border))]">
                      <td className="px-4 py-3 font-mono text-xs text-[hsl(var(--primary))]">
                        delfin-cookie-consent
                      </td>
                      <td className="px-4 py-3 text-[hsl(var(--foreground))]">
                        Техническая — сохраняет согласие на использование cookie
                      </td>
                      <td className="px-4 py-3 text-[hsl(var(--foreground))]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[hsl(var(--muted-foreground))]" />
                          1 год
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-[hsl(var(--border))]">
                      <td className="px-4 py-3 font-mono text-xs text-[hsl(var(--primary))]">
                        delfin-theme
                      </td>
                      <td className="px-4 py-3 text-[hsl(var(--foreground))]">
                        Техническая — сохраняет выбранную тему оформления (светлая, тёмная, версия для слабовидящих)
                      </td>
                      <td className="px-4 py-3 text-[hsl(var(--foreground))]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[hsl(var(--muted-foreground))]" />
                          1 год
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-[hsl(var(--border))]">
                      <td className="px-4 py-3 font-mono text-xs text-[hsl(var(--primary))]">
                        _ym_uid
                      </td>
                      <td className="px-4 py-3 text-[hsl(var(--foreground))]">
                        Аналитическая — идентификатор пользователя Яндекс.Метрики
                      </td>
                      <td className="px-4 py-3 text-[hsl(var(--foreground))]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[hsl(var(--muted-foreground))]" />
                          1 год
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-[hsl(var(--border))]">
                      <td className="px-4 py-3 font-mono text-xs text-[hsl(var(--primary))]">
                        _ym_d
                      </td>
                      <td className="px-4 py-3 text-[hsl(var(--foreground))]">
                        Аналитическая — дата первого визита пользователя (Яндекс.Метрика)
                      </td>
                      <td className="px-4 py-3 text-[hsl(var(--foreground))]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[hsl(var(--muted-foreground))]" />
                          1 год
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs text-[hsl(var(--primary))]">
                        _ym_isad
                      </td>
                      <td className="px-4 py-3 text-[hsl(var(--foreground))]">
                        Аналитическая — флаг использования блокировщика рекламы (Яндекс.Метрика)
                      </td>
                      <td className="px-4 py-3 text-[hsl(var(--foreground))]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[hsl(var(--muted-foreground))]" />
                          2 дня
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Отключение cookies */}
            <div>
              <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-3 flex items-center gap-2">
                <Settings className="w-5 h-5 text-[hsl(var(--secondary))]" />
                Как отключить cookies
              </h3>
              <p className="text-[hsl(var(--foreground))] leading-relaxed mb-3">
                Пользователь может отключить использование cookies в настройках браузера. 
                Ограничение использования cookies может повлиять на работу некоторых функций сайта, 
                включая сохранение темы оформления и корректный сбор аналитики посещений.
              </p>
              <p className="text-[hsl(var(--foreground))] leading-relaxed mb-3">
                Инструкции по управлению cookies для популярных браузеров:
              </p>
              <ul className="space-y-2 mb-4">
                {[
                  {
                    label: 'Google Chrome',
                    url: 'https://support.google.com/chrome/answer/95647',
                  },
                  {
                    label: 'Mozilla Firefox',
                    url: 'https://support.mozilla.org/ru/kb/cookies-information-websites-store-on-your-computer',
                  },
                  {
                    label: 'Microsoft Edge',
                    url: 'https://support.microsoft.com/ru-ru/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09',
                  },
                  {
                    label: 'Safari (macOS)',
                    url: 'https://support.apple.com/ru-ru/guide/safari/sfri11471/mac',
                  },
                  {
                    label: 'Safari (iOS)',
                    url: 'https://support.apple.com/ru-ru/HT201265',
                  },
                  {
                    label: 'Яндекс.Браузер',
                    url: 'https://yandex.ru/support/browser/personal-data-protection/cookies.html',
                  },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[hsl(var(--secondary))] mt-2 shrink-0" />
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[hsl(var(--primary))] underline hover:no-underline transition-all"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Предупреждение */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-[hsl(var(--accent))]/10 border border-[hsl(var(--accent))]/20">
              <AlertTriangle
                className="w-5 h-5 text-[hsl(var(--accent))] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <p className="text-sm text-[hsl(var(--foreground))]">
                Обращаем внимание: отключение технических cookies может привести к 
                некорректной работе сайта (например, не будет сохраняться выбранная 
                тема оформления). Отключение аналитических cookies не влияет на 
                функциональность сайта.
              </p>
            </div>
          </div>
        </section>

        {/* Контакты для вопросов */}
        <section>
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
            <Phone className="w-6 h-6 text-[hsl(var(--primary))]" />
            Контакты для вопросов по персональным данным
          </h2>
          <div className="bg-[hsl(var(--card))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] p-6 md:p-8">
            <p className="text-[hsl(var(--foreground))] leading-relaxed mb-4">
              По всем вопросам, связанным с обработкой персональных данных, вы можете 
              связаться с нами:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[hsl(var(--primary))] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] mb-0.5">Телефон</p>
                  <p className="text-[hsl(var(--foreground))] font-medium">8 (4212) 36-20-64</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[hsl(var(--primary))] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] mb-0.5">Email</p>
                  <a
                    href="mailto:delfinkhv@mail.ru"
                    className="text-[hsl(var(--foreground))] font-medium hover:text-[hsl(var(--primary))] transition-colors"
                  >
                    delfinkhv@mail.ru
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-[hsl(var(--border))]">
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                Юридический адрес: 680000, Россия, г. Хабаровск, ул. Королёва, 4В
              </p>
              <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">
                Директор: Подгорный А.В.
              </p>
            </div>
          </div>
        </section>
      </PageLayout>
    </>
  );
}
