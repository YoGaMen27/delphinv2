import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ClipboardList,
  Users,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  Clock,
} from 'lucide-react';

const stats = [
  { label: 'Новые заявки', value: 12, icon: ClipboardList, color: 'text-[hsl(var(--primary))]', bg: 'bg-[hsl(var(--primary))]/10' },
  { label: 'Всего заявок', value: 156, icon: Users, color: 'text-[hsl(var(--secondary))]', bg: 'bg-[hsl(var(--secondary))]/10' },
  { label: 'Активные группы', value: 8, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Требуют уточнения', value: 3, icon: AlertCircle, color: 'text-[hsl(var(--accent))]', bg: 'bg-[hsl(var(--accent))]/10' },
];

const recentApplications = [
  { id: 1, childName: 'Петров Иван', parentName: 'Петрова А.С.', age: 8, trainer: 'Кашуба Е.В.', status: 'new', date: '06.07.2026' },
  { id: 2, childName: 'Сидорова Анна', parentName: 'Сидоров М.П.', age: 10, trainer: 'Малых Е.В.', status: 'new', date: '06.07.2026' },
  { id: 3, childName: 'Козлов Дмитрий', parentName: 'Козлова Е.В.', age: 7, trainer: 'Яблонская Ф.Г.', status: 'clarify', date: '05.07.2026' },
  { id: 4, childName: 'Новикова София', parentName: 'Новиков А.В.', age: 9, trainer: 'Вергулес И.П.', status: 'contract', date: '05.07.2026' },
  { id: 5, childName: 'Морозов Артём', parentName: 'Морозова К.И.', age: 12, trainer: 'Бережанский М.В.', status: 'studying', date: '04.07.2026' },
];

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; className: string }> = {
    new: { label: 'Новая', className: 'bg-[hsl(var(--primary))]/10 text-[hsl(var(--primary))]' },
    clarify: { label: 'Уточнение', className: 'bg-[hsl(var(--accent))]/10 text-[hsl(var(--accent))]' },
    contract: { label: 'Договор', className: 'bg-purple-100 text-purple-700' },
    studying: { label: 'Обучается', className: 'bg-[hsl(var(--secondary))]/10 text-[hsl(var(--secondary))]' },
    paused: { label: 'Приостановлено', className: 'bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]' },
  };
  const c = config[status] || config.new;
  return <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${c.className}`}>{c.label}</span>;
}

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <Card key={i} className="border-[hsl(var(--border))]">
            <CardContent className="p-5 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center`}>
                <s.icon className={`w-6 h-6 ${s.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-[hsl(var(--foreground))]">{s.value}</p>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent applications */}
      <Card className="border-[hsl(var(--border))]">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Clock className="w-5 h-5 text-[hsl(var(--primary))]" />
            Последние заявки
          </CardTitle>
          <Link to="/admin/applications" className="text-sm text-[hsl(var(--primary))] hover:underline flex items-center gap-1">
            Все заявки <ArrowRight className="w-4 h-4" />
          </Link>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[hsl(var(--border))]">
                  <th className="text-left py-3 px-4 text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase">№</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase">Ребёнок</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase">Возраст</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase">Тренер</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase">Статус</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[hsl(var(--muted-foreground))] uppercase">Дата</th>
                </tr>
              </thead>
              <tbody>
                {recentApplications.map((app) => (
                  <tr key={app.id} className="border-b border-[hsl(var(--border))]/50 hover:bg-[hsl(var(--muted))]/40">
                    <td className="py-3 px-4 text-sm text-[hsl(var(--muted-foreground))]">#{app.id}</td>
                    <td className="py-3 px-4">
                      <p className="text-sm font-medium text-[hsl(var(--foreground))]">{app.childName}</p>
                      <p className="text-xs text-[hsl(var(--muted-foreground))]">{app.parentName}</p>
                    </td>
                    <td className="py-3 px-4 text-sm text-[hsl(var(--foreground))]">{app.age} лет</td>
                    <td className="py-3 px-4 text-sm text-[hsl(var(--foreground))]">{app.trainer}</td>
                    <td className="py-3 px-4"><StatusBadge status={app.status} /></td>
                    <td className="py-3 px-4 text-sm text-[hsl(var(--muted-foreground))]">{app.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link to="/admin/applications" className="block">
          <Card className="border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/40 hover:shadow-md transition-all">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[hsl(var(--primary))]/10 flex items-center justify-center">
                <ClipboardList className="w-6 h-6 text-[hsl(var(--primary))]" />
              </div>
              <div>
                <p className="font-medium text-[hsl(var(--foreground))]">Управление заявками</p>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">Канбан-доска</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link to="/admin/groups" className="block">
          <Card className="border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/40 hover:shadow-md transition-all">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[hsl(var(--secondary))]/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-[hsl(var(--secondary))]" />
              </div>
              <div>
                <p className="font-medium text-[hsl(var(--foreground))]">Группы</p>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">8 активных групп</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Card className="border-[hsl(var(--border))]">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[hsl(var(--accent))]/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[hsl(var(--accent))]" />
            </div>
            <div>
              <p className="font-medium text-[hsl(var(--foreground))]">Статистика</p>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">В разработке</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
