import { } from 'react-router-dom';
import { Shield, Users, Calendar, Trophy } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { departmentsNavItems } from '@/components/pages/SidebarNav';

const teams = [
  { name: '«Дельфин»', category: 'Основная команда' },
  { name: '«Дельфин 2000-2002»', category: 'Команда игроков 2000-2002 годов рождения' },
  { name: '«Дельфин Ветераны»', category: 'Ветеранская команда' },
  { name: '«Лидер»', category: 'Молодёжный состав' },
  { name: '«Наутилус»', category: 'Юношеская команда' },
];

const ageGroups = [
  { age: '2010 год рождения и младше', desc: 'Начальная спортивная подготовка, освоение базовых элементов игры' },
  { age: '2009 год рождения и старше', desc: 'Учебно-тренировочный этап, участие в юношеских соревнованиях' },
  { age: '15-17 лет', desc: 'Этап спортивного совершенствования, выступление на окружных и всероссийских стартах' },
];

const competitions = [
  { name: 'Кубок памяти В.Б. Степина', desc: 'Традиционный домашний турнир, проводимый на базе СШОР «Дельфин»' },
  { name: 'Чемпионат города Хабаровска', desc: 'Ежегодное первенство среди команд мужских и юношеских категорий' },
  { name: 'Первенство Дальнего Востока', desc: 'Окружной турнир, в котором принимают участие сильнейшие команды ДФО' },
];

export default function WaterpoloPage() {
  return (
    <PageLayout
      title="Отделение водного поло"
      description="Водное поло в СШОР «Дельфин»: команды «Дельфин», «Лидер», «Наутилус», группы СОГ для детей и подростков."
      breadcrumbs={[
        { label: 'Отделения', path: '/departments' },
        { label: 'Водное поло' },
      ]}
      sidebar={<SidebarNav title="Отделения" items={departmentsNavItems} />}
    >
      {/* Описание */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Описание отделения</h2>
        <p className="text-[#64748B] leading-relaxed mb-4">
          Водное поло — один из старейших и наиболее зрелищных водных видов спорта, представленный в СШОР «Дельфин».
          Отделение поддерживает традиции хабаровского водного поло, воспитывая спортсменов сильного духа и высокой выносливости.
          В отделении занимаются <strong className="text-[#1E293B]">46 воспитанников</strong> в группах спортивно-оздоровительной гимнастики (СОГ).
        </p>
        <p className="text-[#64748B] leading-relaxed mb-4">
          Водное поло развивает комплексные физические качества: силу, выносливость, скорость, гибкость и координацию.
          Игра требует от участников уверенного владения техникой плавания, умения работать в команде и мгновенно принимать тактические решения.
          Именно поэтому водное поло часто называют «шахматами в воде».
        </p>
        <p className="text-[#64748B] leading-relaxed">
          Тренировки проходят в бассейне СШОР «Дельфин» (<strong className="text-[#1E293B]">ул. Королёва, 4В</strong>),
          который полностью соответствует требованиям для проведения занятий по водному поло.
        </p>
      </section>

      {/* Тренерский состав */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-[#005F8C]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Тренерский состав</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#F1F5F9]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Ф.И.О.</th>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Должность</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              <tr>
                <td className="px-4 py-3 text-[#1E293B]">Егорчев Александр</td>
                <td className="px-4 py-3 text-[#64748B]">Главный тренер отделения</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[#1E293B]">Степин Владимир Борисович</td>
                <td className="px-4 py-3 text-[#64748B]">Тренер-преподаватель</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Команды */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-[#00A8C6]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Команды отделения</h2>
        </div>
        <p className="text-[#64748B] leading-relaxed mb-4">
          В структуре отделения функционируют пять команд, рассчитанных на разные возрастные и игровые категории:
        </p>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#F1F5F9]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Команда</th>
                <th className="text-left px-4 py-3 font-semibold text-[#1E293B]">Категория</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {teams.map((t) => (
                <tr key={t.name}>
                  <td className="px-4 py-3 font-medium text-[#1E293B]">{t.name}</td>
                  <td className="px-4 py-3 text-[#64748B]">{t.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Возрастные группы */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Возрастные группы</h2>
        <p className="text-[#64748B] leading-relaxed mb-4">
          Отделение осуществляет подготовку спортсменов в следующих возрастных категориях:
        </p>
        <div className="space-y-3">
          {ageGroups.map((g) => (
            <div key={g.age} className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-4 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#00A8C6]/10 flex items-center justify-center shrink-0">
                <Users className="w-4 h-4 text-[#00A8C6]" />
              </div>
              <div>
                <h3 className="font-display font-bold text-[#1E293B] mb-1">{g.age}</h3>
                <p className="text-[#64748B] text-sm">{g.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Соревнования */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-[#F39C12]" />
          <h2 className="font-display font-bold text-2xl text-[#1E293B]">Соревнования</h2>
        </div>
        <p className="text-[#64748B] leading-relaxed mb-4">
          Отделение водного поло регулярно участвует и принимает ключевые соревнования Хабаровского края и Дальнего Востока:
        </p>
        <div className="space-y-4">
          {competitions.map((c) => (
            <div key={c.name} className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E2E8F0] p-5">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-4 h-4 text-[#F39C12]" />
                <h3 className="font-display font-bold text-[#1E293B]">{c.name}</h3>
              </div>
              <p className="text-[#64748B] text-sm">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Как записаться */}
      <section className="mb-6">
        <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-4">Как записаться</h2>
        <div className="bg-[#F1F5F9] rounded-[12px] border border-[#E2E8F0] p-5">
          <p className="text-[#64748B] leading-relaxed mb-3">
            Набор в группы водного поло осуществляется через систему АИС «Мой спорт":{' '}
            <a
              href="https://enrollment.moisport.ru/schools/1866/announcements"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#005F8C] hover:underline"
            >
              enrollment.moisport.ru
            </a>
          </p>
          <p className="text-[#64748B] leading-relaxed">
            Дополнительную информацию можно получить по телефону администратора:{' '}
            <a href="tel:84212362064" className="text-[#005F8C] hover:underline">8 (4212) 36-20-64</a>{' '}
            или у тренеров отделения.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
