import { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const contactInfo = [
  {
    icon: MapPin,
    label: 'Адрес',
    value: 'г. Хабаровск, ул. Спортивная, 15',
    href: null,
  },
  {
    icon: Phone,
    label: 'Телефон',
    value: '+7 (4212) 44-55-66',
    href: 'tel:+74212445566',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@dolphin-sport.ru',
    href: 'mailto:info@dolphin-sport.ru',
  },
  {
    icon: Clock,
    label: 'Режим работы',
    value: ['Пн–Пт: 7:00 – 22:20', 'Сб: 8:00 – 20:00', 'Вс: 9:00 – 20:20'],
    href: null,
  },
];

const socialLinks = [
  { label: 'VK', href: '#' },
  { label: 'Telegram', href: '#' },
  { label: 'YouTube', href: '#' },
];

export default function Contacts() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contacts"
      ref={sectionRef}
      className="relative py-20 lg:py-28 bg-white"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="font-body font-bold text-xs tracking-[0.15em] uppercase text-[#E84C3D] mb-3">
            СВЯЖИТЕСЬ С НАМИ
          </p>
          <h2
            className="font-display font-extrabold text-[#1E293B] mb-3"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.2 }}
          >
            Контакты
          </h2>
          <p className="font-body text-base text-[#64748B] max-w-[480px] mx-auto">
            Есть вопросы? Мы всегда рады помочь. Заполните форму или свяжитесь с нами удобным способом.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {/* Left Column - Contact Info */}
          <div
            className={`space-y-6 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            {/* Contact Items */}
            <div className="space-y-5">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#E1F5FE] flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-[#005F8C]" />
                  </div>
                  <div>
                    <p className="font-body text-xs text-[#64748B] mb-0.5">
                      {item.label}
                    </p>
                    {Array.isArray(item.value) ? (
                      <div className="space-y-0.5">
                        {item.value.map((line, idx) => (
                          <p
                            key={idx}
                            className="font-body text-sm text-[#1E293B] font-semibold"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    ) : item.href ? (
                      <a
                        href={item.href}
                        className="font-body text-sm text-[#1E293B] font-semibold hover:text-[#005F8C] transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-body text-sm text-[#1E293B] font-semibold">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="pt-2">
              <p className="font-body text-xs text-[#64748B] mb-3">
                Социальные сети
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-11 h-11 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#005F8C] text-[10px] font-body font-bold hover:bg-[#005F8C] hover:text-white transition-all duration-250"
                    title={social.label}
                  >
                    {social.label === 'VK' && (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.525-2.05-1.714-1.033-1.01-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.136.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4 8.57 4 8.196c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.678.864 2.49 2.303 4.675 2.896 4.675.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .373.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.151-3.574 2.151-3.574.119-.254.322-.491.763-.491h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.049.17.482-.085.72-.576.72z" />
                      </svg>
                    )}
                    {social.label === 'Telegram' && (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                      </svg>
                    )}
                    {social.label === 'YouTube' && (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div
            className={`bg-[#F7FBFC] rounded-[16px] p-8 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '0.3s' }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[360px] text-center">
                <div className="w-16 h-16 rounded-full bg-[#E8F5E9] flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-[#4CAF50]" />
                </div>
                <h3 className="font-display font-bold text-xl text-[#1E293B] mb-2">
                  Сообщение отправлено!
                </h3>
                <p className="font-body text-sm text-[#64748B] max-w-[280px]">
                  Спасибо за обращение. Мы свяжемся с вами в ближайшее время.
                </p>
              </div>
            ) : (
              <>
                <h3 className="font-display font-bold text-lg text-[#1E293B] mb-6">
                  Напишите нам
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block font-body text-sm text-[#1E293B] mb-1.5">
                      Имя <span className="text-[#E84C3D]">*</span>
                    </label>
                    <Input
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ваше имя"
                      className="bg-white border-[#E0E0E0] rounded-[12px] h-11 font-body text-sm focus-visible:ring-[#005F8C]/30 focus-visible:border-[#005F8C]"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-sm text-[#1E293B] mb-1.5">
                      Email <span className="text-[#E84C3D]">*</span>
                    </label>
                    <Input
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="bg-white border-[#E0E0E0] rounded-[12px] h-11 font-body text-sm focus-visible:ring-[#005F8C]/30 focus-visible:border-[#005F8C]"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-sm text-[#1E293B] mb-1.5">
                      Телефон
                    </label>
                    <Input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+7 (___) ___-__-__"
                      className="bg-white border-[#E0E0E0] rounded-[12px] h-11 font-body text-sm focus-visible:ring-[#005F8C]/30 focus-visible:border-[#005F8C]"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-sm text-[#1E293B] mb-1.5">
                      Сообщение <span className="text-[#E84C3D]">*</span>
                    </label>
                    <Textarea
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Расскажите, что вас интересует..."
                      className="bg-white border-[#E0E0E0] rounded-[12px] min-h-[120px] font-body text-sm focus-visible:ring-[#005F8C]/30 focus-visible:border-[#005F8C] resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full h-11 rounded-[12px] font-display font-bold text-sm bg-[#005F8C] hover:bg-[#005F8C] text-white transition-all duration-250"
                  >
                    Отправить
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>

        {/* Map */}
        <div
          className={`mt-12 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '0.4s' }}
        >
          <div className="bg-[#E2E8F0] rounded-[16px] aspect-[21/9] flex flex-col items-center justify-center relative overflow-hidden">
            <MapPin className="w-10 h-10 text-[#005F8C] opacity-40 mb-3" />
            <p className="font-display font-bold text-lg text-[#1E293B]/60">
              г. Хабаровск, ул. Спортивная, 15
            </p>
            <p className="font-body text-sm text-[#64748B] mt-1">
              СШОР «Дельфин»
            </p>
            {/* Decorative grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  'linear-gradient(#0F2937 1px, transparent 1px), linear-gradient(90deg, #0F2937 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
