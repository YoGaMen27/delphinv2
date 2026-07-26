import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import PageLayout from '@/components/pages/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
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
  ChevronRight,
  Send,
  AlertCircle,
  CheckCircle2,
  Waves,
  Trophy,
  Anchor,
  Sailboat,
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
interface Group {
  id: number;
  trainer: string;
  age: string;
  level: string;
  days: string;
  time: string;
  spots: number;
  maxSpots: number;
  direction: string;
}

interface FormData {
  childName: string;
  childBirthDate: string;
  parentName: string;
  phone: string;
  email: string;
  comment: string;
}

// ─── Data: all groups ────────────────────────────────────
const ALL_GROUPS: Group[] = [
  { id: 1, trainer: 'Бережанский М.В.', age: '12+', level: 'Спортивное плавание', days: 'Вт, Чт', time: '19:40–20:20', spots: 5, maxSpots: 10, direction: 'Плавание' },
  { id: 2, trainer: 'Кашуба Е.В.', age: '7–9', level: 'С нуля', days: 'Ср, Пт', time: '19:00–19:40', spots: 3, maxSpots: 10, direction: 'Плавание' },
  { id: 3, trainer: 'Кашуба Е.В.', age: '7–9', level: 'С нуля', days: 'Пн, Чт', time: '19:00–19:40', spots: 2, maxSpots: 10, direction: 'Плавание' },
  { id: 4, trainer: 'Кашуба Е.В.', age: '8–10', level: 'С нуля', days: 'Пн, Ср, Пт', time: '20:20–21:00', spots: 4, maxSpots: 10, direction: 'Плавание' },
  { id: 5, trainer: 'Кашуба Е.В.', age: '8–10', level: 'Умеют плавать', days: 'Пн, Ср, Пт', time: '19:40–20:20', spots: 6, maxSpots: 10, direction: 'Плавание' },
  { id: 6, trainer: 'Кашуба Е.В.', age: '9–11', level: 'С нуля', days: 'Вт, Чт', time: '20:20–21:00', spots: 3, maxSpots: 10, direction: 'Плавание' },
  { id: 7, trainer: 'Кашуба Е.В.', age: '11–13', level: 'Умеют плавать', days: 'Вт, Чт', time: '19:40–20:20', spots: 5, maxSpots: 10, direction: 'Плавание' },
  { id: 8, trainer: 'Малых Е.В.', age: '7–14', level: 'Обучение плаванию', days: 'Вт, Чт', time: '13:40–14:20', spots: 4, maxSpots: 10, direction: 'Плавание' },
  { id: 9, trainer: 'Малых Е.В.', age: '8–13', level: 'Обучение плаванию', days: 'Пн, Ср', time: '09:15–10:00', spots: 6, maxSpots: 10, direction: 'Плавание' },
  { id: 10, trainer: 'Малых Е.В.', age: '7–14', level: 'Спортивное плавание', days: 'Вт, Чт, Сб', time: '15:00–15:40 (Вт,Чт), 08:30–09:15 (Сб)', spots: 2, maxSpots: 10, direction: 'Плавание' },
  { id: 11, trainer: 'Малых Е.В.', age: '7–14', level: 'Спортивное плавание', days: 'Пн, Ср', time: '08:30–09:15', spots: 3, maxSpots: 10, direction: 'Плавание' },
  { id: 12, trainer: 'Малых Е.В.', age: '7–14', level: 'Спортивное плавание', days: 'Вт, Чт, Сб', time: '14:20–15:00 (Вт,Чт), 08:30–09:15 (Сб)', spots: 4, maxSpots: 10, direction: 'Плавание' },
  { id: 13, trainer: 'Калашникова А.Ю.', age: '7–10', level: 'С нуля', days: 'Вт, Чт', time: '19:40–20:20', spots: 5, maxSpots: 10, direction: 'Плавание' },
  { id: 14, trainer: 'Калашникова А.Ю.', age: '12+', level: 'Спортивное плавание', days: 'Вт, Чт', time: '20:20–21:00', spots: 3, maxSpots: 10, direction: 'Плавание' },
  { id: 15, trainer: 'Вергулес И.П.', age: '7–10', level: 'Обучение плаванию', days: 'Пн, Ср, Пт', time: '13:30–14:15', spots: 4, maxSpots: 10, direction: 'Плавание' },
  { id: 16, trainer: 'Вергулес И.П.', age: '7–10', level: 'Обучение плаванию', days: 'Вт, Чт, Сб', time: '13:30–14:15', spots: 6, maxSpots: 10, direction: 'Плавание' },
  { id: 17, trainer: 'Вергулес И.П.', age: '7–10', level: 'Обучение плаванию', days: 'Пн, Ср, Пт', time: '10:00–10:40', spots: 3, maxSpots: 10, direction: 'Плавание' },
  { id: 18, trainer: 'Вергулес И.П.', age: '7–10', level: 'Обучение плаванию', days: 'Вт, Чт, Сб', time: '10:00–10:45 (Вт,Чт), 13:00–13:45 (Сб)', spots: 5, maxSpots: 10, direction: 'Плавание' },
  { id: 19, trainer: 'Яблонская Ф.Г.', age: '7–9', level: 'Обучение плаванию', days: 'Пн, Ср, Пт', time: '19:00–19:40', spots: 4, maxSpots: 10, direction: 'Плавание' },
  { id: 20, trainer: 'Яблонская Ф.Г.', age: '7–10', level: 'Обучение плаванию', days: 'Пн, Ср, Пт', time: '19:40–20:20', spots: 3, maxSpots: 10, direction: 'Плавание' },
  { id: 21, trainer: 'Яблонская Ф.Г.', age: '9–12', level: 'Обучение плаванию', days: 'Пн, Ср, Пт', time: '20:20–21:00', spots: 5, maxSpots: 10, direction: 'Плавание' },
  { id: 22, trainer: 'Яблонская Ф.Г.', age: '7–9', level: 'Обучение плаванию', days: 'Пн, Ср, Пт', time: '13:40–14:20', spots: 6, maxSpots: 10, direction: 'Плавание' },
  { id: 23, trainer: 'Яблонская Ф.Г.', age: '8–10', level: 'Обучение плаванию', days: 'Вт, Чт, Сб', time: '19:40–20:20', spots: 4, maxSpots: 10, direction: 'Плавание' },
  { id: 24, trainer: 'Яблонская Ф.Г.', age: '7–9', level: 'Обучение плаванию', days: 'Вс', time: '15:40–16:20', spots: 2, maxSpots: 10, direction: 'Плавание' },
  { id: 25, trainer: 'Литвинчук А.А.', age: '7–11', level: 'Слабо плавают', days: 'Пн, Ср, Пт', time: '19:00–19:40', spots: 5, maxSpots: 10, direction: 'Плавание' },
  { id: 26, trainer: 'Литвинчук А.А.', age: '12–15', level: 'Обучение плаванию', days: 'Пн, Ср, Пт', time: '19:00–19:40', spots: 3, maxSpots: 10, direction: 'Плавание' },
  { id: 27, trainer: 'Бережанская А.А.', age: '7–9', level: 'Умеют плавать', days: 'Вт, Чт, Пт', time: '13:40–14:20', spots: 4, maxSpots: 10, direction: 'Плавание' },
  { id: 28, trainer: 'Бережанская А.А.', age: '7–9', level: 'Умеют плавать', days: 'Пн, Ср, Пт', time: '10:00–10:40', spots: 6, maxSpots: 10, direction: 'Плавание' },
];

// ─── Filter options ──────────────────────────────────────
const DIRECTIONS = ['Плавание', 'Водное поло', 'Гребля', 'Парусный спорт'];
const LEVEL_OPTIONS = ['С нуля', 'Умеют плавать', 'Спортивное плавание', 'Обучение плаванию', 'Слабо плавают'];
const DAYS_OPTIONS = ['Пн/Ср/Пт', 'Вт/Чт', 'Вт/Чт/Сб', 'Пн/Ср', 'Ср/Пт', 'Пн/Чт', 'Вс'];

// ─── Helpers ─────────────────────────────────────────────
function getAvailability(spots: number, maxSpots: number): { label: string; color: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' } {
  const pct = (spots / maxSpots) * 100;
  if (pct > 30) return { label: `${spots} мест`, color: 'text-green-600', variant: 'secondary' as const };
  if (pct >= 10) return { label: `${spots} мест`, color: 'text-amber-600', variant: 'outline' as const };
  return { label: 'Заполнена', color: 'text-red-600', variant: 'destructive' as const };
}

function getDirectionIcon(direction: string) {
  switch (direction) {
    case 'Плавание': return <Waves className="w-4 h-4" />;
    case 'Водное поло': return <Trophy className="w-4 h-4" />;
    case 'Гребля': return <Anchor className="w-4 h-4" />;
    case 'Парусный спорт': return <Sailboat className="w-4 h-4" />;
    default: return <Waves className="w-4 h-4" />;
  }
}

function matchesDaysFilter(groupDays: string, filterDays: string): boolean {
  const groupNormalized = groupDays.toLowerCase().replace(/ /g, '');
  switch (filterDays) {
    case 'Пн/Ср/Пт': return groupNormalized.includes('пн') && groupNormalized.includes('ср') && groupNormalized.includes('пт');
    case 'Вт/Чт': return groupNormalized.includes('вт') && groupNormalized.includes('чт') && !groupNormalized.includes('сб');
    case 'Вт/Чт/Сб': return groupNormalized.includes('вт') && groupNormalized.includes('чт') && groupNormalized.includes('сб');
    case 'Пн/Ср': return groupNormalized === 'пн,ср' || groupNormalized === 'пн,ср';
    case 'Ср/Пт': return groupNormalized === 'ср,пт';
    case 'Пн/Чт': return groupNormalized === 'пн,чт';
    case 'Вс': return groupNormalized.includes('вс');
    default: return true;
  }
}

// ─── Main component ──────────────────────────────────────
export default function EnrollmentPage() {
  const navigate = useNavigate();

  // Filters
  const [direction, setDirection] = useState<string>('all');
  const [ageFilter, setAgeFilter] = useState<number | null>(null);
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [daysFilter, setDaysFilter] = useState<string>('all');

  // Form
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null);
  const [formData, setFormData] = useState<FormData>({
    childName: '',
    childBirthDate: '',
    parentName: '',
    phone: '',
    email: '',
    comment: '',
  });
  const [submitted, setSubmitted] = useState(false);

  // Derived: filtered groups
  const filteredGroups = useMemo(() => {
    return ALL_GROUPS.filter((g) => {
      if (direction !== 'all' && g.direction !== direction) return false;
      if (ageFilter !== null && ageFilter > 0 && !matchesAge(g.age, ageFilter)) return false;
      if (levelFilter !== 'all' && g.level !== levelFilter) return false;
      if (daysFilter !== 'all' && !matchesDaysFilter(g.days, daysFilter)) return false;
      return true;
    });
  }, [direction, ageFilter, levelFilter, daysFilter]);

  // Selected group object
  const selectedGroupObj = useMemo(
    () => ALL_GROUPS.find((g) => g.id === selectedGroup) || null,
    [selectedGroup]
  );

  const hasActiveFilters = direction !== 'all' || (ageFilter !== null && ageFilter > 0) || levelFilter !== 'all' || daysFilter !== 'all';

  function resetFilters() {
    setDirection('all');
    setAgeFilter(null);
    setLevelFilter('all');
    setDaysFilter('all');
  }

  function handleFormChange(field: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const activeFiltersCount = [
    direction !== 'all',
    ageFilter !== null && ageFilter > 0,
    levelFilter !== 'all',
    daysFilter !== 'all',
  ].filter(Boolean).length;

  return (
    <PageLayout
      title="Онлайн-запись на занятия"
      description="Запишите ребёнка в группу обучения плаванию — выберите подходящее направление, тренера и расписание"
      breadcrumbs={[
        { label: 'Главная', path: '/' },
        { label: 'Онлайн-запись' },
      ]}
    >
      <Helmet>
        <title>Онлайн-запись на занятия — СШОР Дельфин</title>
      </Helmet>

      {/* ─── Direction selection ────────────────────────── */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Waves className="w-5 h-5 text-[hsl(var(--primary))]" />
          Выберите направление
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {DIRECTIONS.map((dir) => {
            const isActive = direction === dir;
            const isDisabled = dir !== 'Плавание';
            return (
              <button
                key={dir}
                onClick={() => !isDisabled && setDirection(isActive ? 'all' : dir)}
                disabled={isDisabled}
                className={`
                  relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200
                  ${isActive
                    ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary))]/5 text-[hsl(var(--primary))]'
                    : isDisabled
                      ? 'border-[hsl(var(--border))]/50 text-[hsl(var(--muted-foreground))]/40 cursor-not-allowed opacity-50'
                      : 'border-[hsl(var(--border))] text-[hsl(var(--foreground))] hover:border-[hsl(var(--primary))]/40 hover:bg-[hsl(var(--muted))]'
                  }
                `}
              >
                {getDirectionIcon(dir)}
                <span className="text-sm font-medium text-center">{dir}</span>
                {isDisabled && (
                  <span className="text-[10px] text-[hsl(var(--muted-foreground))]">Скоро</span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* ─── Filters ────────────────────────────────────── */}
      <Card className="mb-8 border-[hsl(var(--border))] bg-[hsl(var(--card))]">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">
                Возраст ребёнка
              </label>
              <input
                type="number"
                min={3}
                max={18}
                value={ageFilter ?? ''}
                onChange={(e) => {
                  const val = e.target.value;
                  setAgeFilter(val ? parseInt(val) : null);
                }}
                placeholder="Введите возраст (например, 8)"
                className="w-full px-3 py-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]/30 focus:border-[hsl(var(--primary))] transition-colors"
              />
              {ageFilter !== null && ageFilter > 0 && (
                <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">
                  Показаны группы для возраста {ageFilter} лет
                </p>
              )}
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

            {/* Days */}
            <div>
              <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">Дни недели</label>
              <Select value={daysFilter} onValueChange={setDaysFilter}>
                <SelectTrigger className="w-full border-[hsl(var(--border))]">
                  <SelectValue placeholder="Все дни" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все дни</SelectItem>
                  {DAYS_OPTIONS.map((d) => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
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

      {/* ─── Results count ──────────────────────────────── */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-[hsl(var(--muted-foreground))]">
          Найдено групп: <span className="font-medium text-[hsl(var(--foreground))]">{filteredGroups.length}</span>
        </p>
        <Button
          variant="ghost"
          size="sm"
          className="text-[hsl(var(--primary))] gap-1"
          onClick={() => navigate('/schedule')}
        >
          Полное расписание
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {/* ─── Groups table ───────────────────────────────── */}
      {filteredGroups.length > 0 ? (
        <Card className="mb-10 border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-b-[hsl(var(--border))]">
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
                {filteredGroups.map((group) => {
                  const availability = getAvailability(group.spots, group.maxSpots);
                  const isSelected = selectedGroup === group.id;
                  return (
                    <TableRow
                      key={group.id}
                      className={`
                        border-b-[hsl(var(--border))] cursor-pointer transition-colors
                        ${isSelected ? 'bg-[hsl(var(--primary))]/5' : 'hover:bg-[hsl(var(--muted))]'}
                      `}
                      onClick={() => setSelectedGroup(group.id)}
                    >
                      <TableCell className="font-medium text-[hsl(var(--foreground))]">
                        <div className="flex items-center gap-2">
                          <UserCheck className="w-4 h-4 text-[hsl(var(--primary))] shrink-0" />
                          {group.trainer}
                        </div>
                      </TableCell>
                      <TableCell className="text-[hsl(var(--foreground))]">{group.age}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]">
                          {group.level}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-[hsl(var(--foreground))]">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[hsl(var(--muted-foreground))] shrink-0" />
                          {group.days}
                        </div>
                      </TableCell>
                      <TableCell className="text-[hsl(var(--foreground))]">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[hsl(var(--muted-foreground))] shrink-0" />
                          {group.time}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={availability.variant}
                          className={`text-xs ${availability.color}`}
                        >
                          <Users className="w-3 h-3 mr-1" />
                          {availability.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant={isSelected ? 'default' : 'outline'}
                          size="sm"
                          className={isSelected ? 'bg-[hsl(var(--primary))]' : 'border-[hsl(var(--border))]'}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedGroup(group.id);
                          }}
                        >
                          {isSelected ? 'Выбрано' : 'Выбрать'}
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </Card>
      ) : (
        <Card className="mb-10 border-[hsl(var(--border))] bg-[hsl(var(--card))] p-8 text-center">
          <AlertCircle className="w-10 h-10 text-[hsl(var(--muted-foreground))] mx-auto mb-3" />
          <p className="text-[hsl(var(--foreground))] font-medium mb-1">Группы не найдены</p>
          <p className="text-sm text-[hsl(var(--muted-foreground))] mb-4">
            Попробуйте изменить параметры фильтров
          </p>
          <Button variant="outline" onClick={resetFilters} className="border-[hsl(var(--border))]">
            Сбросить фильтры
          </Button>
        </Card>
      )}

      {/* ─── Enrollment form ────────────────────────────── */}
      {selectedGroupObj && !submitted && (
        <Card className="border-[hsl(var(--border))] bg-[hsl(var(--card))] mb-10" id="enrollment-form">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Send className="w-5 h-5 text-[hsl(var(--primary))]" />
              Форма записи
            </CardTitle>
            <CardDescription className="text-[hsl(var(--muted-foreground))]">
              Заполните данные для записи в выбранную группу
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Selected group info */}
            <div className="bg-[hsl(var(--muted))] rounded-lg p-4 mb-6 border border-[hsl(var(--border))]">
              <p className="text-sm font-medium text-[hsl(var(--foreground))] mb-2">Выбранная группа:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-sm">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-[hsl(var(--primary))]" />
                  <span className="text-[hsl(var(--foreground))]">{selectedGroupObj.trainer}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[hsl(var(--primary))]" />
                  <span className="text-[hsl(var(--foreground))]">{selectedGroupObj.days}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[hsl(var(--primary))]" />
                  <span className="text-[hsl(var(--foreground))]">{selectedGroupObj.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[hsl(var(--primary))]" />
                  <Badge variant="secondary" className="text-xs">
                    {selectedGroupObj.spots} свободно
                  </Badge>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Child name */}
                <div>
                  <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">
                    ФИО ребёнка <span className="text-[hsl(var(--destructive))]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.childName}
                    onChange={(e) => handleFormChange('childName', e.target.value)}
                    placeholder="Иванов Иван Иванович"
                    className="w-full px-3 py-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]/30 focus:border-[hsl(var(--primary))] transition-colors"
                  />
                </div>

                {/* Child birth date */}
                <div>
                  <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">
                    Дата рождения <span className="text-[hsl(var(--destructive))]">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.childBirthDate}
                    onChange={(e) => handleFormChange('childBirthDate', e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]/30 focus:border-[hsl(var(--primary))] transition-colors"
                  />
                </div>

                {/* Parent name */}
                <div>
                  <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">
                    ФИО родителя / законного представителя <span className="text-[hsl(var(--destructive))]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.parentName}
                    onChange={(e) => handleFormChange('parentName', e.target.value)}
                    placeholder="Иванова Мария Сергеевна"
                    className="w-full px-3 py-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]/30 focus:border-[hsl(var(--primary))] transition-colors"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">
                    Телефон <span className="text-[hsl(var(--destructive))]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => handleFormChange('phone', e.target.value)}
                    placeholder="+7 (999) 999-99-99"
                    className="w-full px-3 py-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]/30 focus:border-[hsl(var(--primary))] transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleFormChange('email', e.target.value)}
                    placeholder="parent@example.com"
                    className="w-full px-3 py-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]/30 focus:border-[hsl(var(--primary))] transition-colors"
                  />
                </div>

                {/* Comment */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">
                    Комментарий
                  </label>
                  <textarea
                    rows={3}
                    value={formData.comment}
                    onChange={(e) => handleFormChange('comment', e.target.value)}
                    placeholder="Дополнительная информация, пожелания..."
                    className="w-full px-3 py-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]/30 focus:border-[hsl(var(--primary))] transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  size="lg"
                  className="bg-[hsl(var(--primary))] text-white hover:bg-[hsl(var(--primary))]/90 gap-2"
                >
                  <Send className="w-4 h-4" />
                  Записаться
                </Button>
              </div>

              <p className="text-xs text-[hsl(var(--muted-foreground))] mt-3">
                Нажимая кнопку «Записаться», вы соглашаетесь с обработкой персональных данных.
                Администратор свяжется с вами для подтверждения записи.
              </p>
            </form>
          </CardContent>
        </Card>
      )}

      {/* ─── Success message ────────────────────────────── */}
      {submitted && (
        <Card className="border-[hsl(var(--border))] bg-[hsl(var(--card))] mb-10">
          <CardContent className="pt-8 pb-8 text-center">
            <div className="w-16 h-16 rounded-full bg-[hsl(var(--secondary))]/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-[hsl(var(--secondary))]" />
            </div>
            <h3 className="text-xl font-semibold text-[hsl(var(--foreground))] mb-2">
              Заявка отправлена!
            </h3>
            <p className="text-[hsl(var(--muted-foreground))] max-w-md mx-auto mb-6">
              Спасибо за обращение. Администратор СШОР «Дельфин» свяжется с вами в ближайшее время
              для подтверждения записи и уточнения деталей.
            </p>
            <div className="bg-[hsl(var(--muted))] rounded-lg p-4 max-w-md mx-auto text-left border border-[hsl(var(--border))]">
              <p className="text-sm text-[hsl(var(--foreground))] mb-1">
                <span className="font-medium">Ребёнок:</span> {formData.childName}
              </p>
              <p className="text-sm text-[hsl(var(--foreground))] mb-1">
                <span className="font-medium">Группа:</span> {selectedGroupObj?.trainer}, {selectedGroupObj?.days}, {selectedGroupObj?.time}
              </p>
              <p className="text-sm text-[hsl(var(--foreground))]">
                <span className="font-medium">Телефон:</span> {formData.phone}
              </p>
            </div>
            <div className="flex gap-3 justify-center mt-6">
              <Button
                variant="outline"
                onClick={() => {
                  setSubmitted(false);
                  setSelectedGroup(null);
                  setFormData({ childName: '', childBirthDate: '', parentName: '', phone: '', email: '', comment: '' });
                }}
                className="border-[hsl(var(--border))]"
              >
                Новая запись
              </Button>
              <Button
                onClick={() => navigate('/')}
                className="bg-[hsl(var(--primary))] text-white hover:bg-[hsl(var(--primary))]/90"
              >
                На главную
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* ─── Legend ─────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-4 text-sm text-[hsl(var(--muted-foreground))]">
        <span className="font-medium text-[hsl(var(--foreground))]">Легенда:</span>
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
    </PageLayout>
  );
}
