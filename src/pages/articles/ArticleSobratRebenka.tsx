import { Link } from 'react-router-dom';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { articlesNavItems } from '@/components/pages/SidebarNav';
import {
  Backpack,
  Shirt,
  Glasses,
  Droplets,
  Footprints,
  Bath,
  Scissors,

  Clock,
  FileCheck,
  BookOpen,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';

const itemsList = [
  { icon: Shirt, text: 'Плавательный костюм или плавки — удобный, без лишних декоративных деталей, хорошо сидящий на ребенке' },
  { icon: Bath, text: 'Шапочка для плавания — обязательный атрибут в любом бассейне Хабаровска. Предпочтительно силиконовая' },
  { icon: Glasses, text: 'Очки для плавания — защищают глаза от хлорированной воды, улучшают видимость под водой' },
  { icon: Droplets, text: 'Полотенце — желательно банное, большого размера, махровое. Рекомендуется взять два' },
  { icon: Footprints, text: 'Тапочки для бассейна — резиновые или пластиковые, нескользящие' },
  { icon: Bath, text: 'Мочалка и мыло/гель для душа — для обязательного душа после бассейна' },
  { icon: Scissors, text: 'Шампунь — специальный детский или нейтральный, желательно послебассейновый' },
  { icon: Shirt, text: 'Сменное белье — чистые трусики, майка или футболка, носки, штаны или леггинсы' },
  { icon: Backpack, text: 'Пакет для мокрых вещей — несколько плотных пакетов, чтобы не замочить сухие вещи' },
  { icon: Scissors, text: 'Расческа — особенно важно для девочек с длинными волосами' },
  { icon: Droplets, text: 'Бутылочка воды — для питья после тренировки' },
];

export default function ArticleSobratRebenka() {
  return (
    <PageLayout
      title="Как собрать ребенка в бассейн: полный чек-лист"
      description="Полный чек-лист: что взять с собой в бассейн Хабаровск, какие документы нужны, как подготовить ребенка. СШОР «Дельфин» — обучение плаванию детей."
      breadcrumbs={[
        { label: 'Статьи', path: '/articles' },
        { label: 'Как собрать ребенка в бассейн' },
      ]}
      sidebar={<SidebarNav title="Статьи" items={articlesNavItems} />}
    >
      <article className="space-y-10">
        {/* Intro */}
        <p className="text-[#64748B] leading-relaxed text-lg">
          Первое посещение бассейна — важное событие для ребенка и родителей.
          Правильная подготовка поможет избежать стресса, сделает занятия
          плаванием комфортными и приятными, а также позволит ребёнку быстрее
          адаптироваться к новой среде. В этой статье мы подготовили подробный
          чек-лист для родителей, которые планируют записать ребенка на
          обучение плаванию в Хабаровске в СШОР «Дельфин».
        </p>

        {/* Что взять с собой */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Что взять с собой: полный список вещей
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <p className="text-[#64748B] mb-6">
              Перед походом в бассейн соберите специальную сумку, которую
              ребёнок сможет самостоятельно нести и в которой всё будет удобно
              организовано. Вот что обязательно понадобится:
            </p>
            <div className="space-y-4">
              {itemsList.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-start gap-3">
                    <div className="bg-[#E0F7FA] w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#005F8C]" />
                    </div>
                    <p className="text-[#64748B] text-sm leading-relaxed">{item.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 bg-[#FFF8E1] border-l-4 border-[#F39C12] p-4 rounded">
              <div className="flex items-start gap-2">
                <Lightbulb className="w-5 h-5 text-[#F39C12] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#1E293B] text-sm mb-1">
                    Практический совет
                  </p>
                  <p className="text-[#64748B] text-sm leading-relaxed">
                    Покупайте всё с запасом. Дети часто забывают, теряют или
                    ломают мелкие предметы. Положите в сумку дубликаты очков и
                    шапочки — они непременно пригодятся в нужный момент. Также
                    рекомендуем пришить на всю одежду и аксессуары бирки с
                    фамилией ребёнка — это значительно облегчает поиск
                    потерянных вещей.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Какие документы нужны */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Какие документы нужны
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <p className="text-[#64748B] mb-4">
              Для занятий в СШОР «Дельфин» потребуется пакет документов.
              Подробную информацию о медицинских справках читайте в нашей
              отдельной статье{' '}
              <Link
                to="/articles/kakie-spravki-nuzhny-dlya-basseina"
                className="text-[#005F8C] hover:underline"
              >
                Какие справки нужны для бассейна — полный гид
              </Link>
              . Основной перечень документов:
            </p>
            <ul className="space-y-2">
              {[
                'Медицинская справка по форме 083/4-89 (о допуске к занятиям физкультурой)',
                'Результаты анализа на энтеробиоз (действует 10 дней)',
                'Результаты анализа на яйцеглист (действует 10 дней)',
                'Паспорт одного из родителей (оригинал для заключения договора)',
                'Свидетельство о рождении ребенка (копия)',
                'Согласие на обработку персональных данных',
                'Договор на оказание образовательных услуг',
              ].map((doc, i) => (
                <li key={i} className="flex items-start gap-2 text-[#64748B]">
                  <FileCheck className="w-4 h-4 text-[#4CAF50] shrink-0 mt-0.5" />
                  <span className="text-sm">{doc}</span>
                </li>
              ))}
            </ul>
            <p className="text-[#64748B] text-sm mt-4">
              Все документы принимаются при первом посещении в администрации
              бассейна. Рекомендуем подготовить их заранее, чтобы не откладывать
              начало занятий.
            </p>
          </div>
        </section>

        {/* Как подготовить ребенка морально */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Как подготовить ребенка морально
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-6">
            <p className="text-[#64748B] leading-relaxed">
              Психологическая подготовка ребёнка к занятиям в бассейне не менее
              важна, чем сбор вещей. Правильный настрой поможет избежать страха,
              слёз и отказа от посещений. Вот несколько проверенных рекомендаций:
            </p>

            <div>
              <h3 className="font-semibold text-[#1E293B] mb-3 flex items-center gap-2">
                <span className="bg-[#005F8C] text-white text-xs font-bold px-2 py-1 rounded">
                  За неделю
                </span>
                до начала занятий
              </h3>
              <ul className="space-y-2 text-[#64748B] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Расскажите ребенку, что такое бассейн, как он устроен, зачем
                  нужны занятия плаванием
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Посмотрите вместе короткие видео с детскими соревнованиями по
                  плаванию или обучающими занятиями
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Прочитайте книжку о водных видах спорта или посмотрите
                  мультфильм, где герои занимаются плаванием
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#005F8C] shrink-0">•</span>
                  Сыграйте дома «в бассейн» — учите ребёнка задерживать дыхание,
                  нырять в ванне, брызгаться
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[#1E293B] mb-3 flex items-center gap-2">
                <span className="bg-[#00A8C6] text-white text-xs font-bold px-2 py-1 rounded">
                  За день
                </span>
                до тренировки
              </h3>
              <ul className="space-y-2 text-[#64748B] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#00A8C6] shrink-0">•</span>
                  Подробно объясните, что будет происходить: разминка на суше,
                  упражнения у бортика, заход в воду, работа с тренером, игры
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00A8C6] shrink-0">•</span>
                  Подчеркните, что тренер — это добрый взрослый, который поможет
                  и научит
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00A8C6] shrink-0">•</span>
                  Ответьте на все вопросы ребенка честно и спокойно, не смейтесь
                  над страхами
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00A8C6] shrink-0">•</span>
                  Объясните, что мама или папа будут рядом и обязательно заберут
                  после занятий
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[#1E293B] mb-3 flex items-center gap-2">
                <span className="bg-[#F39C12] text-[#1E293B] text-xs font-bold px-2 py-1 rounded">
                  В день
                </span>
                тренировки
              </h3>
              <ul className="space-y-2 text-[#64748B] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#F39C12] shrink-0">•</span>
                  Не торопитесь, приходите за 20–30 минут до начала
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F39C12] shrink-0">•</span>
                  Будьте сами спокойны и позитивны — дети чувствуют родительское
                  волнение
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F39C12] shrink-0">•</span>
                  Побудьте рядом во время первого занятия, если ребёнок просит
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F39C12] shrink-0">•</span>
                  После тренировки обязательно похвалите ребёнка, даже если что-то
                  не получилось
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Во сколько приходить */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Во сколько приходить
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-4">
            <p className="text-[#64748B] leading-relaxed">
              Рекомендуем приезжать в СШОР «Дельфин» за{' '}
              <strong className="text-[#1E293B]">20–30 минут</strong> до начала
              занятия. За это время можно:
            </p>
            <ul className="space-y-2">
              {[
                'Пройти регистрацию у администратора, показать документы',
                'Переодеться в раздевалке без спешки, приучая ребёнка к самостоятельности',
                'Принять обязательный душ перед входом в бассейн (это требование СанПиН)',
                'Познакомиться с тренером и другими детьми в группе',
                'Спокойно выйти к воде и провести разминку',
                'Осмотреться, привыкнуть к обстановке',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-[#64748B] text-sm">
                  <Clock className="w-4 h-4 text-[#005F8C] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="bg-[#FFF3E0] p-4 rounded-[10px]">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-[#FF9800] shrink-0 mt-0.5" />
                <p className="text-[#64748B] text-sm">
                  Опоздания на тренировку недопустимы: ребёнок пропустит важную
                  разминку, что может привести к травме; он также нарушит ход
                  группового занятия и почувствует себя неуверенно.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Правила поведения */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Правила поведения в бассейне
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <p className="text-[#64748B] mb-4">
              С полным перечнем правил ознакомьтесь на странице{' '}
              <Link
                to="/parents/rules"
                className="text-[#005F8C] hover:underline"
              >
                Правила для родителей и посетителей
              </Link>
              . Основные пункты, которые следует объяснить ребёнку до первого
              занятия:
            </p>
            <ul className="space-y-3">
              {[
                'Запрещено бегать по мокрой плитке — это опасно, можно упасть',
                'Нельзя нырять без команды тренера и в неположенном месте',
                'Нельзя есть за 1,5–2 часа до занятия (можно лёгкий перекус за час)',
                'Обязательно сообщать тренеру, если плохо себя чувствуешь',
                'После занятия обязательно принять душ с мылом',
                'Слушать тренера внимательно и выполнять все указания',
                'Не мешать другим детям на дорожке',
              ].map((rule, i) => (
                <li key={i} className="flex items-start gap-2 text-[#64748B] text-sm">
                  <BookOpen className="w-4 h-4 text-[#005F8C] shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cross-links */}
        <section className="bg-[#F1F5F9] rounded-[16px] p-6">
          <h3 className="font-display font-bold text-lg text-[#1E293B] mb-4">
            Полезные ссылки
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { to: '/parents/rules', label: 'Правила поведения в бассейне' },
              { to: '/articles/kakie-spravki-nuzhny-dlya-basseina', label: 'Какие справки нужны для бассейна' },
              { to: '/services/signup', label: 'Запись на занятия' },
              { to: '/services/groups', label: 'Группы обучения' },
              { to: '/services/schedule', label: 'Расписание занятий' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[#005F8C] hover:underline text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </section>
      </article>
    </PageLayout>
  );
}
