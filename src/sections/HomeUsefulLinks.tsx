import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Baby, HelpCircle, Phone, Shield, Calendar, Download, ExternalLink } from 'lucide-react';

const usefulLinks = [
  {
    icon: FileText,
    title: 'Документы для поступления',
    desc: 'Список необходимых справок и документов',
    to: '/parents/medical',
  },
  {
    icon: Baby,
    title: 'Как записать ребёнка',
    desc: 'Пошаговая инструкция по зачислению',
    to: '/services/groups',
  },
  {
    icon: HelpCircle,
    title: 'Частые вопросы',
    desc: 'Ответы на популярные вопросы родителей',
    to: '/parents/faq',
  },
  {
    icon: Shield,
    title: 'Правила посещения',
    desc: 'Регламент и требования безопасности',
    to: '/parents/rules',
  },
  {
    icon: Calendar,
    title: 'Расписание занятий',
    desc: 'Актуальное расписание по всем группам',
    to: '/schedule',
  },
  {
    icon: Phone,
    title: 'Связаться с нами',
    desc: 'Телефоны, email и адреса',
    to: '/contacts',
  },
];

const downloadDocs = [
  { title: 'Устав МАУ ДО СШОР «Дельфин»', size: 'PDF, 1.2 МБ' },
  { title: 'Лицензия на образовательную деятельность', size: 'PDF, 856 КБ' },
  { title: 'Правила внутреннего распорядка', size: 'PDF, 640 КБ' },
  { title: 'Договор об оказании услуг', size: 'PDF, 480 КБ' },
];

export default function HomeUsefulLinks() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-16 lg:py-20 bg-[hsl(var(--card))]" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <span className="text-[hsl(var(--primary))] text-xs uppercase tracking-wider font-bold">Навигация</span>
          <h2 className="font-display font-black text-[hsl(var(--foreground))] text-2xl lg:text-3xl mt-1">Полезные ссылки</h2>
          <p className="text-[hsl(var(--muted-foreground))] mt-3 max-w-xl mx-auto">Быстрый доступ к важной информации для родителей и спортсменов</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Links grid */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {usefulLinks.map((link, i) => {
              const Icon = link.icon;
              return (
                <Link
                  key={i}
                  to={link.to}
                  className={`flex items-start gap-4 p-5 rounded-[16px] bg-[hsl(var(--muted))] hover:bg-gradient-to-br hover:from-[hsl(var(--primary))] hover:to-[#00A8C6] group transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                  style={{ transitionDelay: `${200 + i * 100}ms`, transitionDuration: '700ms' }}
                >
                  <div className="w-10 h-10 rounded-xl bg-[hsl(var(--muted))] flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                    <Icon className="w-5 h-5 text-[hsl(var(--primary))] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-[hsl(var(--foreground))] group-hover:text-white transition-colors">
                      {link.title}
                    </h4>
                    <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1 group-hover:text-white/80 transition-colors">
                      {link.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Download docs */}
          <div className={`bg-gradient-to-br from-[#0F2937] to-[#2D5A6B] rounded-[20px] p-6 text-white ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{ transitionDelay: '400ms', transitionDuration: '700ms' }}>
            <h3 className="font-display font-bold text-lg mb-1">Документы</h3>
            <p className="text-white/60 text-sm mb-5">Часто запрашиваемые документы</p>
            <div className="space-y-3">
              {downloadDocs.map((doc, i) => (
                <button
                  key={i}
                  onClick={() => alert('Загрузка документа...')}
                  className="w-full flex items-center gap-3 p-3 rounded-[12px] bg-white/10 hover:bg-white/20 transition-colors text-left group"
                >
                  <Download className="w-4 h-4 text-[#00A8C6] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{doc.title}</p>
                    <p className="text-xs text-white/50">{doc.size}</p>
                  </div>
                </button>
              ))}
            </div>
            <Link
              to="/sveden/document"
              className="mt-5 inline-flex items-center gap-2 text-sm text-[hsl(var(--primary))] hover:text-white transition-colors"
            >
              Все документы <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
