import {
  Heart,
  BadgePercent,
  FileCheck,
  Phone,
  Mail,
  MapPin,
  Shield,
  Users,
  Baby,
  Accessibility,
  AlertCircle,
  CheckCircle,
  Star,
} from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import SEO from '@/components/SEO';

const freeCategories = [
  {
    icon: Shield,
    title: 'Участники СВО',
    description: 'Бесплатное посещение всех групп обучения плаванию',
    badge: 'Бесплатно',
    badgeColor: 'bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]',
    docs: 'Удостоверение участника СВО или приписное свидетельство',
  },
  {
    icon: Baby,
    title: 'Дети участников СВО',
    description: 'Бесплатное обучение плаванию для детей в возрасте 7–14 лет',
    badge: 'Бесплатно',
    badgeColor: 'bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]',
    docs: 'Свидетельство о рождении ребёнка, документ участника СВО',
  },
  {
    icon: Heart,
    title: 'Члены семей погибших',
    description: 'Бесплатные занятия без ограничений',
    badge: 'Бесплатно',
    badgeColor: 'bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]',
    docs: 'Документ, подтверждающий факт гибели участника СВО',
  },
];

const discountCategories = [
  {
    icon: Accessibility,
    title: 'Инвалиды I и II группы',
    description: 'Скидка 50% на все платные услуги',
    badge: '-50%',
    badgeColor: 'bg-[hsl(var(--primary))]/10 text-[hsl(var(--primary))]',
    borderColor: 'border-[hsl(var(--primary))]/20',
    docs: 'Справка об инвалидности',
  },
  {
    icon: Users,
    title: 'Дети-сироты и дети, оставшиеся без попечения',
    description: 'Бесплатное посещение всех групп',
    badge: 'Бесплатно',
    badgeColor: 'bg-[hsl(var(--accent))]/10 text-[hsl(var(--accent))]',
    borderColor: 'border-[hsl(var(--accent))]/20',
    docs: 'Документ из органов опеки',
  },
  {
    icon: Star,
    title: 'Дети из многодетных семей',
    description: 'Скидка 30% на платные услуги',
    badge: '-30%',
    badgeColor: 'bg-[hsl(var(--accent))]/10 text-[hsl(var(--accent))]',
    borderColor: 'border-[hsl(var(--accent))]/20',
    docs: 'Свидетельство о рождении + документы о многодетности',
  },
];

const requiredDocuments = [
  { doc: 'Паспорт гражданина РФ', required: true, note: 'Для всех категорий' },
  { doc: 'Документ, подтверждающий принадлежность к льготной категории', required: true, note: 'В зависимости от категории' },
  { doc: 'Справка из социального фонда защитников', required: false, note: 'При наличии' },
];

export default function SvoSupportPage() {
  return (
    <>
      <SEO
        title="Меры поддержки участников СВО"
        description="Меры поддержки участников СВО и членов их семей в СШОР «Дельфин» Хабаровск. Бесплатные и льготные занятия плаванием."
      />
      <PageLayout
        title="Меры поддержки участников СВО и членов их семей"
        breadcrumbs={[{ label: 'Меры поддержки участников СВО' }]}
      >
        {/* Важное примечание */}
        <section className="mb-12">
          <Card className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border-l-4 border-l-[hsl(var(--accent))] border-[hsl(var(--border))]">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[hsl(var(--accent))]/10 flex items-center justify-center shrink-0">
                  <AlertCircle className="w-6 h-6 text-[hsl(var(--accent))]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[hsl(var(--foreground))] mb-2">
                    Важная информация
                  </h3>
                  <p className="text-[hsl(var(--foreground))] leading-relaxed">
                    Расценки утверждены и{' '}
                    <span className="font-bold">не могут изменяться произвольно</span>. Меры поддержки
                    регламентированы муниципальными и краевыми программами.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Бесплатные занятия */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <Heart className="w-6 h-6 text-[hsl(var(--secondary))]" />
            Бесплатные занятия
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] mb-6">
            По предъявлении соответствующих документов:
          </p>
          <div className="space-y-4">
            {freeCategories.map((cat, index) => (
              <Card
                key={index}
                className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[hsl(var(--secondary))]/10 flex items-center justify-center shrink-0">
                      <cat.icon className="w-6 h-6 text-[hsl(var(--secondary))]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="font-bold text-[hsl(var(--foreground))]">{cat.title}</h3>
                        <Badge className={cat.badgeColor}>{cat.badge}</Badge>
                      </div>
                      <p className="text-[hsl(var(--foreground))] mb-2">{cat.description}</p>
                      <div className="flex items-start gap-2 text-sm text-[hsl(var(--muted-foreground))]">
                        <FileCheck className="w-4 h-4 mt-0.5 shrink-0 text-[hsl(var(--primary))]" />
                        <span>Необходимо: {cat.docs}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Льготные категории */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <BadgePercent className="w-6 h-6 text-[hsl(var(--primary))]" />
            Льготные категории
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {discountCategories.map((cat, index) => (
              <Card
                key={index}
                className={`rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border ${cat.borderColor} hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] transition-shadow h-full`}
              >
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[hsl(var(--muted))] flex items-center justify-center">
                      <cat.icon className="w-5 h-5 text-[hsl(var(--foreground))]" />
                    </div>
                    <Badge className={cat.badgeColor}>{cat.badge}</Badge>
                  </div>
                  <h3 className="font-bold text-[hsl(var(--foreground))] mb-2">{cat.title}</h3>
                  <p className="text-sm text-[hsl(var(--foreground))] mb-4 flex-1">{cat.description}</p>
                  <div className="pt-4 border-t border-[hsl(var(--border))]">
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">
                      <FileCheck className="w-3 h-3 inline mr-1" />
                      {cat.docs}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Документы — Table */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <FileCheck className="w-6 h-6 text-[hsl(var(--primary))]" />
            Необходимые документы
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] mb-4">
            Для получения мер поддержки необходимо предоставить:
          </p>
          <Card className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))] overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[hsl(var(--muted))]">
                    <TableHead className="text-[hsl(var(--foreground))] font-semibold px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FileCheck className="w-4 h-4 text-[hsl(var(--primary))]" />
                        Документ
                      </div>
                    </TableHead>
                    <TableHead className="text-[hsl(var(--foreground))] font-semibold px-6 py-4">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-[hsl(var(--accent))]" />
                        Обязательность
                      </div>
                    </TableHead>
                    <TableHead className="text-[hsl(var(--foreground))] font-semibold px-6 py-4">
                      <div className="flex items-center gap-2">
                        <BadgePercent className="w-4 h-4 text-[hsl(var(--primary))]" />
                        Примечание
                      </div>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requiredDocuments.map((doc, index) => (
                    <TableRow key={index} className="hover:bg-[hsl(var(--muted))]/40 transition-colors">
                      <TableCell className="px-6 py-4 text-[hsl(var(--foreground))]">
                        {doc.doc}
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        {doc.required ? (
                          <Badge className="bg-[hsl(var(--secondary))]/10 text-[hsl(var(--secondary))] border border-[hsl(var(--secondary))]/20">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Обязательно
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="border-[hsl(var(--muted-foreground))]/30 text-[hsl(var(--muted-foreground))]">
                            При наличии
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="px-6 py-4 text-[hsl(var(--muted-foreground))]">
                        {doc.note}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </section>

        {/* Контакты */}
        <section>
          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 flex items-center gap-2">
            <Phone className="w-6 h-6 text-[hsl(var(--primary))]" />
            Контакты
          </h2>
          <Card className="rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[hsl(var(--border))]">
            <CardContent className="p-6 md:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[hsl(var(--primary))]" />
                  </div>
                  <div>
                    <p className="text-sm text-[hsl(var(--muted-foreground))] mb-1">Телефон</p>
                    <a
                      href="tel:84212362064"
                      className="text-[hsl(var(--foreground))] font-medium hover:text-[hsl(var(--primary))] transition-colors"
                    >
                      8 (4212) 36-20-64
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--accent))]/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[hsl(var(--accent))]" />
                  </div>
                  <div>
                    <p className="text-sm text-[hsl(var(--muted-foreground))] mb-1">Email</p>
                    <a
                      href="mailto:delfinkhv@mail.ru"
                      className="text-[hsl(var(--foreground))] font-medium hover:text-[hsl(var(--accent))] transition-colors"
                    >
                      delfinkhv@mail.ru
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--muted))] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                  </div>
                  <div>
                    <p className="text-sm text-[hsl(var(--muted-foreground))] mb-1">Адрес</p>
                    <p className="text-[hsl(var(--foreground))] font-medium">
                      г. Хабаровск, ул. Королёва 4В
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </PageLayout>
    </>
  );
}
