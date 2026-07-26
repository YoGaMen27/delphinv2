import { Link } from 'react-router-dom';
import PageLayout from '@/components/pages/PageLayout';
import {
  Backpack,
  FileText,
  Clock,
  HeartPulse,
  Baby,
  Waves,
  Users,
  Trophy,
  CalendarDays,
  ArrowRight,
} from 'lucide-react';
import SEO from '@/components/SEO';

interface ArticleCard {
  title: string;
  description: string;
  date: string;
  path: string;
  icon: React.ElementType;
  color: string;
}

const articles: ArticleCard[] = [
  {
    title: 'Как собрать ребенка в бассейн: полный чек-лист для родителей',
    description:
      'Что взять с собой в бассейн, какие документы нужны, как подготовить ребенка морально, во сколько приходить и основные правила поведения.',
    date: '15 января 2025',
    path: '/articles/kak-sobrat-rebenka-v-bassein',
    icon: Backpack,
    color: 'bg-[#005F8C]',
  },
  {
    title: 'Какие справки нужны для бассейна: полный гид',
    description:
      'Справка 083/4-89, анализы на энтеробиоз и яйцеглист, сроки действия, где получить документы в Хабаровске.',
    date: '12 января 2025',
    path: '/articles/kakie-spravki-nuzhny-dlya-basseina',
    icon: FileText,
    color: 'bg-[#00A8C6]',
  },
  {
    title: 'В какое время лучше плавать: советы для занятых людей',
    description:
      'Утренние, дневные и вечерние сеансы — плюсы и минусы. Выходные vs будни, расписание и рекомендации по категориям.',
    date: '10 января 2025',
    path: '/articles/v-kakoe-vremya-luchshe-plavat',
    icon: Clock,
    color: 'bg-[#005F8C]',
  },
  {
    title: 'Польза плавания для здоровья: 10 научно доказанных причин',
    description:
      'Укрепление сердца, суставов, осанки, иммунитета. Сколько калорий сжигается при плавании разными стилями.',
    date: '8 января 2025',
    path: '/articles/polza-plavaniya-dlya-zdorovya',
    icon: HeartPulse,
    color: 'bg-[#00A8C6]',
  },
  {
    title: 'Плавание для детей: почему это лучший вид спорта',
    description:
      'С какого возраста начинать, развитие физических качеств, укрепление иммунитета, формирование характера и безопасность на воде.',
    date: '5 января 2025',
    path: '/articles/plavanie-dlya-detey',
    icon: Baby,
    color: 'bg-[#005F8C]',
  },
  {
    title: 'Свободное плавание: цены, расписание, правила',
    description:
      'Кто может заниматься, полное расписание, цены и абонементы, правила на дорожке и этикет в бассейне.',
    date: '3 января 2025',
    path: '/articles/svobodnoe-plavanie',
    icon: Waves,
    color: 'bg-[#00A8C6]',
  },
  {
    title: 'Как научиться плавать взрослому: с нуля до уверенного пловца',
    description:
      'Почему никогда не поздно, 4 этапа обучения, индивидуальные vs групповые занятия, расписание и советы.',
    date: '1 января 2025',
    path: '/articles/obuchenie-plavaniyu-vzroslyh',
    icon: Users,
    color: 'bg-[#005F8C]',
  },
  {
    title: 'СШОР «Дельфин»: ведущая школа плавания Хабаровска',
    description:
      'История школы с 2016 года, достижения воспитанников, тренерский состав, инфраструктура и 4 вида спорта.',
    date: '28 декабря 2024',
    path: '/articles/sshor-delfin-shkola-plavaniya',
    icon: Trophy,
    color: 'bg-[#F39C12]',
  },
];

export default function ArticlesPage() {
  return (
    <>
      <SEO
        title="Полезные статьи"
        description="Статьи о плавании, здоровье и спорте от СШОР «Дельфин» Хабаровск. Советы для родителей и спортсменов."
      />
      <PageLayout
      title="Полезные статьи"
      description="Экспертные материалы о плавании, здоровье и обучении от тренеров СШОР «Дельфин» Хабаровск."
      breadcrumbs={[{ label: 'Статьи' }]}
    >
      <div className="space-y-8">
        {/* Intro */}
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 lg:p-8">
          <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4">
            Всё о плавании в Хабаровске
          </h2>
          <p className="text-[#64748B] leading-relaxed">
            В этом разделе мы собрали полезные статьи для тех, кто интересуется
            плаванием: родителей юных спортсменов, взрослых начинающих и
            опытных пловцов. Здесь вы найдёте практические чек-листы, советы
            по подготовке к занятиям, информацию о медицинских справках и
            многое другое.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => {
            const Icon = article.icon;
            return (
              <div
                key={article.path}
                className="group bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] hover:-translate-y-1 flex flex-col"
              >
                <div className={`${article.color} p-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#64748B] mb-3">
                    <CalendarDays className="w-3.5 h-3.5" />
                    <span>{article.date}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#1E293B] mb-2 group-hover:text-[#005F8C] transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-[#64748B] text-sm leading-relaxed mb-4 flex-1">
                    {article.description}
                  </p>
                  <Link
                    to={article.path}
                    className="inline-flex items-center gap-1 text-[#005F8C] font-medium text-sm hover:gap-2 transition-all"
                  >
                    Читать статью
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PageLayout>
    </>
  );
}
