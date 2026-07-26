import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  Navigation,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface ContactBlockProps {
  title: string;
  address: string;
  phones: { label: string; number: string }[];
  mobile?: { label: string; number: string };
  email?: string;
  hours: { days: string; time: string }[];
}

function ContactBlock({ title, address, phones, mobile, email, hours }: ContactBlockProps) {
  return (
    <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
      <h2 className="text-xl font-bold text-[#1E293B] mb-5 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-[#005F8C]" />
        {title}
      </h2>

      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <Navigation className="w-5 h-5 text-[#00A8C6] mt-0.5 shrink-0" />
          <span className="text-[#1E293B]">{address}</span>
        </div>

        {phones.map((phone, i) => (
          <div key={i} className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-[#005F8C] mt-0.5 shrink-0" />
            <div>
              <span className="text-[#1E293B] font-medium block">{phone.number}</span>
              <span className="text-[#64748B] text-sm">{phone.label}</span>
            </div>
          </div>
        ))}

        {mobile && (
          <div className="flex items-start gap-3">
            <MessageSquare className="w-5 h-5 text-[#00A8C6] mt-0.5 shrink-0" />
            <div>
              <span className="text-[#1E293B] font-medium block">{mobile.number}</span>
              <span className="text-[#64748B] text-sm">{mobile.label}</span>
            </div>
          </div>
        )}

        {email && (
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-[#F39C12] mt-0.5 shrink-0" />
            <a
              href={`mailto:${email}`}
              className="text-[#1E293B] hover:text-[#005F8C] transition-colors"
            >
              {email}
            </a>
          </div>
        )}

        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-[#64748B] mt-0.5 shrink-0" />
          <div className="space-y-1">
            {hours.map((h, i) => (
              <div key={i} className="text-sm">
                <span className="text-[#64748B]">{h.days}:</span>{' '}
                <span className="text-[#1E293B] font-medium">{h.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for form submission
    alert('Спасибо! Ваше сообщение отправлено.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Breadcrumbs */}
      <div className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link
              to="/"
              className="text-[#64748B] hover:text-[#005F8C] transition-colors"
            >
              Главная
            </Link>
            <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
            <span className="text-[#1E293B]">Контакты</span>
          </nav>
        </div>
      </div>

      {/* Hero header */}
      <div className="bg-gradient-to-br from-[#005F8C] to-[#00A8C6] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <h1 className="font-display font-black text-3xl lg:text-4xl mb-3">Контакты</h1>
          <p className="text-white/85 text-lg max-w-2xl">
            Свяжитесь с нами по телефону, электронной почте или через форму обратной связи
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {/* Contact blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          <ContactBlock
            title="Главный корпус (бассейн)"
            address="г. Хабаровск, ул. Королёва, 4В"
            phones={[
              { label: 'Администратор', number: '8 (4212) 36-20-64' },
              { label: 'Администрация', number: '8 (4212) 36-15-54' },
            ]}
            mobile={{
              label: 'Для записи взрослых',
              number: '+7 914 194-24-27',
            }}
            email="delfinkhv@mail.ru"
            hours={[
              { days: 'Пн–Пт', time: '7:00–22:20' },
              { days: 'Сб', time: '7:00–22:20' },
              { days: 'Вс', time: '9:00–20:20' },
            ]}
          />

          <ContactBlock
            title="Отделения гребли и парусного спорта"
            address="г. Хабаровск, ул. Юнгов, 15/1 (затон РЭБ флота)"
            phones={[
              { label: 'Гоман А.П. — парусный спорт', number: '8-924-202-29-52' },
            ]}
            hours={[
              { days: 'Пн–Пт', time: 'по расписанию тренировок' },
              { days: 'Сб–Вс', time: 'по расписанию тренировок' },
            ]}
          />
        </div>

        {/* Yandex Map */}
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] overflow-hidden mb-10">
          <iframe
            src="https://yandex.ru/map-widget/v1/-/CBu7UBxXxD"
            width="100%"
            height="400"
            frameBorder="0"
            className="rounded-[16px]"
            title="Яндекс.Карты — СШОР Дельфин"
          />
          <div className="px-6 py-4 flex items-center justify-between flex-wrap gap-3">
            <p className="text-sm text-[#64748B]">
              г. Хабаровск, ул. Королёва, 4В — главный корпус СШОР «Дельфин»
            </p>
            <a
              href="https://yandex.ru/maps/-/CHu4j4M"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#005F8C] hover:text-[#005F8C] transition-colors"
            >
              <MapPin className="w-4 h-4" />
              Открыть на Яндекс.Картах
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact form */}
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
            <h2 className="text-xl font-bold text-[#1E293B] mb-5 flex items-center gap-2">
              <Send className="w-5 h-5 text-[#005F8C]" />
              Написать нам
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-[#1E293B] mb-1.5 block">
                  Ваше имя
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Иванов Иван"
                  required
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-[#1E293B] mb-1.5 block">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="example@mail.ru"
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone" className="text-[#1E293B] mb-1.5 block">
                  Телефон
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+7 (___) ___-__-__"
                />
              </div>
              <div>
                <Label htmlFor="message" className="text-[#1E293B] mb-1.5 block">
                  Сообщение
                </Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Ваше сообщение..."
                  rows={4}
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-[#005F8C] hover:bg-[#005F8C] text-white font-semibold py-3 rounded-xl transition-all"
              >
                <Send className="w-4 h-4" />
                Отправить
              </Button>
            </form>
          </div>

          {/* Social links */}
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
            <h2 className="text-xl font-bold text-[#1E293B] mb-5">
              Мы в социальных сетях
            </h2>
            <p className="text-[#64748B] mb-6">
              Подписывайтесь на наши официальные группы, чтобы быть в курсе новостей, 
              расписания занятий и результатов соревнований.
            </p>
            <div className="space-y-3">
              {[
                {
                  name: 'ВКонтакте',
                  description: 'Официальная группа',
                  url: 'https://vk.com/delfinkhv',
                  color: 'bg-[#4A76A8]',
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm6.089 13.34c.69 0 1.27-.568 1.27-1.27 0-.7-.58-1.27-1.27-1.27s-1.27.57-1.27 1.27c0 .702.58 1.27 1.27 1.27zm-3.014 3.156c.69 0 1.27-.568 1.27-1.27 0-.7-.58-1.27-1.27-1.27s-1.27.57-1.27 1.27c0 .702.58 1.27 1.27 1.27z" />
                    </svg>
                  ),
                },
                {
                  name: 'Telegram',
                  description: 'Новостной канал',
                  url: 'https://t.me/delfinkhv',
                  color: 'bg-[#0088CC]',
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                    </svg>
                  ),
                },
                {
                  name: 'YouTube',
                  description: 'Видеоканал',
                  url: 'https://youtube.com/@delfinkhv',
                  color: 'bg-[#FF0000]',
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  ),
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-[#E2E8F0] hover:border-[#005F8C] hover:shadow-md transition-all group"
                >
                  <div
                    className={`w-11 h-11 rounded-full ${social.color} flex items-center justify-center text-white shrink-0`}
                  >
                    {social.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#1E293B] group-hover:text-[#005F8C] transition-colors">
                      {social.name}
                    </h3>
                    <p className="text-sm text-[#64748B]">{social.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#94A3B8] group-hover:text-[#005F8C] transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
