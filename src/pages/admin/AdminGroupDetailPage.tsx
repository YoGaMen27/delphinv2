import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  Users,
  Calendar,
  Clock,
  MapPin,
  UserCheck,
  Plus,
  FileText,
} from 'lucide-react';

interface Child {
  id: number;
  name: string;
  age: number;
  parentName: string;
  phone: string;
  status: 'studying' | 'contract' | 'paused';
}

const GROUP_DATA = {
  id: 1,
  name: 'Группа Кашуба Е.В. (7-9, с нуля)',
  trainer: 'Кашуба Е.В.',
  ageFrom: 7,
  ageTo: 9,
  level: 'С нуля',
  days: 'Среда, Пятница',
  time: '19:00–19:40',
  place: 'Бассейн, дорожка 1-2',
  maxSize: 10,
  enrolled: 7,
  status: 'open' as const,
};

const CHILDREN: Child[] = [
  { id: 1, name: 'Петров Иван', age: 8, parentName: 'Петрова А.С.', phone: '+7 (999) 123-45-67', status: 'studying' },
  { id: 2, name: 'Сидорова Анна', age: 9, parentName: 'Сидоров М.П.', phone: '+7 (999) 234-56-78', status: 'studying' },
  { id: 3, name: 'Козлов Дмитрий', age: 7, parentName: 'Козлова Е.В.', phone: '+7 (999) 345-67-89', status: 'contract' },
  { id: 4, name: 'Новикова София', age: 8, parentName: 'Новиков А.В.', phone: '+7 (999) 456-78-90', status: 'studying' },
  { id: 5, name: 'Морозов Артём', age: 9, parentName: 'Морозова К.И.', phone: '+7 (999) 567-89-01', status: 'studying' },
  { id: 6, name: 'Волкова Мария', age: 7, parentName: 'Волков Д.А.', phone: '+7 (999) 678-90-12', status: 'paused' },
  { id: 7, name: 'Лебедев Максим', age: 8, parentName: 'Лебедева О.Н.', phone: '+7 (999) 789-01-23', status: 'studying' },
];

function ChildStatusBadge({ status }: { status: Child['status'] }) {
  const config = {
    studying: { label: 'Обучается', className: 'bg-[hsl(var(--secondary))]/10 text-[hsl(var(--secondary))]' },
    contract: { label: 'Договор', className: 'bg-purple-100 text-purple-700' },
    paused: { label: 'Приостановлено', className: 'bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]' },
  };
  const c = config[status];
  return <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${c.className}`}>{c.label}</span>;
}

export default function AdminGroupDetailPage() {
  const { id } = useParams<{ id: string }>();
  const free = GROUP_DATA.maxSize - GROUP_DATA.enrolled;

  return (
    <div className="space-y-6">
      {/* Back + Header */}
      <div>
        <Link to="/admin/groups" className="inline-flex items-center gap-1 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] mb-3">
          <ArrowLeft className="w-4 h-4" />
          Назад к группам
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-[hsl(var(--foreground))]">{GROUP_DATA.name}</h2>
            <p className="text-sm text-[hsl(var(--primary))]">{GROUP_DATA.trainer}</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => alert('Генерация договоров — в разработке')}
            >
              <FileText className="w-4 h-4" />
              Договоры
            </Button>
            <Button
              className="bg-[hsl(var(--primary))] text-white gap-2"
              onClick={() => alert('Добавление ребёнка — в разработке')}
            >
              <Plus className="w-4 h-4" />
              Добавить
            </Button>
          </div>
        </div>
      </div>

      {/* Info cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-[hsl(var(--border))]">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[hsl(var(--primary))]/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-[hsl(var(--primary))]" />
            </div>
            <div>
              <p className="text-lg font-bold text-[hsl(var(--foreground))]">{GROUP_DATA.enrolled} / {GROUP_DATA.maxSize}</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">{free > 0 ? `${free} свободно` : 'Заполнена'}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-[hsl(var(--border))]">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[hsl(var(--secondary))]/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-[hsl(var(--secondary))]" />
            </div>
            <div>
              <p className="text-sm font-medium text-[hsl(var(--foreground))]">{GROUP_DATA.days}</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Дни занятий</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-[hsl(var(--border))]">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[hsl(var(--accent))]/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-[hsl(var(--accent))]" />
            </div>
            <div>
              <p className="text-sm font-medium text-[hsl(var(--foreground))]">{GROUP_DATA.time}</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Время</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-[hsl(var(--border))]">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-[hsl(var(--foreground))]">{GROUP_DATA.place}</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Место</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Children table */}
      <Card className="border-[hsl(var(--border))]">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-[hsl(var(--primary))]" />
            Дети в группе ({CHILDREN.length})
          </CardTitle>
          <Badge variant="outline" className="text-[hsl(var(--muted-foreground))]">
            ID группы: {id}
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[hsl(var(--border))]">
                  <th className="text-left py-3 px-4 text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase">№</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase">ФИО</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase">Возраст</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase">Родитель</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase">Телефон</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase">Статус</th>
                </tr>
              </thead>
              <tbody>
                {CHILDREN.map((child, i) => (
                  <tr key={child.id} className="border-b border-[hsl(var(--border))]/50 hover:bg-[hsl(var(--muted))]/40">
                    <td className="py-3 px-4 text-sm text-[hsl(var(--muted-foreground))]">{i + 1}</td>
                    <td className="py-3 px-4 text-sm font-medium text-[hsl(var(--foreground))]">{child.name}</td>
                    <td className="py-3 px-4 text-sm text-[hsl(var(--foreground))]">{child.age} лет</td>
                    <td className="py-3 px-4 text-sm text-[hsl(var(--foreground))]">{child.parentName}</td>
                    <td className="py-3 px-4 text-sm text-[hsl(var(--muted-foreground))]">{child.phone}</td>
                    <td className="py-3 px-4"><ChildStatusBadge status={child.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
