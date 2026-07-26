import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Users,
  Calendar,
  Clock,
  MapPin,
  Plus,
  ArrowRight,
} from 'lucide-react';

interface Group {
  id: number;
  name: string;
  trainer: string;
  ageFrom: number;
  ageTo: number;
  level: string;
  days: string;
  time: string;
  place: string;
  maxSize: number;
  enrolled: number;
  status: 'open' | 'closed';
}

const GROUPS: Group[] = [
  { id: 1, name: 'Группа Кашуба Е.В. (7-9, с нуля)', trainer: 'Кашуба Е.В.', ageFrom: 7, ageTo: 9, level: 'С нуля', days: 'Ср, Пт', time: '19:00–19:40', place: 'Бассейн, дорожка 1-2', maxSize: 10, enrolled: 7, status: 'open' },
  { id: 2, name: 'Группа Кашуба Е.В. (8-10, с нуля)', trainer: 'Кашуба Е.В.', ageFrom: 8, ageTo: 10, level: 'С нуля', days: 'Пн, Ср, Пт', time: '20:20–21:00', place: 'Бассейн, дорожка 3-4', maxSize: 10, enrolled: 6, status: 'open' },
  { id: 3, name: 'Группа Малых Е.В. (7-14, обучение)', trainer: 'Малых Е.В.', ageFrom: 7, ageTo: 14, level: 'Обучение', days: 'Вт, Чт', time: '13:40–14:20', place: 'Бассейн, дорожка 5-6', maxSize: 12, enrolled: 10, status: 'open' },
  { id: 4, name: 'Группа Бережанский М.В. (12+, спорт)', trainer: 'Бережанский М.В.', ageFrom: 12, ageTo: 18, level: 'Спортивное', days: 'Вт, Чт', time: '19:40–20:20', place: 'Бассейн, дорожка 7-8', maxSize: 10, enrolled: 10, status: 'closed' },
  { id: 5, name: 'Группа Яблонская Ф.Г. (7-9)', trainer: 'Яблонская Ф.Г.', ageFrom: 7, ageTo: 9, level: 'С нуля', days: 'Пн, Ср, Пт', time: '19:00–19:40', place: 'Бассейн, дорожка 1-2', maxSize: 10, enrolled: 4, status: 'open' },
  { id: 6, name: 'Группа Вергулес И.П. (7-10)', trainer: 'Вергулес И.П.', ageFrom: 7, ageTo: 10, level: 'Обучение', days: 'Пн, Ср, Пт', time: '13:30–14:15', place: 'Бассейн, дорожка 3-4', maxSize: 10, enrolled: 8, status: 'open' },
  { id: 7, name: 'Группа Литвинчук А.А. (7-11)', trainer: 'Литвинчук А.А.', ageFrom: 7, ageTo: 11, level: 'Слабо плавают', days: 'Пн, Ср, Пт', time: '19:00–19:40', place: 'Бассейн, дорожка 5-6', maxSize: 10, enrolled: 5, status: 'open' },
  { id: 8, name: 'Группа Калашникова А.Ю. (7-10)', trainer: 'Калашникова А.Ю.', ageFrom: 7, ageTo: 10, level: 'С нуля', days: 'Вт, Чт', time: '19:40–20:20', place: 'Бассейн, дорожка 7-8', maxSize: 10, enrolled: 5, status: 'open' },
];

function getAvailabilityPct(enrolled: number, max: number) {
  return Math.round((enrolled / max) * 100);
}

export default function AdminGroupsPage() {
  const [search, setSearch] = useState('');

  const filtered = GROUPS.filter((g) =>
    search
      ? g.name.toLowerCase().includes(search.toLowerCase()) ||
        g.trainer.toLowerCase().includes(search.toLowerCase())
      : true
  );

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[hsl(var(--muted-foreground))]" />
          <Input
            placeholder="Поиск по группе или тренеру..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 border-[hsl(var(--border))]"
          />
        </div>
        <Button
          className="bg-[hsl(var(--primary))] text-white gap-2"
          onClick={() => alert('Создание группы — в разработке')}
        >
          <Plus className="w-4 h-4" />
          Создать группу
        </Button>
      </div>

      {/* Groups grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((group) => {
          const pct = getAvailabilityPct(group.enrolled, group.maxSize);
          const free = group.maxSize - group.enrolled;
          return (
            <Card key={group.id} className="border-[hsl(var(--border))] hover:shadow-md transition-all">
              <CardContent className="p-5 space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-[hsl(var(--foreground))] text-sm leading-snug">{group.name}</h3>
                    <p className="text-xs text-[hsl(var(--primary))] mt-0.5">{group.trainer}</p>
                  </div>
                  <Badge
                    variant={group.status === 'open' ? 'secondary' : 'outline'}
                    className={group.status === 'open' ? 'bg-[hsl(var(--secondary))]/10 text-[hsl(var(--secondary))]' : 'text-[hsl(var(--muted-foreground))]'}
                  >
                    {group.status === 'open' ? 'Набор открыт' : 'Набор закрыт'}
                  </Badge>
                </div>

                {/* Info */}
                <div className="space-y-1.5 text-xs text-[hsl(var(--muted-foreground))]">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5" />
                    {group.days}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" />
                    {group.time}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" />
                    {group.place}
                  </div>
                </div>

                {/* Progress bar */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[hsl(var(--muted-foreground))]">
                      <Users className="w-3.5 h-3.5 inline mr-1" />
                      {group.enrolled} / {group.maxSize}
                    </span>
                    <span className={free > 0 ? 'text-[hsl(var(--secondary))]' : 'text-[hsl(var(--destructive))]'}>
                      {free > 0 ? `${free} свободно` : 'Заполнена'}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[hsl(var(--muted))] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${pct >= 90 ? 'bg-[hsl(var(--destructive))]' : pct >= 70 ? 'bg-[hsl(var(--accent))]' : 'bg-[hsl(var(--secondary))]'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-xs border-[hsl(var(--border))]"
                    onClick={() => alert('Генерация договоров — в разработке')}
                  >
                    Договоры
                  </Button>
                  <Link to={`/admin/groups/${group.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full text-xs gap-1 border-[hsl(var(--primary))] text-[hsl(var(--primary))]">
                      Подробнее
                      <ArrowRight className="w-3 h-3" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
