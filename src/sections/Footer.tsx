import { Link } from 'react-router-dom';
import FooterBubbles from '@/components/canvas/FooterBubbles';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const navLinks = [
  { label: 'О школе', to: '/sveden/common' },
  { label: 'Отделения', to: '/departments' },
  { label: 'Услуги', to: '/services' },
  { label: 'Родителям', to: '/parents' },
  { label: 'Новости', to: '/news' },
  { label: 'Контакты', to: '/contacts' },
  { label: 'Онлайн-запись', to: '/enrollment' },
];

const infoLinks = [
  { label: 'Хабаровское долголетие', to: '/longevity' },
  { label: 'Меры поддержки СВО', to: '/svo-support' },
  { label: 'Охрана труда', to: '/labor-protection' },
  { label: 'Антикоррупция', to: '/anti-corruption' },
];

const svedenLinks = [
  { label: 'Основные сведения', to: '/sveden/common' },
  { label: 'Документы', to: '/sveden/document' },
  { label: 'Руководство', to: '/sveden/leadership' },
  { label: 'Педагогический состав', to: '/sveden/employees' },
  { label: 'Образование', to: '/sveden/education' },
  { label: 'МТО и доступная среда', to: '/sveden/objects-ovz' },
  { label: 'Платные услуги', to: '/sveden/paid_edu' },
  { label: 'Вакантные места', to: '/sveden/vacant' },
];

const programLinks = [
  { label: 'Плавание', to: '/departments/swimming' },
  { label: 'Водное поло', to: '/departments/waterpolo' },
  { label: 'Гребля на байдарках и каноэ', to: '/departments/rowing' },
  { label: 'Парусный спорт', to: '/departments/sailing' },
];

const socialLinks = [
  {
    label: 'VK',
    href: 'https://vk.com',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.525-2.05-1.714-1.033-1.01-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.136.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4 8.57 4 8.196c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.678.864 2.49 2.303 4.675 2.896 4.675.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .373.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.151-3.574 2.151-3.574.119-.254.322-.491.763-.491h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.049.17.482-.085.72-.576.72z" />
      </svg>
    ),
  },
  {
    label: 'Telegram',
    href: 'https://t.me',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[hsl(var(--footer-bg))]">
      <FooterBubbles />
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/logo.png"
                alt=""
                className="w-10 h-10 rounded-full shadow-lg"
              />
              <div>
                <span className="font-display font-bold text-white text-sm">СШОР «Дельфин»</span>
                <span className="block text-[10px] text-white/50 tracking-wide uppercase">Хабаровск</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Спортивная школа олимпийского резерва. Обучение плаванию, водное поло, гребля, парусный спорт.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-[#005F8C] hover:text-white transition-all"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">Разделы</h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/60 text-sm hover:text-[#00A8C6] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">Виды спорта</h4>
            <ul className="space-y-2.5">
              {programLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/60 text-sm hover:text-[#00A8C6] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4 mt-6">Информация</h4>
            <ul className="space-y-2.5">
              {infoLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/60 text-sm hover:text-[#00A8C6] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4 mt-6">Сведения</h4>
            <ul className="space-y-2.5">
              {svedenLinks.slice(0, 4).map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/60 text-sm hover:text-[#00A8C6] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">Контакты</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#00A8C6] mt-0.5 shrink-0" />
                <span className="text-white/60 text-sm">г. Хабаровск, ул. Королёва, 4В</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#00A8C6] shrink-0" />
                <a href="tel:84212362064" className="text-white/60 text-sm hover:text-[#00A8C6] transition-colors">
                  8 (4212) 36-20-64
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#00A8C6] shrink-0" />
                <a href="mailto:delfinkhv@mail.ru" className="text-white/60 text-sm hover:text-[#00A8C6] transition-colors">
                  delfinkhv@mail.ru
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#00A8C6] mt-0.5 shrink-0" />
                <span className="text-white/60 text-sm">
                  Пн–Пт: 7:00–22:20<br />
                  Сб: 7:00–22:20<br />
                  Вс: 9:00–20:20
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © 2025 МАУ ДО СШОР «Дельфин». Все права защищены.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="text-white/40 text-xs hover:text-white/70 transition-colors">
              Политика конфиденциальности
            </Link>
            <Link to="/sveden/document" className="text-white/40 text-xs hover:text-white/70 transition-colors">
              Документы
            </Link>
            <Link to="/feedback" className="text-white/40 text-xs hover:text-white/70 transition-colors">
              Обратная связь
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
