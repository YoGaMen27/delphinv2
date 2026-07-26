import {
  Heart,
  Users,
  Calendar,
  CheckCircle,
  MapPin,
  Phone,
  Globe,
  MessageCircle,
  QrCode,
  BookOpen,
  Sparkles,
  Dumbbell,
  Palette,
  Bus,
  GraduationCap,
  ClipboardList,
  ArrowRight,
} from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import SEO from '@/components/SEO';

const directions = [
  {
    id: 'health',
    label: 'Здоровье и спорт',
    icon: Dumbbell,
    items: [
      { title: 'Плавание', desc: 'Группы оздоровительного плавания под руководством опытных тренеров' },
      { title: 'Йога', desc: 'Занятия йогой для гибкости, равновесия и внутренней гармонии' },
      { title: 'Танцы', desc: 'Танцевальные группы различных направлений' },
      { title: 'Общая физическая подготовка', desc: 'Комплексные занятия ОФП для поддержания формы' },
    ],
  },
  {
    id: 'culture',
    label: 'Культура и туризм',
    icon: Bus,
    items: [
      { title: 'Театры', desc: 'Посещение театральных постановок и концертов' },
      { title: 'Музеи', desc: 'Экскурсии по музеям Хабаровска и края' },
      { title: 'Экскурсии', desc: 'Познавательные поездки по историческим местам' },
    ],
  },
  {
    id: 'education',
    label: 'Обучение и творчество',
    icon: GraduationCap,
    items: [
      { title: 'Мастер-классы', desc: 'Практические занятия по рукоделию, рисованию и другим направлениям' },
      { title: 'Лекции', desc: 'Познавательные лекции на разнообразные темы' },
      { title: 'Курсы', desc: 'Компьютерная грамотность, иностранные языки и другое' },
    ],
  },
];

const botFeatures = [
  { icon: QrCode, title: 'Цифровой ID', desc: 'Персональный QR-код для идентификации участника' },
  { icon: ClipboardList, title: 'Реестр поставщиков', desc: 'Полный катурс организаций-партнёров проекта' },
  { icon: BookOpen, title: 'Услуги и история', desc: 'Запись на занятия и просмотр посещений' },
  { icon: Sparkles, title: 'Новости проекта', desc: 'Актуальные объявления и мероприятия' },
];

export default function LongevityPage() {
  return (
    <>
      <SEO
        title="Хабаровское долголетие"
        description="Комплексный оздоровительный проект «Хабаровское долголетие» для граждан старшего поколения. Бесплатные занятия спортом, культурные мероприятия, обучение."
      />
      <PageLayout
        title="Хабаровское долголетие"
        description="Комплексный оздоровительный, образовательный и досуговый проект для граждан старшего поколения Хабаровского края"
        breadcrumbs={[{ label: 'Хабаровское долголетие' }]}
      >
        {/* Кто может участвовать */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <Users className="w-6 h-6 text-[hsl(var(--primary))]" />
            Кто может участвовать
          </h2>
          <Card className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))]">
            <CardContent className="p-6 md:p-8">
              <p className="text-[hsl(var(--foreground))] leading-relaxed mb-4">
                Граждане Российской Федерации, проживающие на территории Хабаровского края,
                достигшие возраста:
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-3 bg-[hsl(var(--muted))] rounded-xl px-5 py-3">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--secondary))]/10 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-[hsl(var(--secondary))]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[hsl(var(--foreground))]">55 лет</p>
                    <p className="text-sm text-[hsl(var(--muted-foreground))]">для женщин</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-[hsl(var(--muted))] rounded-xl px-5 py-3">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-[hsl(var(--primary))]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[hsl(var(--foreground))]">60 лет</p>
                    <p className="text-sm text-[hsl(var(--muted-foreground))]">для мужчин</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Что даёт проект */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-[hsl(var(--accent))]" />
            Что даёт проект
          </h2>
          <Card className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] bg-gradient-to-br from-[hsl(var(--card))] to-[hsl(var(--muted))]">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[hsl(var(--primary))] flex items-center justify-center shrink-0">
                  <CheckCircle className="w-7 h-7 text-[hsl(var(--primary-foreground))]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[hsl(var(--foreground))] mb-2">
                    Бесплатное посещение занятий
                  </h3>
                  <p className="text-[hsl(var(--foreground))] leading-relaxed">
                    Право бесплатного посещения{' '}
                    <span className="font-bold text-[hsl(var(--primary))]">до 4 досуговых занятий в месяц</span>{' '}
                    (не более одного занятия в день).
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge variant="outline" className="border-[hsl(var(--primary))]/30 text-[hsl(var(--primary))]">
                      <Calendar className="w-3 h-3 mr-1" />
                      До 4 занятий в месяц
                    </Badge>
                    <Badge variant="outline" className="border-[hsl(var(--primary))]/30 text-[hsl(var(--primary))]">
                      Не более 1 в день
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Основные направления — Tabs */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <Palette className="w-6 h-6 text-[hsl(var(--primary))]" />
            Основные направления
          </h2>
          <Tabs defaultValue="health" className="w-full">
            <TabsList className="w-full grid grid-cols-3 h-auto mb-6 bg-[hsl(var(--muted))] rounded-xl p-1">
              {directions.map((dir) => (
                <TabsTrigger
                  key={dir.id}
                  value={dir.id}
                  className="flex items-center gap-2 py-3 rounded-lg text-sm font-medium data-[state=active]:bg-[hsl(var(--card))] data-[state=active]:shadow-sm data-[state=active]:text-[hsl(var(--primary))] transition-all"
                >
                  <dir.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{dir.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
            {directions.map((dir) => (
              <TabsContent key={dir.id} value={dir.id} className="mt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {dir.items.map((item, idx) => (
                    <Card
                      key={idx}
                      className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] transition-shadow"
                    >
                      <CardContent className="p-5">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                            <dir.icon className="w-5 h-5 text-[hsl(var(--primary))]" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-[hsl(var(--foreground))] mb-1">{item.title}</h4>
                            <p className="text-sm text-[hsl(var(--muted-foreground))]">{item.desc}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </section>

        {/* Как стать участником */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <ArrowRight className="w-6 h-6 text-[hsl(var(--secondary))]" />
            Как стать участником
          </h2>
          <Card className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))]">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[hsl(var(--secondary))]/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-[hsl(var(--secondary))]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[hsl(var(--foreground))] mb-2">
                    Обратитесь в Центр социальной поддержки населения
                  </h3>
                  <p className="text-[hsl(var(--foreground))] leading-relaxed">
                    Для подключения к проекту обратитесь в Центр социальной поддержки населения
                    по месту жительства и возьмите с собой:
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 bg-[hsl(var(--muted))] rounded-xl p-4">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                    <Badge variant="default" className="bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] font-bold">1</Badge>
                  </div>
                  <p className="text-[hsl(var(--foreground))] font-medium">Паспорт гражданина РФ</p>
                </div>
                <div className="flex items-center gap-3 bg-[hsl(var(--muted))] rounded-xl p-4">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                    <Badge variant="default" className="bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] font-bold">2</Badge>
                  </div>
                  <p className="text-[hsl(var(--foreground))] font-medium">Банковская карта «МИР»</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Официальный сайт и чат-бот */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <Globe className="w-6 h-6 text-[hsl(var(--primary))]" />
            Официальные ресурсы
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Сайт */}
            <Card className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))]">
              <CardHeader className="pb-0">
                <div className="w-12 h-12 rounded-xl bg-[hsl(var(--primary))]/10 flex items-center justify-center mb-3">
                  <Globe className="w-6 h-6 text-[hsl(var(--primary))]" />
                </div>
                <CardTitle className="text-lg">Официальный сайт</CardTitle>
                <CardDescription>
                  Раздел «Активное долголетие» на сайте Минсоцзащиты Хабаровского края
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <a
                  href="https://mszn27.ru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[hsl(var(--primary))] hover:text-[hsl(var(--primary))]/80 font-medium transition-colors"
                >
                  mszn27.ru
                  <ArrowRight className="w-4 h-4" />
                </a>
              </CardContent>
            </Card>

            {/* Чат-бот */}
            <Card className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))]">
              <CardHeader className="pb-0">
                <div className="w-12 h-12 rounded-xl bg-[hsl(var(--accent))]/10 flex items-center justify-center mb-3">
                  <MessageCircle className="w-6 h-6 text-[hsl(var(--accent))]" />
                </div>
                <CardTitle className="text-lg">Чат-бот в MAX</CardTitle>
                <CardDescription>
                  Управляйте участием через чат-бот @dolgoletie_hk_bot
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <a
                  href="https://max.ru/dolgoletie_hk_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[hsl(var(--accent))] hover:text-[hsl(var(--accent))]/80 font-medium transition-colors"
                >
                  @dolgoletie_hk_bot
                  <ArrowRight className="w-4 h-4" />
                </a>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Функции чат-бота */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <MessageCircle className="w-6 h-6 text-[hsl(var(--accent))]" />
            Возможности чат-бота
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {botFeatures.map((feature, idx) => (
              <Card
                key={idx}
                className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] text-center hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] transition-shadow"
              >
                <CardContent className="p-5">
                  <div className="w-12 h-12 rounded-xl bg-[hsl(var(--accent))]/10 flex items-center justify-center mx-auto mb-3">
                    <feature.icon className="w-6 h-6 text-[hsl(var(--accent))]" />
                  </div>
                  <h4 className="font-semibold text-[hsl(var(--foreground))] mb-1">{feature.title}</h4>
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Контакты */}
        <section>
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <Phone className="w-6 h-6 text-[hsl(var(--primary))]" />
            Контакты
          </h2>
          <Card className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))]">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[hsl(var(--foreground))] mb-1">
                    Горячая линия Минсоцзащиты Хабаровского края
                  </h3>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] mb-2">
                    Консультации по вопросам участия в проекте
                  </p>
                  <a
                    href="tel:84212232323"
                    className="text-2xl font-bold text-[hsl(var(--primary))] hover:text-[hsl(var(--primary))]/80 transition-colors"
                  >
                    8 (4212) 23-23-23
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </PageLayout>
    </>
  );
}
