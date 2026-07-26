import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Users,
  Calendar,
  CheckCircle,
  MapPin,
  Phone,
  Globe,
  ArrowRight,
  Dumbbell,
  Bus,
  GraduationCap,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const directions = [
  { icon: Dumbbell, label: 'Плавание, йога, ОФП' },
  { icon: Bus, label: 'Театры, музеи, экскурсии' },
  { icon: GraduationCap, label: 'Мастер-классы, лекции' },
];

export default function HomeLongevity() {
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
    <section className="py-16 lg:py-20 bg-gradient-to-br from-[#E8F5E9] to-[#E3F2FD] dark:from-[#0D2818] dark:to-[#0A1628]" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left — Info */}
          <div
            className={`transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-5 h-5 text-[#E84C3D]" />
              <span className="text-sm font-bold text-[#E84C3D] uppercase tracking-wider">
                Для граждан старшего поколения
              </span>
            </div>

            <h2 className="font-display font-black text-[hsl(var(--foreground))] text-2xl lg:text-3xl mb-4">
              Хабаровское долголетие
            </h2>

            <p className="text-[hsl(var(--muted-foreground))] leading-relaxed mb-6">
              Комплексный оздоровительный проект для граждан Хабаровского края
              возраста <span className="font-bold text-[hsl(var(--foreground))]">55+ (женщины)</span> и{' '}
              <span className="font-bold text-[hsl(var(--foreground))]">60+ (мужчины)</span>.
              Бесплатное посещение до 4 занятий в месяц.
            </p>

            {/* Key benefits */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[hsl(var(--secondary))]/15 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-4 h-4 text-[hsl(var(--secondary))]" />
                </div>
                <p className="text-[hsl(var(--foreground))]">
                  <span className="font-bold">До 4 занятий в месяц</span> — бесплатно
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4 text-[hsl(var(--primary))]" />
                </div>
                <p className="text-[hsl(var(--foreground))]">
                  Не более <span className="font-bold">1 занятия в день</span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[hsl(var(--accent))]/10 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4 text-[hsl(var(--accent))]" />
                </div>
                <p className="text-[hsl(var(--foreground))]">
                  Плавание, йога, танцы, <span className="font-bold">ОФП</span> и не только
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3">
              <Link
                to="/longevity"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#E84C3D] to-[#FF8E8E] text-white font-display font-bold rounded-[16px] shadow-lg hover:shadow-xl transition-all"
              >
                Подробнее о проекте
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://mszn27.ru"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[hsl(var(--card))] border border-[hsl(var(--border))] text-[hsl(var(--foreground))] font-medium rounded-[16px] hover:bg-[hsl(var(--muted))] transition-colors"
              >
                <Globe className="w-4 h-4 text-[hsl(var(--primary))]" />
                mszn27.ru
              </a>
            </div>
          </div>

          {/* Right — Directions + Contacts */}
          <div
            className={`transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            {/* Directions */}
            <h3 className="font-display font-bold text-lg text-[hsl(var(--foreground))] mb-4">
              Направления
            </h3>
            <div className="space-y-3 mb-6">
              {directions.map((dir, i) => (
                <Card
                  key={i}
                  className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]/80 backdrop-blur-sm"
                >
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                      <dir.icon className="w-5 h-5 text-[hsl(var(--primary))]" />
                    </div>
                    <p className="text-[hsl(var(--foreground))] font-medium">{dir.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Contacts */}
            <div className="rounded-xl bg-[hsl(var(--card))]/80 backdrop-blur-sm border border-[hsl(var(--border))] p-5">
              <h4 className="font-display font-bold text-[hsl(var(--foreground))] mb-3">
                Как подключиться
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
                  <p className="text-[hsl(var(--muted-foreground))]">
                    Центр социальной поддержки населения по месту жительства
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
                  <a
                    href="tel:84212232323"
                    className="text-[hsl(var(--foreground))] font-medium hover:text-[hsl(var(--primary))]"
                  >
                    8 (4212) 23-23-23
                  </a>
                  <span className="text-[hsl(var(--muted-foreground))]">— горячая линия</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
