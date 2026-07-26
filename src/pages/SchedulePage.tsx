import PageLayout from '@/components/pages/PageLayout';
import { Calendar, Clock, MapPin, Filter, Download } from 'lucide-react';
import { useState } from 'react';

const departments = ['Все отделения', 'Плавание', 'Водное поло', 'Гребля', 'Парусный спорт'];
const ageGroups = ['Все возрасты', '3-5 лет', '6-8 лет', '9-12 лет', '13-16 лет', '16+ лет'];

const scheduleData = [
  { day: 'Понедельник', time: '7:00 – 8:30', group: 'СОГ «Плавание»', dept: 'Плавание', age: '13-16 лет', trainer: 'Остроушко С.В.', place: 'Бассейн, дорожка 1-2' },
  { day: 'Понедельник', time: '16:00 – 17:30', group: 'НОГ «Плавание»', dept: 'Плавание', age: '6-8 лет', trainer: 'Шерстюк Н.С.', place: 'Бассейн, дорожка 3-4' },
  { day: 'Понедельник', time: '18:00 – 19:30', group: 'СОГ «Водное поло»', dept: 'Водное поло', age: '13-16 лет', trainer: 'Егорчев А.А.', place: 'Бассейн, дорожка 5-6' },
  { day: 'Вторник', time: '7:00 – 8:30', group: 'СОГ «Плавание»', dept: 'Плавание', age: '13-16 лет', trainer: 'Остроушко С.В.', place: 'Бассейн, дорожка 1-2' },
  { day: 'Вторник', time: '10:00 – 11:30', group: 'Оздоровительная', dept: 'Плавание', age: '16+ лет', trainer: 'Подгорный А.В.', place: 'Бассейн, дорожка 7-8' },
  { day: 'Вторник', time: '16:00 – 17:30', group: 'НОГ «Плавание»', dept: 'Плавание', age: '9-12 лет', trainer: 'Власова Н.Ю.', place: 'Бассейн, дорожка 3-4' },
  { day: 'Среда', time: '7:00 – 8:30', group: 'СОГ «Плавание»', dept: 'Плавание', age: '13-16 лет', trainer: 'Остроушко С.В.', place: 'Бассейн, дорожка 1-2' },
  { day: 'Среда', time: '16:00 – 17:30', group: 'НОГ «Плавание»', dept: 'Плавание', age: '6-8 лет', trainer: 'Шерстюк Н.С.', place: 'Бассейн, дорожка 3-4' },
  { day: 'Четверг', time: '7:00 – 8:30', group: 'СОГ «Плавание»', dept: 'Плавание', age: '13-16 лет', trainer: 'Остроушко С.В.', place: 'Бассейн, дорожка 1-2' },
  { day: 'Четверг', time: '16:00 – 17:30', group: 'НОГ «Плавание»', dept: 'Плавание', age: '9-12 лет', trainer: 'Власова Н.Ю.', place: 'Бассейн, дорожка 3-4' },
  { day: 'Пятница', time: '7:00 – 8:30', group: 'СОГ «Плавание»', dept: 'Плавание', age: '13-16 лет', trainer: 'Остроушко С.В.', place: 'Бассейн, дорожка 1-2' },
  { day: 'Пятница', time: '16:00 – 17:30', group: 'НОГ «Плавание»', dept: 'Плавание', age: '6-8 лет', trainer: 'Шерстюк Н.С.', place: 'Бассейн, дорожка 3-4' },
  { day: 'Пятница', time: '18:00 – 19:30', group: 'СОГ «Водное поло»', dept: 'Водное поло', age: '13-16 лет', trainer: 'Егорчев А.А.', place: 'Бассейн, дорожка 5-6' },
  { day: 'Суббота', time: '9:00 – 11:00', group: 'СОГ «Гребля»', dept: 'Гребля', age: '13-16 лет', trainer: 'Степин В.Б.', place: 'Затон РЭБ флота' },
  { day: 'Суббота', time: '10:00 – 12:00', group: 'СОГ «Парусный спорт»', dept: 'Парусный спорт', age: '13-16 лет', trainer: 'Гоман А.П.', place: 'Затон РЭБ флота' },
];

const deptColors: Record<string, string> = {
  'Плавание': 'bg-[#005F8C]',
  'Водное поло': 'bg-[#27AE60]',
  'Гребля': 'bg-[#9B59B6]',
  'Парусный спорт': 'bg-[#E84C3D]',
};

export default function SchedulePage() {
  const [deptFilter, setDeptFilter] = useState('Все отделения');
  const [ageFilter, setAgeFilter] = useState('Все возрасты');

  const filtered = scheduleData.filter(item => {
    const deptMatch = deptFilter === 'Все отделения' || item.dept === deptFilter;
    const ageMatch = ageFilter === 'Все возрасты' || item.age === ageFilter;
    return deptMatch && ageMatch;
  });

  return (
    <PageLayout
      title="Расписание занятий"
      description="Актуальное расписание тренировок по всем отделениям СШОР «Дельфин»"
      breadcrumbs={[{ label: 'Расписание' }]}
    >
      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#64748B]" />
          <span className="text-sm text-[#64748B]">Фильтр:</span>
        </div>
        <select
          value={deptFilter}
          onChange={e => setDeptFilter(e.target.value)}
          className="px-3 py-2 rounded-[8px] border border-[#E2E8F0] bg-white text-sm text-[#1E293B] focus:outline-none focus:border-[#005F8C]"
        >
          {departments.map(d => <option key={d}>{d}</option>)}
        </select>
        <select
          value={ageFilter}
          onChange={e => setAgeFilter(e.target.value)}
          className="px-3 py-2 rounded-[8px] border border-[#E2E8F0] bg-white text-sm text-[#1E293B] focus:outline-none focus:border-[#005F8C]"
        >
          {ageGroups.map(a => <option key={a}>{a}</option>)}
        </select>
        <button
          onClick={() => alert('Скачивание PDF...')}
          className="ml-auto inline-flex items-center gap-2 px-4 py-2 bg-[#F1F5F9] text-[#005F8C] rounded-[8px] text-sm font-medium hover:bg-[#005F8C] hover:text-white transition-all"
        >
          <Download className="w-4 h-4" /> Скачать PDF
        </button>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6">
        {Object.entries(deptColors).map(([name, color]) => (
          <div key={name} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${color}`} />
            <span className="text-xs text-[#64748B]">{name}</span>
          </div>
        ))}
      </div>

      {/* Schedule Table */}
      <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="bg-[#F7FBFC] border-b border-[#E2E8F0]">
                <th className="text-left px-4 py-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">День</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">Время</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">Группа</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">Отделение</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">Возраст</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">Тренер</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">Место</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, i) => (
                <tr key={i} className="border-b border-[#F0F4F8] hover:bg-[#F7FBFC] transition-colors">
                  <td className="px-4 py-3 text-sm text-[#1E293B] font-medium">{item.day}</td>
                  <td className="px-4 py-3 text-sm text-[#64748B]"><Clock className="w-3.5 h-3.5 inline mr-1" />{item.time}</td>
                  <td className="px-4 py-3 text-sm text-[#1E293B]">{item.group}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block w-2.5 h-2.5 rounded-full ${deptColors[item.dept]} mr-1.5`} />
                    <span className="text-sm text-[#64748B]">{item.dept}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#64748B]">{item.age}</td>
                  <td className="px-4 py-3 text-sm text-[#64748B]">{item.trainer}</td>
                  <td className="px-4 py-3 text-sm text-[#64748B]"><MapPin className="w-3.5 h-3.5 inline mr-1" />{item.place}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-[#64748B]">
          <Calendar className="w-12 h-12 mx-auto mb-3 text-[#E2E8F0]" />
          <p>Нет занятий по выбранным фильтрам</p>
        </div>
      )}

      {/* Note */}
      <div className="mt-6 p-4 bg-[#FFF8E1] rounded-[12px] border-l-4 border-[#F39C12]">
        <p className="text-sm text-[#8B6914]">
          <strong>Внимание!</strong> Расписание может изменяться. Актуальную информацию уточняйте у администратора 
          по телефону <a href="tel:84212362064" className="text-[#005F8C] underline">8 (4212) 36-20-64</a>.
        </p>
      </div>
    </PageLayout>
  );
}
