import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';
import AnimatedLogo from '../components/AnimatedLogo';

interface DropdownItem {
  label: string;
  to: string;
}

interface NavItem {
  label: string;
  to?: string;
  dropdown?: DropdownItem[];
}

const navItems: NavItem[] = [
  {
    label: 'Сведения',
    to: '/sveden',
    dropdown: [
      { label: 'Основные сведения', to: '/sveden/common' },
      { label: 'Структура', to: '/sveden/structure' },
      { label: 'Документы', to: '/sveden/document' },
      { label: 'Образование', to: '/sveden/education' },
      { label: 'Руководство', to: '/sveden/leadership' },
      { label: 'Педагогический состав', to: '/sveden/employees' },
      { label: 'МТО и доступная среда', to: '/sveden/objects-ovz' },
      { label: 'Платные услуги', to: '/sveden/paid_edu' },
      { label: 'Вакантные места', to: '/sveden/vacant' },
      { label: 'Антикоррупция', to: '/anti-corruption' },
      { label: 'Антидопинг', to: '/sveden/antidoping' },
    ],
  },
  {
    label: 'Отделения и услуги',
    to: '/departments',
    dropdown: [
      { label: '—— Отделения', to: '/departments' },
      { label: 'Плавание', to: '/departments/swimming' },
      { label: 'Водное поло', to: '/departments/waterpolo' },
      { label: 'Гребля на байдарках и каноэ', to: '/departments/rowing' },
      { label: 'Парусный спорт', to: '/departments/sailing' },
      { label: '—— Услуги', to: '/services' },
      { label: 'Свободное плавание', to: '/services/free-swim' },
      { label: 'Обучение детей', to: '/services/groups' },
      { label: 'Обучение взрослых', to: '/services/adult-swim' },
      { label: 'Платные группы', to: '/services/paid' },
      { label: 'Порядок прохода', to: '/services/pass-rules' },
      { label: 'Расписание групп', to: '/schedule-commercial' },
    ],
  },
  {
    label: 'Родителям',
    to: '/parents',
    dropdown: [
      { label: 'Документы', to: '/parents/medical' },
      { label: 'Договор', to: '/parents/contract' },
      { label: 'FAQ', to: '/parents/faq' },
      { label: 'Правила', to: '/parents/rules' },
    ],
  },
  {
    label: 'Новости',
    to: '/news',
  },
  {
    label: 'Соревнования',
    to: '/competitions',
  },
  {
    label: 'Долголетие',
    to: '/longevity',
  },
  {
    label: 'Контакты',
    to: '/contacts',
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const isTransparent = isHomePage && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [mobileOpen]);

  return (
    <header
      className={`${isTransparent ? 'fixed' : 'sticky'} top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[hsl(var(--background))]/95 backdrop-blur-[20px] shadow-[0_2px_20px_rgba(15,41,55,0.08)]'
          : isHomePage
            ? 'bg-transparent'
            : 'bg-[hsl(var(--background))]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <AnimatedLogo size={52} />
            <div className="hidden sm:block">
              <div
                className={`font-display font-extrabold text-lg leading-tight transition-colors ${
                  isTransparent ? 'text-white' : 'text-[hsl(var(--foreground))]'
                }`}
              >
                ДЕЛЬФИН
              </div>
              <div
                className={`text-[10px] font-body uppercase tracking-wider transition-colors ${
                  isTransparent
                    ? 'text-white/70'
                    : 'text-[hsl(var(--muted-foreground))]'
                }`}
              >
                СШОР · Хабаровск
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
            {navItems.map((item, i) => (
              <div
                key={i}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(i)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.dropdown ? (
                  <>
                    <Link
                      to={item.to!}
                      className={`flex items-center px-3 py-2 rounded-[10px] text-sm font-medium transition-all duration-200 ${
                        location.pathname.startsWith(item.to!)
                          ? isTransparent
                            ? 'text-white bg-white/15'
                            : 'text-[hsl(var(--primary))] bg-[hsl(var(--primary))]/8'
                          : isTransparent
                            ? 'text-white/85 hover:text-white hover:bg-white/10'
                            : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] hover:bg-[hsl(var(--muted))]/60'
                      }`}
                    >
                      {item.label}
                    </Link>
                    {activeDropdown === i && (
                      <div className="absolute top-full left-0 pt-2 bg-[hsl(var(--card))] rounded-[16px] shadow-[0_8px_32px_rgba(15,41,55,0.15)] border border-[hsl(var(--border))] py-2 min-w-[260px] z-50">
                        {item.dropdown.map((sub, j) => (
                          <Link
                            key={j}
                            to={sub.to}
                            className="block px-4 py-2.5 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] hover:bg-[hsl(var(--muted))]/60 transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.to!}
                    className={`px-3 py-2 rounded-[10px] text-sm font-medium transition-all duration-200 ${
                      location.pathname === item.to
                        ? isTransparent
                          ? 'text-white bg-white/15'
                          : 'text-[hsl(var(--primary))] bg-[hsl(var(--primary))]/8'
                        : isTransparent
                          ? 'text-white/85 hover:text-white hover:bg-white/10'
                          : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] hover:bg-[hsl(var(--muted))]/60'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + Theme */}
          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle />
            <Link
              to="/enrollment"
              className="px-5 py-2.5 bg-gradient-to-r from-[#F39C12] to-[#E84C3D] text-white font-display font-bold text-sm rounded-[16px] shadow hover:shadow-lg transition-all"
            >
              Записаться
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`lg:hidden p-2 transition-colors ${
              isTransparent
                ? 'text-white hover:text-white/80'
                : 'text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))]'
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className={`lg:hidden border-t shadow-xl ${isTransparent ? 'bg-[hsl(var(--card))]/95 backdrop-blur-[20px] border-white/10' : 'bg-[hsl(var(--card))] border-[hsl(var(--border))]'}`} ref={dropdownRef}>
          <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {navItems.map((item, i) => (
              <div key={i}>
                {item.dropdown ? (
                  <>
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.to!}
                        className="flex-1 px-4 py-3 rounded-[10px] text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))]/60 hover:text-[hsl(var(--primary))] transition-colors"
                      >
                        {item.label}
                      </Link>
                      <button
                        className="p-3 text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors"
                        onClick={() => setMobileDropdown(mobileDropdown === i ? null : i)}
                        aria-label={`${item.label} подменю`}
                      >
                        <ChevronDown className={`w-4 h-4 transition-transform ${mobileDropdown === i ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                    {mobileDropdown === i && (
                      <div className="pl-4 space-y-1">
                        {item.dropdown.map((sub, j) => (
                          <Link
                            key={j}
                            to={sub.to}
                            className="block px-4 py-2.5 rounded-[8px] text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] hover:bg-[hsl(var(--muted))]/60 transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.to!}
                    className="block px-4 py-3 rounded-[10px] text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))]/60 hover:text-[hsl(var(--primary))] transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-[hsl(var(--border))] space-y-3">
              <div className="flex justify-center">
                <ThemeToggle />
              </div>
              <Link
                to="/enrollment"
                className="block text-center px-5 py-3 bg-gradient-to-r from-[#F39C12] to-[#E84C3D] text-white font-display font-bold rounded-[16px]"
              >
                Записаться
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
