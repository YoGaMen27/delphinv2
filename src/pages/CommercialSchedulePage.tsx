import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import PageLayout from '@/components/pages/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Users,
  Calendar,
  Clock,
  UserCheck,
  Filter,
  X,
  ArrowRight,
  Waves,
  MapPin,
} from 'lucide-react';

function matchesAge(groupAge: string, inputAge: number): boolean {
  if (!inputAge || isNaN(inputAge)) return true;
  const match = groupAge.match(/^(\d+)(?:(\d+))?\+?$/);
  if (!match) return true;
  const min = parseInt(match[1]);
  const max = match[2] ? parseInt(match[2]) : (groupAge.includes('+') ? Infinity : min);
  return inputAge >= min && inputAge <= max;
}

// ─── Types ───────────────────────────────────────────────
interface ScheduleGroup {
  id: number;
  trainer: string;
  age: string;
  level: string;
  days: string;
  time: string;
  spots: number;
  maxSpots: number;
}

// ─── Data: all commercial groups ─────────────────────────
const SCHEDULE_GROUPS: ScheduleGroup[] = [
  { id: 1, trainer: 'Бережанский М.В.', age: '12+', level: 'Спортивное плавание', days: 'Вт, Чт', time: '19:40–20:20', spots: 5, maxSpots: 10 },
  { id: 2, trainer: 'Кашуба Е.В.', age: '7–9', level: 'С нуля', days: 'Ср, Пт', time: '19:00–19:40', spots: 3, maxSpots: 10 },
  { id: 3, trainer: 'Кашуба Е.В.', age: '7–9', level: 'С нуля', days: 'Пн, Чт', time: '19:00–19:40', spots: 2, maxSpots: 10 },
  { id: 4, trainer: 'Кашуба Е.В.', age: '8–10', level: 'С нуля', days: 'Пн, Ср, Пт', time: '20:20–21:00', spots: 4, maxSpots: 10 },
  { id: 5, trainer: 'Кашуба Е.В.', age: '8–10', level: 'Умеют плавать', days: 'Пн, Ср, Пт', time: '19:40–20:20', spots: 6, maxSpots: 10 },
  { id: 6, trainer: 'Кашуба Е.В.', age: '9–11', level: 'С нуля', days: 'Вт, Чт', time: '20:20–21:00', spots: 3, maxSpots: 10 },
  { id: 7, trainer: 'Кашуба Е.В.', age: '11–13', level: 'Умеют плавать', days: 'Вт, Чт', time: '19:40–20:20', spots: 5, maxSpots: 10 },
  { id: 8, trainer: 'Малых Е.В.', age: '7–14', level: 'Обучение плаванию', days: 'Вт, Чт', time: '13:40–14:20', spots: 4, maxSpots: 10 },
  { id: 9, trainer: 'Малых Е.В.', age: '8–13', level: 'Обучение плаванию', days: 'Пн, Ср', time: '09:15–10:00', spots: 6, maxSpots: 10 },
  { id: 10, trainer: 'Малых Е.В.', age: '7–14', level: 'Спортивное плавание', days: 'Вт, Чт, Сб', time: '15:00–15:40 (Вт,Чт), 08:30–09:15 (Сб)', spots: 2, maxSpots: 10 },
  { id: 11, trainer: 'Малых Е.В.', age: '7–14', level: 'Спортивное плавание', days: 'Пн, Ср', time: '08:30–09:15', spots: 3, maxSpots: 10 },
  { id: 12, trainer: 'Малых Е.В.', age: '7–14', level: 'Спортивное плавание', days: 'Вт, Чт, Сб', time: '14:20–15:00 (Вт,Чт), 08:30–09:15 (Сб)', spots: 4, maxSpots: 10 },
  { id: 13, trainer: 'Калашникова А.Ю.', age: '7–10', level: 'С нуля', days: 'Вт, Чт', time: '19:40–20:20', spots: 5, maxSpots: 10 },
  { id: 14, trainer: 'Калашникова А.Ю.', age: '12+', level: 'Спортивное плавание', days: 'Вт, Чт', time: '20:20–21:00', spots: 3, maxSpots: 10 },
  { id: 15, trainer: 'Вергулес И.П.', age: '7–10', level: 'Обучение плаванию', days: 'Пн, Ср, Пт', time: '13:30–14:15', spots: 4, maxSpots: 10 },
  { id: 16, trainer: 'Вергулес И.П.', age: '7–10', level: 'Обучение плаванию', days: 'Вт, Чт, Сб', time: '13:30–14:15', spots: 6, maxSpots: 10 },
  { id: 17, trainer: 'Вергулес И.П.', age: '7–10', level: 'Обучение плаванию', days: 'Пн, Ср, Пт', time: '10:00–10:40', spots: 3, maxSpots: 10 },
  { id: 18, trainer: 'Вергулес И.П.', age: '7–10', level: 'Обучение плаванию', days: 'Вт, Чт, Сб', time: '10:00–10:45 (Вт,Чт), 13:00–13:45 (Сб)', spots: 5, maxSpots: 10 },
  { id: 19, trainer: 'Яблонская Ф.Г.', age: '7–9', level: 'Обучение плаванию', days: 'Пн, Ср, Пт', time: '19:00–19:40', spots: 4, maxSpots: 10 },
  { id: 20, trainer: 'Яблонская Ф.Г.', age: '7–10', level: 'Обучение плаванию', days: 'Пн, Ср, Пт', time: '19:40–20:20', spots: 3, maxSpots: 10 },
  { id: 21, trainer: 'Яблонская Ф.Г.', age: '9–12', level: 'Обучение плаванию', days: 'Пн, Ср, Пт', time: '20:20–21:00', spots: 5, maxSpots: 10 },
  { id: 22, trainer: 'Яблонская Ф.Г.', age: '7–9', level: 'Обучение плаванию', days: 'Пн, Ср, Пт', time: '13:40–14:20', spots: 6, maxSpots: 10 },
  { id: 23, trainer: 'Яблонская Ф.Г.', age: '8–10', level: 'Обучение плаванию', days: 'Вт, Чт, Сб', time: '19:40–20:20', spots: 4, maxSpots: 10 },
  { id: 24, trainer: 'Яблонская Ф.Г.', age: '7–9', level: 'Обучение плаванию', days: 'Вс', time: '15:40–16:20', spots: 2, maxSpots: 10 },
  { id: 25, trainer: 'Литвинчук А.А.', age: '7–11', level: 'Слабо плавают', days: 'Пн, Ср, Пт', time: '19:00–19:40', spots: 5, maxSpots: 10 },
  { id: 26, trainer: 'Литвинчук А.А.', age: '12–15', level: 'Обучение плаванию', days: 'Пн, Ср, Пт', time: '19:00–19:40', spots: 3, maxSpots: 10 },
  { id: 27, trainer: 'Бережанская А.А.', age: '7–9', level: 'Умеют плавать', days: 'Вт, Чт, Пт', time: '13:40–14:20', spots: 4, maxSpots: 10 },
  { id: 28, trainer: 'Бережанская А.А.', age: '7–9', level: 'Умеют плавать', days: 'Пн, Ср, Пт', time: '10:00–10:40', spots: 6, maxSpots: 10 },
];

// ─── Filter options (derived from data) ──────────────────
const TRAINER_OPTIONS = [...new Set(SCHEDULE_GROUPS.map((g) => g.trainer))].sort();
const LEVEL_OPTIONS = [...new Set(SCHEDULE_GROUPS.map((g) => g.level))].sort();

// ─── Helpers ─────────────────────────────────────────────
function getAvailabilityBadge(spots: number, maxSpots: number) {
  const pct = (spots / maxSpots) * 100;
  if (pct > 30) {
    return (
      <Badge variant="secondary" className="text-xs gap-1 bg-[hsl(var(--secondary))]/15 text-[hsl(var(--secondary))] border-0">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[hsl(var(--secondary))]" />
        {spots} мест
      </Badge>
    );
  }
  if (pct >= 10) {
    return (
      <Badge variant="outline" className="text-xs gap-1 border-[hsl(var(--accent))]/40 text-[hsl(var(--accent))]">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[hsl(var(--accent))]" />
        {spots} мест
      </Badge>
    );
  }
  return (
    <Badge variant="destructive" className="text-xs gap-1">
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-white" />
      Заполнена
    </Badge>
  );
}

function getLevelBadgeVariant(level: string): 'default' | 'secondary' | 'outline' | 'destructive' {
  if (level.includes('Спортивное')) return 'default';
  if (level.includes('Умеют')) return 'secondary';
  if (level === 'С нуля') return 'outline';
  return 'outline';
}

// ─── Main component ──────────────────────────────────────
export default function CommercialSchedulePage() {
  const navigate = useNavigate();

  // Filters
  const [trainerFilter, setTrainerFilter] = useState<string>('all');
  const [ageFilter, setAgeFilter] = useState<number | null>(null);
  const [levelFilter, setLevelFilter] = useState<string>('all');

  // Derived: filtered groups
  const filteredGroups = useMemo(() => {
    return SCHEDULE_GROUPS.filter((g) => {
      if (trainerFilter !== 'all' && g.trainer !== trainerFilter) return false;
      if (ageFilter !== null && !matchesAge(g.age, ageFilter)) return false;
      if (levelFilter !== 'all' && g.level !== levelFilter) return false;
      return true;
    });
  }, [trainerFilter, ageFilter, levelFilter]);

  const hasActiveFilters = trainerFilter !== 'all' || ageFilter !== null || levelFilter !== 'all';
  const activeFiltersCount = [trainerFilter !== 'all', ageFilter !== null, levelFilter !== 'all'].filter(Boolean).length;

  function resetFilters() {
    setTrainerFilter('all');
    setAgeFilter(null);
    setLevelFilter('all');
  }

  // Stats
  const totalSpots = useMemo(() => filteredGroups.reduce((sum, g) => sum + g.spots, 0), [filteredGroups]);
  const fullGroups = useMemo(() => filteredGroups.filter((g) => (g.spots / g.maxSpots) * 100 < 10).length, [filteredGroups]);

  return (
    <PageLayout
      title="Расписание коммерческих групп"
      description="Полное расписание групп обучения плаванию — выберите удобное время и тренера"
      breadcrumbs={[
        { label: 'Расписание коммерческих групп' },
      ]}
    >
      <Helmet>
        <title>Расписание коммерческих групп — СШОР Дельфин</title>
      </Helmet>

      {/* ─── Info cards ─────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card className="border-[hsl(var(--border))] bg-[hsl(var(--card))]">
          <CardContent className="pt-5 pb-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
              <Waves className="w-5 h-5 text-[hsl(var(--primary))]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[hsl(var(--foreground))]">{filteredGroups.length}</p>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">групп найдено</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-[hsl(var(--border))] bg-[hsl(var(--card))]">
          <CardContent className="pt-5 pb-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[hsl(var(--secondary))]/10 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-[hsl(var(--secondary))]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[hsl(var(--foreground))]">{totalSpots}</p>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">свободных мест</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-[hsl(var(--border))] bg-[hsl(var(--card))]">
          <CardContent className="pt-5 pb-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[hsl(var(--destructive))]/10 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-[hsl(var(--destructive))]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[hsl(var(--foreground))]">{fullGroups}</p>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">групп заполнено</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ─── Filters ────────────────────────────────────── */}
      <Card className="mb-6 border-[hsl(var(--border))] bg-[hsl(var(--card))]">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Filter className="w-4 h-4 text-[hsl(var(--primary))]" />
            Фильтры
            {activeFiltersCount > 0 && (
              <Badge variant="default" className="ml-2 text-xs">
                {activeFiltersCount}
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {/* Trainer */}
            <div>
              <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">Тренер</label>
              <Select value={trainerFilter} onValueChange={setTrainerFilter}>
                <SelectTrigger className="w-full border-[hsl(var(--border))]">
                  <SelectValue placeholder="Все тренеры" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все тренеры</SelectItem>
                  {TRAINER_OPTIONS.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">Возраст ребёнка</label>
              <input
                type="number"
                min={3}
                max={18}
                value={ageFilter ?? ''}
                onChange={(e) => {
                  const val = e.target.value;
                  setAgeFilter(val ? parseInt(val) : null);
                }}
                placeholder="Введите возраст"
                className="w-full px-3 py-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]/30 focus:border-[hsl(var(--primary))] transition-colors"
              />
            </div>

            {/* Level */}
            <div>
              <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">Уровень подготовки</label>
              <Select value={levelFilter} onValueChange={setLevelFilter}>
                <SelectTrigger className="w-full border-[hsl(var(--border))]">
                  <SelectValue placeholder="Все уровни" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все уровни</SelectItem>
                  {LEVEL_OPTIONS.map((l) => (
                    <SelectItem key={l} value={l}>{l}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Reset */}
            <div className="flex items-end">
              {hasActiveFilters && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetFilters}
                  className="gap-1.5 border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]"
                >
                  <X className="w-3.5 h-3.5" />
                  Сбросить фильтры
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ─── Legend ─────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-5 mb-4 text-sm text-[hsl(var(--muted-foreground))]">
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[hsl(var(--secondary))]" />
          Много мест (&gt;30%)
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[hsl(var(--accent))]" />
          Мало мест (10–30%)
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[hsl(var(--destructive))]" />
          Группа заполнена (&lt;10%)
        </div>
      </div>

      {/* ─── Schedule table ─────────────────────────────── */}
      <Card className="border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b-[hsl(var(--border))] bg-[hsl(var(--muted))]">
                <TableHead className="text-[hsl(var(--foreground))] font-semibold w-[50px]">#</TableHead>
                <TableHead className="text-[hsl(var(--foreground))] font-semibold">Тренер</TableHead>
                <TableHead className="text-[hsl(var(--foreground))] font-semibold">Возраст</TableHead>
                <TableHead className="text-[hsl(var(--foreground))] font-semibold">Уровень</TableHead>
                <TableHead className="text-[hsl(var(--foreground))] font-semibold">Дни</TableHead>
                <TableHead className="text-[hsl(var(--foreground))] font-semibold">Время</TableHead>
                <TableHead className="text-[hsl(var(--foreground))] font-semibold">Свободно</TableHead>
                <TableHead className="text-[hsl(var(--foreground))] font-semibold text-right">Действие</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredGroups.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-10 text-[hsl(var(--muted-foreground))]">
                    <Filter className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <p className="font-medium text-[hsl(var(--foreground))] mb-1">Группы не найдены</p>
                    <p className="text-sm mb-3">Попробуйте изменить параметры фильтров</p>
                    <Button variant="outline" size="sm" onClick={resetFilters} className="border-[hsl(var(--border))]">
                      Сбросить фильтры
                    </Button>
                  </TableCell>
                </TableRow>
              ) : (
                filteredGroups.map((group, index) => (
                  <TableRow
                    key={group.id}
                    className="border-b-[hsl(var(--border))] hover:bg-[hsl(var(--muted))]/50 transition-colors"
                  >
                    <TableCell className="text-[hsl(var(--muted-foreground))] font-mono text-xs">
                      {index + 1}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-[hsl(var(--primary))] shrink-0" />
                        <span className="font-medium text-[hsl(var(--foreground))]">{group.trainer}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-[hsl(var(--foreground))]">{group.age}</TableCell>
                    <TableCell>
                      <Badge variant={getLevelBadgeVariant(group.level)} className="text-xs whitespace-nowrap">
                        {group.level}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-[hsl(var(--foreground))]">
                        <Calendar className="w-3.5 h-3.5 text-[hsl(var(--muted-foreground))] shrink-0" />
                        {group.days}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-[hsl(var(--foreground))]">
                        <Clock className="w-3.5 h-3.5 text-[hsl(var(--muted-foreground))] shrink-0" />
                        {group.time}
                      </div>
                    </TableCell>
                    <TableCell>{getAvailabilityBadge(group.spots, group.maxSpots)}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1 border-[hsl(var(--primary))] text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))] hover:text-white transition-colors"
                        onClick={() => navigate('/enrollment')}
                      >
                        Записаться
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* ─── CTA ────────────────────────────────────────── */}
      <div className="mt-8 text-center">
        <p className="text-[hsl(var(--muted-foreground))] mb-4">
          Нашли подходящую группу? Запишитесь прямо сейчас!
        </p>
        <Button
          size="lg"
          className="bg-[hsl(var(--primary))] text-white hover:bg-[hsl(var(--primary))]/90 gap-2"
          onClick={() => navigate('/enrollment')}
        >
          Перейти к записи
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </PageLayout>
  );
}
