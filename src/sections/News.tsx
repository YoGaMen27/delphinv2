import { useState, useEffect, useRef } from 'react';
import { Upload, ChevronLeft, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface NewsItem {
  id: number;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  fullText: string;
}

const newsData: NewsItem[] = [
  {
    id: 1,
    title: 'Открытие нового сезона обучения плаванию 2025/2026',
    date: '15 сентября 2025',
    category: 'События',
    excerpt: '1 сентября СШОР «Дельфин» открыл новый учебный сезон. В этом году мы запускаем новые группы для детей от 3 лет...',
    fullText: '1 сентября СШОР «Дельфин» торжественно открыл новый учебный сезон 2025/2026. В церемонии приняли участие более 300 юных спортсменов, их родители и тренерский штаб школы.\n\nВ этом году мы запускаем новые группы для детей от 3 лет — теперь даже самые маленькие могут начать своё знакомство с водой под руководством опытных инструкторов. Также расширяется направление водного поло: открываются две дополнительные группы для мальчиков 10–12 лет и 13–14 лет.\n\nДля постоянных занимающихся подготовлена обновлённая программа тренировок с учётом современных методик спортивной подготовки. Все группы будут работать по утверждённому расписанию с сохранением индивидуального подхода к каждому ребёнку.',
  },
  {
    id: 2,
    title: 'Наши спортсмены завоевали 12 медалей на краевых соревнованиях',
    date: '8 сентября 2025',
    category: 'Достижения',
    excerpt: 'Воспитанники СШОР «Дельфин» заняли призовые места в 8 дисциплинах среди 200 участников...',
    fullText: 'С 1 по 5 сентября в Хабаровске прошли краевые соревнования по плаванию, в которых приняли участие более 200 юных спортсменов из 12 городов Хабаровского края. Воспитанники СШОР «Дельфин» продемонстрировали выдающиеся результаты, завоевав 12 медалей различного достоинства.\n\nНаши пловцы заняли призовые места в 8 дисциплинах, включая плавание вольным стилем, брасс, баттерфляй и комплексное плавание. Особенно успешно выступили спортсмены старшей группы, установив 3 новых рекорда школы.\n\nТренерский штаб выражает гордость за достижения подопечных и благодарность родителям за поддержку. Подготовка к следующим соревнованиям — первенству Дальнего Востока — уже началась.',
  },
  {
    id: 3,
    title: 'Мастер-класс от олимпийской чемпионки',
    date: '1 сентября 2025',
    category: 'Обучение',
    excerpt: '28 августа в нашей школе прошёл мастер-класс от двукратной олимпийской чемпионки...',
    fullText: '28 августа в бассейне СШОР «Дельфин» состоялся уникальный мастер-класс от двукратной олимпийской чемпионки, обладательницы мирового рекорда на дистанции 200 метров вольным стилем. Мероприятие посетили более 50 юных спортсменов школы.\n\nНа протяжении трёх часов чемпионка делилась секретами успешной спортивной карьеры, демонстрировала технику старта и поворотов, а также провела индивидуальные консультации для каждого участника. Дети получили бесценный опыт общения с олимпийской легендой и мотивацию для дальнейших тренировок.\n\nПо окончании мастер-класса все участники получили автографы и памятные сертификаты. Администрация школы выражает надежду на дальнейшее сотрудничество и планирует проведение подобных мероприятий на регулярной основе.',
  },
  {
    id: 4,
    title: 'Ремонт и модернизация бассейна завершены',
    date: '20 августа 2025',
    category: 'События',
    excerpt: 'Завершена масштабная модернизация бассейна: установлено новое оборудование...',
    fullText: 'С радостью сообщаем о завершении масштабной модернизации бассейна СШОР «Дельфин». Работы велись на протяжении двух месяцев и включали полное обновление инженерных систем и спортивного оборудования.\n\nУстановлено новейшее оборудование для очистки воды немецкого производства, которое обеспечивает идеальное качество воды в соответствии с международными стандартами FINA. Заменены стартовые тумбы на электронные, установлена современная система хронометража, обновлено освещение до светодиодного.\n\nТакже произведён косметический ремонт раздевалок и душевых — теперь занятия в нашей школе стали ещё комфортнее и безопаснее. Все тренировки возобновляются с 25 августа по обновлённому расписанию.',
  },
  {
    id: 5,
    title: 'Набор в группы водного поло',
    date: '10 августа 2025',
    category: 'Набор',
    excerpt: 'СШОР «Дельфин» объявляет набор в группы водного поло для мальчиков 10-14 лет...',
    fullText: 'СШОР «Дельфин» объявляет набор в спортивные группы по водному поло для мальчиков в возрасте от 10 до 14 лет. Набор проводится с 15 августа по 15 сентября 2025 года.\n\nВодное поло — это командный вид спорта, который развивает выносливость, силу, скорость и тактическое мышление. Наши тренеры — бывшие профессиональные игроки с многолетним опытом работы с детьми. Для начинающих предусмотрена адаптивная программа обучения базовым навыкам.\n\nДля записи необходимо пройти медицинский осмотр и посетить пробное занятие. Количество мест ограничено — в группе не более 12 человек. Звоните по телефону +7 (4212) 44-55-66 или заполняйте форму на сайте.',
  },
  {
    id: 6,
    title: 'Результаты летнего лагеря 2025',
    date: '1 августа 2025',
    category: 'Достижения',
    excerpt: 'Летний спортивный лагерь СШОР «Дельфин» завершился. 85 детей прошли двухнедельную программу...',
    fullText: 'Летний спортивный лагерь СШОР «Дельфин» 2025 года успешно завершил свою работу. В программе приняли участие 85 детей в возрасте от 7 до 14 лет, которые прошли насыщенную двухнедельную программу.\n\nРаспорядок дня включал утреннюю зарядку, два водных занятия, обучение правилам безопасности на воде, спортивные игры и творческие мастер-классы. По итогам лагеря все участники получили значительный прогресс в технике плавания, а 15 детей впервые освоили дистанцию 50 метров вольным стилем.\n\nВ финальный день прошли показательные заплывы и церемония награждения. Родители отметили не только спортивные достижения детей, но и заметные улучшения в дисциплине и самостоятельности. Следующий заезд запланирован на июнь 2026 года.',
  },
];

const categoryColors: Record<string, string> = {
  'События': 'bg-[hsl(var(--muted))] text-[hsl(var(--primary))]',
  'Достижения': 'bg-[hsl(var(--muted))] text-[hsl(var(--secondary))]',
  'Обучение': 'bg-[hsl(var(--muted))] text-[hsl(var(--accent))]',
  'Набор': 'bg-[hsl(var(--muted))] text-[hsl(var(--accent))]',
};

export default function News() {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleOpenNews = (item: NewsItem) => {
    setSelectedNews(item);
    setDialogOpen(true);
  };

  const otherNews = selectedNews
    ? newsData.filter((n) => n.id !== selectedNews.id).slice(0, 3)
    : [];

  return (
    <section
      id="news"
      ref={sectionRef}
      className="relative py-20 lg:py-28 bg-[hsl(var(--muted))]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="font-body font-bold text-xs tracking-[0.15em] uppercase text-[hsl(var(--destructive))] mb-3">
            НОВОСТИ ШКОЛЫ
          </p>
          <h2
            className="font-display font-extrabold text-[hsl(var(--foreground))] mb-3"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.2 }}
          >
            Новости
          </h2>
          <p className="font-body text-base text-[hsl(var(--muted-foreground))] max-w-[480px] mx-auto">
            Последние события школы
          </p>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsData.map((item, i) => (
            <div
              key={item.id}
              className={`bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] overflow-hidden flex flex-col transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
            >
              {/* Image Placeholder */}
              <div className="bg-gradient-to-br from-[#E1F5FE] via-[#B3E5FC] to-[#81D4FA] aspect-[16/10] flex items-center justify-center">
                <Upload className="w-10 h-10 text-[#0288D1] opacity-25" />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                {/* Meta */}
                <div className="flex items-center justify-between mb-3">
                  <span className="font-body text-xs text-[hsl(var(--muted-foreground))]">{item.date}</span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-body font-bold uppercase tracking-wider ${
                      categoryColors[item.category] || 'bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]'
                    }`}
                  >
                    {item.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-[hsl(var(--foreground))] text-sm leading-snug mb-2">
                  {item.title}
                </h3>

                {/* Excerpt */}
                <p className="font-body text-sm text-[hsl(var(--muted-foreground))] line-clamp-2 mb-4 flex-1">
                  {item.excerpt}
                </p>

                {/* Button */}
                <button
                  onClick={() => handleOpenNews(item)}
                  className="self-start font-body font-semibold text-xs text-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] underline underline-offset-2 transition-colors"
                >
                  Подробнее
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-10">
          <button className="w-9 h-9 rounded-full border border-[hsl(var(--border))] flex items-center justify-center text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))] transition-colors disabled:opacity-40">
            <ChevronLeft className="w-4 h-4" />
          </button>
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              className={`w-9 h-9 rounded-full font-body text-sm font-semibold transition-colors ${
                page === 1
                  ? 'bg-[hsl(var(--primary))] text-white'
                  : 'text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]'
              }`}
            >
              {page}
            </button>
          ))}
          <button className="w-9 h-9 rounded-full border border-[hsl(var(--border))] flex items-center justify-center text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))] transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* News Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[640px] max-h-[90vh] overflow-y-auto rounded-[16px] p-0 gap-0">
          {selectedNews && (
            <>
              {/* Dialog Image */}
              <div className="bg-gradient-to-br from-[#E1F5FE] via-[#B3E5FC] to-[#81D4FA] aspect-[16/9] flex items-center justify-center rounded-t-[16px]">
                <Upload className="w-14 h-14 text-[#0288D1] opacity-25" />
              </div>

              <div className="p-6 sm:p-8">
                <DialogHeader className="text-left mb-4">
                  {/* Meta */}
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-body text-xs text-[hsl(var(--muted-foreground))]">
                      {selectedNews.date}
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-body font-bold uppercase tracking-wider ${
                        categoryColors[selectedNews.category] || 'bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]'
                      }`}
                    >
                      {selectedNews.category}
                    </span>
                  </div>
                  <DialogTitle className="font-display font-extrabold text-[hsl(var(--foreground))] text-lg leading-snug">
                    {selectedNews.title}
                  </DialogTitle>
                </DialogHeader>

                {/* Full Text */}
                <div className="font-body text-sm text-[hsl(var(--muted-foreground))] leading-relaxed space-y-4 mb-8">
                  {selectedNews.fullText.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="text-[hsl(var(--foreground))]/80">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Other News */}
                <div>
                  <h4 className="font-display font-bold text-sm text-[hsl(var(--foreground))] mb-4">
                    Другие новости
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {otherNews.map((news) => (
                      <button
                        key={news.id}
                        onClick={() => setSelectedNews(news)}
                        className="text-left bg-[hsl(var(--muted))] rounded-[12px] p-3 hover:bg-[hsl(var(--muted))] transition-colors group"
                      >
                        <span className="font-body text-[10px] text-[hsl(var(--muted-foreground))]">
                          {news.date}
                        </span>
                        <p className="font-display font-bold text-xs text-[hsl(var(--foreground))] mt-1 line-clamp-2 group-hover:text-[hsl(var(--primary))] transition-colors">
                          {news.title}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
