import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Search,
  Filter,
  User,
  Phone,
  Calendar,
  MessageSquare,
  Mail,
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────
type AppStatus = 'new' | 'clarify' | 'contract' | 'studying' | 'paused';

interface Application {
  id: number;
  childName: string;
  parentName: string;
  phone: string;
  email: string;
  childAge: number;
  trainer: string;
  level: string;
  status: AppStatus;
  date: string;
  comment?: string;
}

// ─── Columns config ──────────────────────────────────────
const columns: { id: AppStatus; label: string; color: string; bg: string }[] = [
  { id: 'new', label: 'Новые', color: 'border-l-[hsl(var(--primary))]', bg: 'bg-[hsl(var(--primary))]/5' },
  { id: 'clarify', label: 'Требует уточнения', color: 'border-l-[hsl(var(--accent))]', bg: 'bg-[hsl(var(--accent))]/5' },
  { id: 'contract', label: 'Договор', color: 'border-l-purple-500', bg: 'bg-purple-50' },
  { id: 'studying', label: 'Обучается', color: 'border-l-[hsl(var(--secondary))]', bg: 'bg-[hsl(var(--secondary))]/5' },
  { id: 'paused', label: 'Приостановлено', color: 'border-l-[hsl(var(--muted-foreground))]', bg: 'bg-[hsl(var(--muted))]' },
];

// ─── Mock data ───────────────────────────────────────────
const INITIAL_APPS: Application[] = [
  // Существующие записи (id 101–108)
  { id: 101, childName: 'Петров Иван', parentName: 'Петрова Анна Сергеевна', phone: '+7 (999) 123-45-67', email: 'petrova@mail.ru', childAge: 8, trainer: 'Кашуба Е.В.', level: 'С нуля', status: 'new', date: '06.07.2026' },
  { id: 102, childName: 'Сидорова Анна', parentName: 'Сидоров Михаил Петрович', phone: '+7 (999) 234-56-78', email: 'sidorov@mail.ru', childAge: 10, trainer: 'Малых Е.В.', level: 'Обучение', status: 'new', date: '06.07.2026' },
  { id: 103, childName: 'Козлов Дмитрий', parentName: 'Козлова Елена Викторовна', phone: '+7 (999) 345-67-89', email: 'kozlova@mail.ru', childAge: 7, trainer: 'Яблонская Ф.Г.', level: 'С нуля', status: 'clarify', date: '05.07.2026', comment: 'Нужна справка от педиатра' },
  { id: 104, childName: 'Новикова София', parentName: 'Новиков Алексей Владимирович', phone: '+7 (999) 456-78-90', email: 'novikov@mail.ru', childAge: 9, trainer: 'Вергулес И.П.', level: 'Умеют плавать', status: 'contract', date: '05.07.2026' },
  { id: 105, childName: 'Морозов Артём', parentName: 'Морозова Ксения Игоревна', phone: '+7 (999) 567-89-01', email: 'morozova@mail.ru', childAge: 12, trainer: 'Бережанский М.В.', level: 'Спортивное', status: 'studying', date: '04.07.2026' },
  { id: 106, childName: 'Волкова Мария', parentName: 'Волков Денис Андреевич', phone: '+7 (999) 678-90-12', email: 'volkov@mail.ru', childAge: 6, trainer: 'Калашникова А.Ю.', level: 'С нуля', status: 'new', date: '06.07.2026' },
  { id: 107, childName: 'Лебедев Максим', parentName: 'Лебедева Ольга Николаевна', phone: '+7 (999) 789-01-23', email: 'lebedeva@mail.ru', childAge: 11, trainer: 'Литвинчук А.А.', level: 'Слабо плавают', status: 'clarify', date: '03.07.2026', comment: 'Уточнить уровень подготовки' },
  { id: 108, childName: 'Семёнова Ева', parentName: 'Семёнов Игорь Васильевич', phone: '+7 (999) 890-12-34', email: 'semenov@mail.ru', childAge: 7, trainer: 'Бережанская А.А.', level: 'Умеют плавать', status: 'paused', date: '01.07.2026', comment: 'Больничный до 15 июля' },

  // Дополнительные записи для тестирования (id 109–130)
  { id: 109, childName: 'Иванова Алиса', parentName: 'Иванов Петр Сергеевич', phone: '+7 (999) 111-22-33', email: 'ivanov@mail.ru', childAge: 9, trainer: 'Кашуба Е.В.', level: 'Обучение', status: 'new', date: '06.07.2026' },
  { id: 110, childName: 'Крылов Никита', parentName: 'Крылова Екатерина Дмитриевна', phone: '+7 (999) 222-33-44', email: 'krylova@mail.ru', childAge: 8, trainer: 'Малых Е.В.', level: 'Слабо плавают', status: 'clarify', date: '05.07.2026', comment: 'Уточнить опыт занятий' },
  { id: 111, childName: 'Белова Анна', parentName: 'Белов Александр Иванович', phone: '+7 (999) 333-44-55', email: 'belov@mail.ru', childAge: 10, trainer: 'Яблонская Ф.Г.', level: 'Умеют плавать', status: 'contract', date: '04.07.2026' },
  { id: 112, childName: 'Григорьев Федор', parentName: 'Григорьева Наталья Павловна', phone: '+7 (999) 444-55-66', email: 'grigorieva@mail.ru', childAge: 7, trainer: 'Вергулес И.П.', level: 'С нуля', status: 'studying', date: '03.07.2026' },
  { id: 113, childName: 'Орлов Никита', parentName: 'Орлова Светлана Олеговна', phone: '+7 (999) 555-66-77', email: 'orlova@mail.ru', childAge: 11, trainer: 'Бережанский М.В.', level: 'Спортивное', status: 'paused', date: '02.07.2026', comment: 'Травма, восстановление' },
  { id: 114, childName: 'Соколова Вера', parentName: 'Соколов Владимир Петрович', phone: '+7 (999) 666-77-88', email: 'sokolov@mail.ru', childAge: 6, trainer: 'Калашникова А.Ю.', level: 'С нуля', status: 'new', date: '01.07.2026' },
  { id: 115, childName: 'Васильев Илья', parentName: 'Васильева Татьяна Михайловна', phone: '+7 (999) 777-88-99', email: 'vasilieva@mail.ru', childAge: 12, trainer: 'Литвинчук А.А.', level: 'Обучение', status: 'clarify', date: '30.06.2026', comment: 'Проверить документы' },
  { id: 116, childName: 'Петрова Кира', parentName: 'Петров Артем Сергеевич', phone: '+7 (999) 888-99-00', email: 'petrovartem@mail.ru', childAge: 8, trainer: 'Бережанская А.А.', level: 'Умеют плавать', status: 'contract', date: '29.06.2026' },
  { id: 117, childName: 'Михайлов Александр', parentName: 'Михайлова Ольга Ивановна', phone: '+7 (999) 999-00-11', email: 'mihailova@mail.ru', childAge: 9, trainer: 'Кашуба Е.В.', level: 'Слабо плавают', status: 'studying', date: '28.06.2026' },
  { id: 118, childName: 'Егорова Дарья', parentName: 'Егоров Дмитрий Николаевич', phone: '+7 (999) 000-11-22', email: 'egorov@mail.ru', childAge: 10, trainer: 'Малых Е.В.', level: 'Спортивное', status: 'new', date: '27.06.2026' },
  { id: 119, childName: 'Тимофеев Игорь', parentName: 'Тимофеева Елена Алексеевна', phone: '+7 (999) 010-20-30', email: 'timofeeva@mail.ru', childAge: 7, trainer: 'Яблонская Ф.Г.', level: 'С нуля', status: 'paused', date: '26.06.2026', comment: 'Ожидание медсправки' },
  { id: 120, childName: 'Федорова Полина', parentName: 'Федоров Сергей Игоревич', phone: '+7 (999) 121-31-41', email: 'fedorov@mail.ru', childAge: 11, trainer: 'Вергулес И.П.', level: 'Обучение', status: 'clarify', date: '25.06.2026', comment: 'Уточнить расписание' },
  { id: 121, childName: 'Андреев Максим', parentName: 'Андреева Юлия Андреевна', phone: '+7 (999) 232-42-52', email: 'andreeva@mail.ru', childAge: 12, trainer: 'Бережанский М.В.', level: 'Умеют плавать', status: 'contract', date: '24.06.2026' },
  { id: 122, childName: 'Романова Зоя', parentName: 'Романов Павел Викторович', phone: '+7 (999) 343-53-63', email: 'romanov@mail.ru', childAge: 6, trainer: 'Калашникова А.Ю.', level: 'С нуля', status: 'studying', date: '23.06.2026' },
  { id: 123, childName: 'Никифоров Арсений', parentName: 'Никифорова Марина Сергеевна', phone: '+7 (999) 454-64-74', email: 'nikiforova@mail.ru', childAge: 8, trainer: 'Литвинчук А.А.', level: 'Слабо плавают', status: 'new', date: '22.06.2026' },
  { id: 124, childName: 'Карпова Елизавета', parentName: 'Карпов Алексей Владимирович', phone: '+7 (999) 565-75-85', email: 'karpov@mail.ru', childAge: 9, trainer: 'Бережанская А.А.', level: 'Спортивное', status: 'paused', date: '21.06.2026', comment: 'Каникулы до августа' },
  { id: 125, childName: 'Кузьмин Даниил', parentName: 'Кузьмина Татьяна Олеговна', phone: '+7 (999) 676-86-96', email: 'kuzmina@mail.ru', childAge: 10, trainer: 'Кашуба Е.В.', level: 'Обучение', status: 'clarify', date: '20.06.2026' },
  { id: 126, childName: 'Смирнова Варвара', parentName: 'Смирнов Илья Владимирович', phone: '+7 (999) 787-97-07', email: 'smirnov@mail.ru', childAge: 7, trainer: 'Малых Е.В.', level: 'Умеют плавать', status: 'contract', date: '19.06.2026' },
  { id: 127, childName: 'Виноградов Степан', parentName: 'Виноградова Анна Викторовна', phone: '+7 (999) 898-08-18', email: 'vinogradova@mail.ru', childAge: 11, trainer: 'Яблонская Ф.Г.', level: 'С нуля', status: 'studying', date: '18.06.2026' },
  { id: 128, childName: 'Куликова Антонина', parentName: 'Куликов Денис Александрович', phone: '+7 (999) 909-19-29', email: 'kulikov@mail.ru', childAge: 6, trainer: 'Вергулес И.П.', level: 'Слабо плавают', status: 'new', date: '17.06.2026' },
  { id: 129, childName: 'Афанасьев Иван', parentName: 'Афанасьева Елена Петровна', phone: '+7 (999) 010-20-31', email: 'afanasieva@mail.ru', childAge: 12, trainer: 'Бережанский М.В.', level: 'Спортивное', status: 'paused', date: '16.06.2026', comment: 'Переезд' },
  { id: 130, childName: 'Гаврилова Екатерина', parentName: 'Гаврилов Олег Николаевич', phone: '+7 (999) 121-32-42', email: 'gavrilov@mail.ru', childAge: 8, trainer: 'Калашникова А.Ю.', level: 'Обучение', status: 'clarify', date: '15.06.2026', comment: 'Уточнить группу' },
];

// ─── Helpers ─────────────────────────────────────────────
function StatusDot({ status }: { status: AppStatus }) {
  const colors: Record<AppStatus, string> = {
    new: 'bg-[hsl(var(--primary))]',
    clarify: 'bg-[hsl(var(--accent))]',
    contract: 'bg-purple-500',
    studying: 'bg-[hsl(var(--secondary))]',
    paused: 'bg-[hsl(var(--muted-foreground))]',
  };
  return <span className={`inline-block w-2 h-2 rounded-full ${colors[status]}`} />;
}

// ─── Main component ──────────────────────────────────────
export default function AdminApplicationsPage() {
  const [apps, setApps] = useState<Application[]>(INITIAL_APPS);
  const [search, setSearch] = useState('');
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  // Filter
  const filteredApps = apps.filter((a) =>
    search
      ? a.childName.toLowerCase().includes(search.toLowerCase()) ||
        a.parentName.toLowerCase().includes(search.toLowerCase()) ||
        a.trainer.toLowerCase().includes(search.toLowerCase())
      : true
  );

  // Move app to another column
  function moveApp(appId: number, newStatus: AppStatus) {
    setApps((prev) => prev.map((a) => (a.id === appId ? { ...a, status: newStatus } : a)));
    // setMoveTarget(null);
  }

  const appsByColumn = (status: AppStatus) => filteredApps.filter((a) => a.status === status);

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[hsl(var(--muted-foreground))]" />
          <Input
            placeholder="Поиск по имени, тренеру..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 border-[hsl(var(--border))]"
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))]">
          <Filter className="w-4 h-4" />
          Всего: {filteredApps.length} заявок
        </div>
      </div>

      {/* Kanban board */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((col) => {
          const colApps = appsByColumn(col.id);
          return (
            <div key={col.id} className="w-80 shrink-0">
              {/* Column header */}
              <div className={`flex items-center justify-between px-3 py-2 rounded-t-xl border-l-4 ${col.color} ${col.bg}`}>
                <div className="flex items-center gap-2">
                  <StatusDot status={col.id} />
                  <span className="font-semibold text-sm text-[hsl(var(--foreground))]">{col.label}</span>
                </div>
                <span className="text-xs font-medium text-[hsl(var(--muted-foreground))] bg-white/60 px-2 py-0.5 rounded-full">
                  {colApps.length}
                </span>
              </div>

              {/* Cards */}
              <div className="space-y-2 pt-2">
                {colApps.map((app) => (
                  <Card
                    key={app.id}
                    className="border-[hsl(var(--border))] hover:shadow-md transition-all cursor-pointer"
                    onClick={() => setSelectedApp(app)}
                  >
                    <CardContent className="p-3 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-medium text-sm text-[hsl(var(--foreground))]">{app.childName}</p>
                          <p className="text-xs text-[hsl(var(--muted-foreground))]">{app.parentName}</p>
                        </div>
                        <span className="text-xs text-[hsl(var(--muted-foreground))] shrink-0">#{app.id}</span>
                      </div>

                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-[hsl(var(--muted-foreground))]">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />{app.childAge} лет
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />{app.date}
                        </span>
                      </div>

                      <p className="text-xs font-medium text-[hsl(var(--primary))]">{app.trainer}</p>

                      {app.comment && (
                        <p className="text-xs text-[hsl(var(--accent))] flex items-start gap-1">
                          <MessageSquare className="w-3 h-3 shrink-0 mt-0.5" />
                          {app.comment}
                        </p>
                      )}

                      {/* Move buttons */}
                      <div className="flex gap-1 pt-1">
                        {columns
                          .filter((c) => c.id !== app.status)
                          .map((c) => (
                            <button
                              key={c.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                moveApp(app.id, c.id);
                              }}
                              className="text-[10px] px-2 py-1 rounded-md bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--primary))] hover:text-white transition-colors"
                              title={`Переместить в «${c.label}»`}
                            >
                              {c.label}
                            </button>
                          ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {colApps.length === 0 && (
                  <div className="text-center py-8 text-sm text-[hsl(var(--muted-foreground))]">
                    Нет заявок
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setSelectedApp(null)}>
          <div className="bg-[hsl(var(--card))] rounded-2xl shadow-xl max-w-lg w-full mx-4 max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-[hsl(var(--foreground))]">{selectedApp.childName}</h3>
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">Заявка #{selectedApp.id}</p>
                </div>
                <button onClick={() => setSelectedApp(null)} className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]">✕</button>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[hsl(var(--primary))]" />
                  <span className="text-[hsl(var(--muted-foreground))]">Родитель:</span>
                  <span className="text-[hsl(var(--foreground))]">{selectedApp.parentName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[hsl(var(--primary))]" />
                  <span className="text-[hsl(var(--foreground))]">{selectedApp.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[hsl(var(--primary))]" />
                  <span className="text-[hsl(var(--foreground))]">{selectedApp.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[hsl(var(--primary))]" />
                  <span className="text-[hsl(var(--muted-foreground))]">Возраст:</span>
                  <span className="text-[hsl(var(--foreground))]">{selectedApp.childAge} лет</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[hsl(var(--muted-foreground))]">Уровень:</span>
                  <span className="text-[hsl(var(--foreground))]">{selectedApp.level}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[hsl(var(--muted-foreground))]">Тренер:</span>
                  <span className="font-medium text-[hsl(var(--primary))]">{selectedApp.trainer}</span>
                </div>
                {selectedApp.comment && (
                  <div className="p-3 rounded-lg bg-[hsl(var(--accent))]/10 text-[hsl(var(--accent))]">
                    <MessageSquare className="w-4 h-4 inline mr-1" />
                    {selectedApp.comment}
                  </div>
                )}
              </div>

              {/* Status change */}
              <div className="mt-4 pt-4 border-t border-[hsl(var(--border))]">
                <p className="text-sm font-medium text-[hsl(var(--foreground))] mb-2">Изменить статус:</p>
                <div className="flex flex-wrap gap-2">
                  {columns
                    .filter((c) => c.id !== selectedApp.status)
                    .map((c) => (
                      <Button
                        key={c.id}
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          moveApp(selectedApp.id, c.id);
                          setSelectedApp((prev) => (prev ? { ...prev, status: c.id } : null));
                        }}
                      >
                        {c.label}
                      </Button>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
