import { useEffect, useRef, useState } from 'react';
import {
  Landmark,
  Building2,
  GraduationCap,
  Globe,
  ExternalLink,
  FileCheck,
  Shield,
} from 'lucide-react';

const federalLinks = [
  {
    icon: Shield,
    title: 'Президент Российской Федерации',
    url: 'http://kremlin.ru/',
  },
  {
    icon: Landmark,
    title: 'Правительство Российской Федерации',
    url: 'http://government.ru/',
  },
  {
    icon: Building2,
    title: 'Государственная Дума ФС РФ',
    url: 'http://www.duma.gov.ru/',
  },
  {
    icon: Globe,
    title: 'Портал Государственных услуг',
    url: 'https://www.gosuslugi.ru/',
  },
  {
    icon: FileCheck,
    title: 'Министерство спорта Российской Федерации',
    url: 'https://www.minsport.gov.ru/',
  },
  {
    icon: GraduationCap,
    title: 'Министерство просвещения РФ',
    url: 'https://edu.gov.ru/',
  },
  {
    icon: FileCheck,
    title: 'Федеральная служба по надзору в сфере образования и науки (Рособрнадзор)',
    url: 'https://obrnadzor.gov.ru/',
  },
];

const regionalLinks = [
  {
    icon: Building2,
    title: 'Администрация города Хабаровска',
    url: 'https://khabarovskadm.ru/',
  },
  {
    icon: Landmark,
    title: 'Правительство Хабаровского края',
    url: 'https://www.khabkrai.ru/',
  },
  {
    icon: FileCheck,
    title: 'Министерство физической культуры и спорта Хабаровского края',
    url: 'https://www.khabkrai.ru/social/sport',
  },
];

const industryLinks = [
  {
    icon: Globe,
    title: 'Единая информационная система «Мой Спорт»',
    url: 'https://www.minsport.gov.ru/sport/eshche/moy-sport/',
  },
  {
    icon: Shield,
    title: 'Российское антидопинговое агентство (РУСАДА)',
    url: 'https://rusada.ru/',
  },
  {
    icon: Globe,
    title: 'Всемирное антидопинговое агентство (WADA)',
    url: 'https://www.wada-ama.org/',
  },
];

interface LinkItemProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  url: string;
}

function LinkItem({ icon: Icon, title, url }: LinkItemProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-start gap-3 p-4 rounded-[12px] bg-[hsl(var(--muted))] hover:bg-[hsl(var(--primary))] group transition-all duration-300"
    >
      <div className="w-9 h-9 rounded-lg bg-[hsl(var(--card))] flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
        <Icon className="w-4 h-4 text-[hsl(var(--primary))] group-hover:text-white transition-colors" />
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="font-display font-bold text-sm text-[hsl(var(--foreground))] group-hover:text-white transition-colors leading-snug">
          {title}
        </h4>
      </div>
      <ExternalLink className="w-3.5 h-3.5 text-[hsl(var(--muted-foreground))] group-hover:text-white/70 shrink-0 mt-1 transition-colors" />
    </a>
  );
}

export default function GovLinksSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-16 lg:py-20 bg-[hsl(var(--muted))]" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <span className="text-[hsl(var(--primary))] text-xs uppercase tracking-wider font-bold">
            Внешние ресурсы
          </span>
          <h2 className="font-display font-black text-[hsl(var(--foreground))] text-2xl lg:text-3xl mt-1">
            Обязательные ссылки
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] mt-3 max-w-xl mx-auto">
            Официальные ресурсы федеральных и региональных органов власти,
            а также отраслевые организации
          </p>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Federal */}
          <div
            className={`transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <h3 className="font-display font-bold text-lg text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
              <Landmark className="w-5 h-5 text-[hsl(var(--primary))]" />
              Федеральные органы
            </h3>
            <div className="space-y-3">
              {federalLinks.map((link, i) => (
                <LinkItem key={i} {...link} />
              ))}
            </div>
          </div>

          {/* Regional */}
          <div
            className={`transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <h3 className="font-display font-bold text-lg text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[hsl(var(--accent))]" />
              Региональные органы
            </h3>
            <div className="space-y-3">
              {regionalLinks.map((link, i) => (
                <LinkItem key={i} {...link} />
              ))}
            </div>
          </div>

          {/* Industry */}
          <div
            className={`transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <h3 className="font-display font-bold text-lg text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-[hsl(var(--secondary))]" />
              Отраслевые ресурсы
            </h3>
            <div className="space-y-3">
              {industryLinks.map((link, i) => (
                <LinkItem key={i} {...link} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
