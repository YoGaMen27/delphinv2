import { Link } from 'react-router-dom';
import { Calendar, Tag, ArrowRight } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';

interface NewsItem {
  id: number;
  title: string;
  date: string;
  category: string;
  description: string;
  slug: string;
}

const newsData: NewsItem[] = [
  {
    id: 1,
    title: 'Алине Церегородцевой присвоено звание Мастер спорта России',
    date: '10 апреля 2024',
    category: 'Достижения',
    description: 'Поздравляем Алину Церегородцеву с присвоением почётного спортивного звания «Мастер спорта России» по плаванию. Этого результата спортсменка добилась благодаря упорным тренировкам и победам на всероссийских соревнованиях.',
    slug: 'master-sporta-alina-tseregorodtseva',
  },
  {
    id: 2,
    title: 'Открытие нового учебного сезона 2025/2026',
    date: '1 сентября 2025',
    category: 'События',
    description: '1 сентября СШОР «Дельфин» торжественно открыл новый учебный сезон. Традиционное построение спортсменов, поздравления от директора и тренеров, а также первые тренировки после летнего перерыва.',
    slug: 'novyy-uchebnyy-sezon-2025-2026',
  },
  {
    id: 3,
    title: 'IX Российско-Китайские молодёжные игры',
    date: '15 августа 2025',
    category: 'Соревнования',
    description: 'Воспитанница школы Анастасия Котельникова завоевала серебряную медаль в плавании на IX Российско-Китайских молодёжных играх. Соревнования прошли на высоком организационном уровне.',
    slug: 'rossiysko-kitayskie-igry-2025',
  },
  {
    id: 4,
    title: 'Набор в группы начального обучения плаванию',
    date: '20 августа 2025',
    category: 'Набор',
    description: 'Объявляется набор детей в группы начального обучения плаванию. Возраст — от 7 лет. Обучение проводится в группах по 8–10 человек под руководством опытных тренеров. Запись по телефону или через форму на сайте.',
    slug: 'nabor-gruppy-nachalnogo-obucheniya',
  },
  {
    id: 5,
    title: 'Кубок памяти В.Б. Степина по водному поло',
    date: '5 октября 2025',
    category: 'Соревнования',
    description: 'Традиционный турнир памяти основателя школы водного поло в Хабаровске В.Б. Степина собрал команды со всего Дальнего Востока. Соревнования прошли в бассейне СШОР «Дельфин».',
    slug: 'kubok-stepina-vodnoe-polo',
  },
  {
    id: 6,
    title: 'Модернизация бассейна',
    date: '12 июля 2025',
    category: 'События',
    description: 'Завершена очередная программа модернизации спортивного бассейна. Обновлены стартовые тумбочки, система хронометража и фильтрационное оборудование. Теперь тренировочный процесс стал ещё комфортнее.',
    slug: 'modernizaciya-basseyna',
  },
  {
    id: 7,
    title: 'Участие в краевых соревнованиях «Амурские тигрята»',
    date: '18 ноября 2025',
    category: 'Соревнования',
    description: 'Спортсмены СШОР «Дельфин» приняли участие в краевых соревнованиях по плаванию «Амурские тигрята». Наши пловцы завоевали 12 медалей различного достоинства.',
    slug: 'amurskie-tigryata-2025',
  },
  {
    id: 8,
    title: 'Семинар для тренеров Дальнего Востока',
    date: '25 сентября 2025',
    category: 'Обучение',
    description: 'На базе школы прошёл региональный семинар для тренеров-преподавателей по водным видам спорта. В программе — мастер-классы, обмен опытом и методические занятия.',
    slug: 'seminar-trenerov-dv-2025',
  },
];

const categoryColors: Record<string, string> = {
  'Достижения': 'bg-[#F39C12] text-[#1E293B] hover:bg-[#F39C12]/90',
  'События': 'bg-[#005F8C] text-white hover:bg-[#005F8C]/90',
  'Соревнования': 'bg-[#00A8C6] text-white hover:bg-[#00A8C6]/90',
  'Набор': 'bg-[#E84C3D] text-white hover:bg-[#E84C3D]/90',
  'Обучение': 'bg-[#64748B] text-white hover:bg-[#64748B]/90',
};

export default function NewsPage() {
  return (
    <>
      <SEO
        title="Новости"
        description="Последние новости, события и достижения СШОР «Дельфин» Хабаровск. Соревнования, набор, мероприятия."
      />
      <PageLayout
      title="Новости"
      description="Последние события, достижения и объявления СШОР «Дельфин»"
      breadcrumbs={[{ label: 'Новости' }]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsData.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] overflow-hidden hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] transition-shadow duration-300 flex flex-col"
          >
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center gap-1.5 text-[#64748B] text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{item.date}</span>
                </div>
                <Badge className={categoryColors[item.category] || 'bg-[#E2E8F0] text-[#1E293B]'}>
                  <Tag className="w-3 h-3" />
                  {item.category}
                </Badge>
              </div>

              <h2 className="text-lg font-bold text-[#1E293B] mb-3 leading-snug">
                {item.title}
              </h2>

              <p className="text-[#64748B] text-sm leading-relaxed mb-4 flex-1">
                {item.description}
              </p>

              <Link to={`/news/${item.slug}`} className="mt-auto">
                <Button
                  variant="outline"
                  className="w-full border-[#005F8C] text-[#005F8C] hover:bg-[#005F8C] hover:text-white transition-all"
                >
                  Подробнее
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </PageLayout>
    </>
  );
}
