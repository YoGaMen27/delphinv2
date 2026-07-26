import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronRight, FileText, X, ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';

const popularQueries = [
  'Как записаться на плавание',
  'Расписание тренировок',
  'Справки для бассейна',
  'Стоимость занятий',
  'Тренерский состав',
  'Соревнования 2024',
  'Свободное плавание',
  'Водное поло',
];

const allResults = [
  {
    title: 'Отделение плавания',
    description: 'Группы начальной подготовки, спортивные группы, группы Всероссийской спортивной подготовки. Профессиональные тренеры.',
    url: '/departments/swimming',
    category: 'Отделения',
  },
  {
    title: 'Как собрать ребёнка в бассейн',
    description: 'Подробный список вещей, которые понадобятся ребёнку для занятий плаванием в СШОР «Дельфин».',
    url: '/articles/kak-sobrat-rebenka-v-bassein',
    category: 'Статьи',
  },
  {
    title: 'Свободное плавание',
    description: 'Услуга свободного посещения бассейна для взрослых. Расписание, стоимость, правила посещения.',
    url: '/services/free-swim',
    category: 'Услуги',
  },
  {
    title: 'Какие справки нужны для бассейна',
    description: 'Перечень медицинских справок и документов, необходимых для занятий плаванием.',
    url: '/articles/kakie-spravki-nuzhny-dlya-basseina',
    category: 'Статьи',
  },
  {
    title: 'Контакты СШОР «Дельфин»',
    description: 'Адреса, телефоны, электронная почта и форма обратной связи спортивной школы.',
    url: '/contacts',
    category: 'Информация',
  },
  {
    title: 'Отделение водного поло',
    description: 'Набор в группы водного поло. Возраст от 8 лет. Тренировки в главном корпусе.',
    url: '/departments/waterpolo',
    category: 'Отделения',
  },
  {
    title: 'Платные группы',
    description: 'Индивидуальные и малые группы по обучению плаванию для детей и взрослых.',
    url: '/services/paid',
    category: 'Услуги',
  },
  {
    title: 'Сведения об образовательной организации',
    description: 'Основные сведения, документы, образовательные программы, педагогический состав.',
    url: '/sveden',
    category: 'Документы',
  },
];

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setSearched(true);
    }
  };

  const handlePopularClick = (q: string) => {
    setQuery(q);
    setSearched(true);
  };

  const results = searched
    ? allResults.filter(
        (r) =>
          r.title.toLowerCase().includes(query.toLowerCase()) ||
          r.description.toLowerCase().includes(query.toLowerCase()) ||
          r.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <SEO
        title="Поиск по сайту"
        description="Поиск информации на сайте СШОР «Дельфин» Хабаровск. Статьи, услуги, отделения, документы."
      />

      {/* Breadcrumbs */}
      <div className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-[#64748B] hover:text-[#005F8C] transition-colors">
              Главная
            </Link>
            <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
            <span className="text-[#1E293B]">Поиск</span>
          </nav>
        </div>
      </div>

      {/* Search Hero */}
      <div className="bg-gradient-to-br from-[#005F8C] to-[#00A8C6] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <h1 className="font-display font-black text-3xl lg:text-4xl mb-3 text-center">
            Поиск по сайту
          </h1>
          <p className="text-white/85 text-lg text-center max-w-xl mx-auto mb-8">
            Найдите информацию о занятиях, услугах, документах и новостях
          </p>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (!e.target.value.trim()) setSearched(false);
                }}
                placeholder="Что вы ищете?"
                className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white text-[#1E293B] placeholder:text-[#94A3B8] shadow-lg focus:outline-none focus:ring-2 focus:ring-white/50 text-lg"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSearched(false);
                  }}
                  className="absolute right-14 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#64748B]"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#005F8C] hover:bg-[#005F8C] text-white p-2.5 rounded-xl transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {/* Popular Queries */}
        {!searched && (
          <div className="text-center">
            <h2 className="text-lg font-semibold text-[#1E293B] mb-4">Популярные запросы</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {popularQueries.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handlePopularClick(q)}
                  className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-full text-[#1E293B] text-sm font-medium hover:border-[#005F8C] hover:text-[#005F8C] hover:shadow-md transition-all"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {searched && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-[#1E293B]">
                {results.length > 0
                  ? `Результаты по запросу «${query}»`
                  : `По запросу «${query}» ничего не найдено`}
              </h2>
              {results.length > 0 && (
                <span className="text-sm text-[#64748B]">Найдено: {results.length}</span>
              )}
            </div>

            {results.length > 0 ? (
              <div className="space-y-4">
                {results.map((r, i) => (
                  <Link
                    key={i}
                    to={r.url}
                    className="block bg-white rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-5 md:p-6 hover:shadow-xl transition-all hover:-translate-y-0.5 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#E0F7FA] flex items-center justify-center shrink-0 group-hover:bg-[#005F8C] transition-colors">
                        <FileText className="w-5 h-5 text-[#005F8C] group-hover:text-white transition-colors" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-[#005F8C] bg-[#E0F7FA] px-2 py-0.5 rounded-full">
                            {r.category}
                          </span>
                        </div>
                        <h3 className="font-semibold text-[#1E293B] group-hover:text-[#005F8C] transition-colors mb-1">
                          {r.title}
                        </h3>
                        <p className="text-sm text-[#64748B]">{r.description}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-[#94A3B8] group-hover:text-[#005F8C] transition-colors shrink-0 mt-1" />
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Search className="w-16 h-16 text-[#E2E8F0] mx-auto mb-4" />
                <p className="text-[#64748B] text-lg mb-2">Ничего не найдено</p>
                <p className="text-[#94A3B8] text-sm mb-6">
                  Попробуйте изменить запрос или воспользуйтесь популярными запросами ниже
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  {popularQueries.slice(0, 4).map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handlePopularClick(q)}
                      className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-full text-[#1E293B] text-sm font-medium hover:border-[#005F8C] hover:text-[#005F8C] transition-all"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
