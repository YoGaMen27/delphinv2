import { Link } from 'react-router-dom';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { articlesNavItems } from '@/components/pages/SidebarNav';
import {
  FileCheck,
  FlaskConical,

  MapPin,
  HelpCircle,
  AlertTriangle,

  ShieldCheck,
  ClipboardList,
} from 'lucide-react';

const spravkaChecks = [
  { indicator: 'Общее состояние', check: 'Отсутствие острых инфекционных заболеваний', why: 'Не допустить заражение других' },
  { indicator: 'Кожные покровы', check: 'Отсутствие грибковых поражений, чесотки', why: 'Грибок передаётся через воду' },
  { indicator: 'Дыхательная система', check: 'Отсутствие обострений хронических заболеваний', why: 'Безопасность при физической нагрузке' },
  { indicator: 'Сердечно-сосудистая', check: 'Пригодность к физическим нагрузкам', why: 'Предупреждение серьёзных инцидентов' },
  { indicator: 'Неврологический статус', check: 'Отсутствие противопоказаний', why: 'Безопасность ребёнка в воде' },
  { indicator: 'Органы зрения и слуха', check: 'Общий осмотр', why: 'Комфорт и безопасность на занятиях' },
];

const srokiTable = [
  { doc: 'Справка 083/4-89', srok: '6 месяцев (дети), 12 месяцев (взрослые)', komu: 'Всем', gde: 'Поликлиника, частные медцентры' },
  { doc: 'Анализ на энтеробиоз', srok: '10 дней', komu: 'Всем детям до 18 лет', gde: 'Любая поликлиника, платные лаборатории' },
  { doc: 'Анализ на яйцеглист', srok: '10 дней', komu: 'Всем детям до 18 лет', gde: 'Любая поликлиника, платные лаборатории' },
  { doc: 'Согласие на обработку ПД', srok: 'Бессрочно (до отзыва)', komu: 'Всем', gde: 'Выдаётся в СШОР «Дельфин»' },
  { doc: 'Договор на оказание услуг', srok: 'На весь период обучения', komu: 'Всем', gde: 'Заключается в СШОР «Дельфин»' },
];

export default function ArticleSpravki() {
  return (
    <PageLayout
      title="Какие справки нужны для бассейна: полный гид"
      description="Полный список медицинских справок для бассейна Хабаровск: форма 083/4-89, анализы, сроки действия. Где получить документы в Хабаровске."
      breadcrumbs={[
        { label: 'Статьи', path: '/articles' },
        { label: 'Какие справки нужны' },
      ]}
      sidebar={<SidebarNav title="Статьи" items={articlesNavItems} />}
    >
      <article className="space-y-10">
        {/* Intro */}
        <p className="text-[#64748B] leading-relaxed text-lg">
          Посещение бассейна в Хабаровске, как и в любом другом городе России,
          требует наличия определённого пакета медицинских документов. Это не
          просто формальность — такие требования установлены санитарными
          правилами и нормами (СанПиН) для защиты здоровья всех посетителей. В
          этой статье подробно разберём, какие справки нужны для занятий
          плаванием в СШОР «Дельфин».
        </p>

        {/* Справка 083/4-89 */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Справка по форме 083/4-89
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-4">
            <p className="text-[#64748B] leading-relaxed">
              Основной документ, необходимый для допуска к занятиям в бассейне,
              — медицинская справка по форме <strong className="text-[#1E293B]">083/4-89</strong>.
              Она подтверждает, что ребёнок (или взрослый) может заниматься
              физической культурой и спортом в бассейне, и у него отсутствуют
              противопоказания.
            </p>

            <h3 className="font-semibold text-[#1E293B]">
              Что именно проверяет врач при выдаче справки:
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-4 font-semibold text-[#1E293B]">Показатель</th>
                    <th className="text-left py-3 px-4 font-semibold text-[#1E293B]">Что проверяется</th>
                    <th className="text-left py-3 px-4 font-semibold text-[#1E293B]">Почему это важно</th>
                  </tr>
                </thead>
                <tbody>
                  {spravkaChecks.map((row, i) => (
                    <tr key={i} className="border-b border-[#F0F4F8] last:border-b-0">
                      <td className="py-3 px-4 text-[#1E293B] font-medium">{row.indicator}</td>
                      <td className="py-3 px-4 text-[#64748B]">{row.check}</td>
                      <td className="py-3 px-4 text-[#64748B]">{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-start gap-2 bg-[#E0F7FA] p-4 rounded-[10px]">
              <FileCheck className="w-5 h-5 text-[#005F8C] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#1E293B] text-sm">
                  Срок действия справки
                </p>
                <p className="text-[#64748B] text-sm">
                  <strong>6 месяцев</strong> для детей до 18 лет,{' '}
                  <strong>12 месяцев</strong> для взрослых.
                </p>
              </div>
            </div>

            <p className="text-[#64748B] text-sm leading-relaxed">
              Справку выдаёт педиатр (для детей) или терапевт (для взрослых).
              Перед посещением врача возьмите с собой паспорт, медицинский
              полис ОМС и иногда требуется фотография ребёнка 3×4 (уточняйте в
              конкретной поликлинике).
            </p>
          </div>
        </section>

        {/* Анализы */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Анализы на энтеробиоз и яйцеглист
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-6">
            <p className="text-[#64748B] leading-relaxed">
              Помимо справки 083/4-89, для посещения бассейна в Хабаровске
              обязательно предоставление результатов лабораторных анализов. Это
              требование обусловлено высокой заразностью гельминтозов в детских
              коллективах.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#F1F5F9] rounded-[12px] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <FlaskConical className="w-5 h-5 text-[#005F8C]" />
                  <h3 className="font-semibold text-[#1E293B]">
                    Анализ на энтеробиоз (соскоб)
                  </h3>
                </div>
                <ul className="space-y-2 text-[#64748B] text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#005F8C] shrink-0">•</span>
                    Действует <strong>10 календарных дней</strong>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#005F8C] shrink-0">•</span>
                    Сдаётся утром, натощак, до водных процедур и дефекации
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#005F8C] shrink-0">•</span>
                    Результат готов в течение 1–2 рабочих дней
                  </li>
                </ul>
              </div>

              <div className="bg-[#F1F5F9] rounded-[12px] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <FlaskConical className="w-5 h-5 text-[#00A8C6]" />
                  <h3 className="font-semibold text-[#1E293B]">
                    Анализ на яйцеглист (копрограмма)
                  </h3>
                </div>
                <ul className="space-y-2 text-[#64748B] text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#00A8C6] shrink-0">•</span>
                    Действует <strong>10 календарных дней</strong>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#00A8C6] shrink-0">•</span>
                    Сдаётся натощак
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#00A8C6] shrink-0">•</span>
                    Результат готов в течение 1–3 рабочих дней
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-[#FFF3E0] p-4 rounded-[10px]">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-[#FF9800] shrink-0 mt-0.5" />
                <p className="text-[#64748B] text-sm">
                  <strong className="text-[#1E293B]">Важное предупреждение:</strong>{' '}
                  анализы должны быть действительными на момент каждого
                  посещения бассейна. Администратор имеет право не допустить
                  ребёнка без свежих анализов.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Сводная таблица */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Сроки действия справок: сводная таблица
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-4 font-semibold text-[#1E293B]">Документ</th>
                    <th className="text-left py-3 px-4 font-semibold text-[#1E293B]">Срок действия</th>
                    <th className="text-left py-3 px-4 font-semibold text-[#1E293B]">Кому нужен</th>
                    <th className="text-left py-3 px-4 font-semibold text-[#1E293B]">Где получить</th>
                  </tr>
                </thead>
                <tbody>
                  {srokiTable.map((row, i) => (
                    <tr key={i} className="border-b border-[#F0F4F8] last:border-b-0">
                      <td className="py-3 px-4 text-[#1E293B] font-medium">{row.doc}</td>
                      <td className="py-3 px-4 text-[#005F8C]">{row.srok}</td>
                      <td className="py-3 px-4 text-[#64748B]">{row.komu}</td>
                      <td className="py-3 px-4 text-[#64748B]">{row.gde}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Где получить в Хабаровске */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Где получить справки в Хабаровске
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
              <h3 className="font-semibold text-[#1E293B] mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#4CAF50]" />
                Бесплатно (по полису ОМС)
              </h3>
              <ul className="space-y-2 text-[#64748B] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] shrink-0">•</span>
                  Детская поликлиника по месту прикрепления (для детей)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] shrink-0">•</span>
                  Взрослая поликлиника по месту прикрепления (для взрослых)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] shrink-0">•</span>
                  Необходимо заранее записаться через регистратуру или портал
                  госуслуг
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CAF50] shrink-0">•</span>
                  Время ожидания приёма — от нескольких дней до 2 недель
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
              <h3 className="font-semibold text-[#1E293B] mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#005F8C]" />
                Платно (частные медицинские центры)
              </h3>
              <ul className="space-y-2 text-[#64748B] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Медицинские центры в районах Железнодорожный, Центральный,
                  Кировский, Индустриальный
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Стоимость комплексной справки 083/4-89 — от 800 до 2500 руб.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Анализы — от 300 до 800 руб. каждый
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Преимущества: быстрее, без очередей, в удобное время
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Согласие и договор */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Другие необходимые документы
          </h2>
          <div className="space-y-4">
            <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 flex gap-4">
              <div className="bg-[#005F8C] w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-[#1E293B] mb-2">
                  Согласие на обработку персональных данных
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  При первом посещении один из родителей подписывает согласие
                  на обработку персональных данных ребёнка. Документ выдаётся
                  на месте, заполняется непосредственно в администрации
                  бассейна. Для подписания возьмите паспорт.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 flex gap-4">
              <div className="bg-[#00A8C6] w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0">
                <ClipboardList className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-[#1E293B] mb-2">
                  Договор на оказание услуг
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  После предоставления всех медицинских документов заключается
                  договор на оказание платных образовательных услуг. Договор
                  подписывается в двух экземплярах — один остаётся у родителя.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Частые вопросы */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Частые вопросы родителей
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-6">
            <div>
              <h3 className="font-semibold text-[#1E293B] mb-2 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#005F8C]" />
                Можно ли начать занятия без справки?
              </h3>
              <p className="text-[#64748B] text-sm leading-relaxed">
                Нет. Допуск к занятиям в бассейне возможен только при наличии
                полного пакета документов. Это требование СанПиН и правила
                безопасности для всех посетителей. Исключений не делается.
              </p>
            </div>
            <div className="border-t border-[#F0F4F8] pt-6">
              <h3 className="font-semibold text-[#1E293B] mb-2 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#005F8C]" />
                Что делать, если анализы просрочились?
              </h3>
              <p className="text-[#64748B] text-sm leading-relaxed">
                Нужно сдать свежие анализы. За 2–3 дня до окончания срока
                действия планируйте повторное обследование, чтобы не прерывать
                посещение занятий.
              </p>
            </div>
            <div className="border-t border-[#F0F4F8] pt-6">
              <h3 className="font-semibold text-[#1E293B] mb-2 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#005F8C]" />
                Подходят ли справки из другого города?
              </h3>
              <p className="text-[#64748B] text-sm leading-relaxed">
                Да, если справка оформлена по форме 083/4-89 и действительна на
                момент подачи. Анализы принимаются из любой лицензированной
                лаборатории независимо от города.
              </p>
            </div>
            <div className="border-t border-[#F0F4F8] pt-6">
              <h3 className="font-semibold text-[#1E293B] mb-2 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#005F8C]" />
                Нужны ли анализы взрослым?
              </h3>
              <p className="text-[#64748B] text-sm leading-relaxed">
                Взрослым посетителям для свободного плавания анализы на
                энтеробиоз и яйцеглист не требуются. Необходима только справка
                083/4-89.
              </p>
            </div>
          </div>
        </section>

        {/* Cross-links */}
        <section className="bg-[#F1F5F9] rounded-[16px] p-6">
          <h3 className="font-display font-bold text-lg text-[#1E293B] mb-4">
            Полезные ссылки
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { to: '/parents/medical', label: 'Необходимые документы' },
              { to: '/parents/contract', label: 'Договор об оказании услуг' },
              { to: '/parents/personal-data', label: 'Согласие на обработку ПДн' },
              { to: '/articles/kak-sobrat-rebenka-v-bassein', label: 'Как собрать ребенка в бассейн' },
              { to: '/services/signup', label: 'Запись на занятия' },
            ].map((link) => (
              <Link key={link.to} to={link.to} className="text-[#005F8C] hover:underline text-sm">
                {link.label}
              </Link>
            ))}
          </div>
        </section>
      </article>
    </PageLayout>
  );
}
