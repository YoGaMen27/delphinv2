import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  Network,
  Users,
  Trophy,
  Gavel,
  UserCog,
} from 'lucide-react';

export default function SvedenStructure() {
  return (
    <PageLayout
      title="Структура и органы управления"
      description="Организационная структура управления СШОР «Дельфин»: директор, заместители, руководители отделений, тренерский и административный состав."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Структура и органы управления' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* Organizational Structure */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Network className="w-5 h-5 text-[#005F8C]" />
          Организационная структура
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#1E293B] leading-relaxed">
            МАУ ДО СШОР «Дельфин» имеет единоначальную систему управления. Высший должностное лицо —{' '}
            <span className="font-medium">директор учреждения</span>, назначаемый по контракту
            Администрацией города Хабаровска.
          </p>
        </div>
      </section>

      {/* Management Schema */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Network className="w-5 h-5 text-[#005F8C]" />
          Схема управления
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <div className="flex flex-col items-center gap-4">
            {/* Director */}
            <div className="w-full max-w-[260px] bg-gradient-to-br from-[#005F8C] to-[#00A8C6] text-white rounded-[12px] p-4 text-center">
              <p className="font-display font-bold text-sm">Директор</p>
              <p className="text-white/90 text-sm mt-1">Подгорный А.В.</p>
            </div>

            {/* Connector */}
            <div className="w-px h-4 bg-[#005F8C]" />
            <div className="w-48 h-px bg-[#005F8C]" />
            <div className="flex justify-center w-48">
              <div className="w-px h-4 bg-[#005F8C]" />
            </div>

            {/* Deputies Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-[700px]">
              <div className="bg-[#F1F5F9] rounded-[12px] p-4 text-center border border-[#E2E8F0]">
                <p className="font-display font-bold text-[#1E293B] text-xs">Зам. по УТР</p>
                <p className="text-[#64748B] text-sm mt-1">Литвинчук А.А.</p>
              </div>
              <div className="bg-[#F1F5F9] rounded-[12px] p-4 text-center border border-[#E2E8F0]">
                <p className="font-display font-bold text-[#1E293B] text-xs">Зам. по коммерч. работе</p>
                <p className="text-[#64748B] text-sm mt-1">Черевко Н.Б.</p>
              </div>
              <div className="bg-[#F1F5F9] rounded-[12px] p-4 text-center border border-[#E2E8F0]">
                <p className="font-display font-bold text-[#1E293B] text-xs">Зам. по АХЧ</p>
                <p className="text-[#64748B] text-sm mt-1">Заиграев И.В.</p>
              </div>
            </div>

            {/* Connector to departments */}
            <div className="w-48 h-px bg-[#E2E8F0] mt-2" />
            <div className="flex justify-center w-48">
              <div className="w-px h-4 bg-[#E2E8F0]" />
            </div>

            {/* Departments Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-[600px]">
              <div className="bg-white rounded-[12px] p-3 text-center border border-[#E2E8F0]">
                <p className="font-medium text-[#1E293B] text-xs">Отделение плавания</p>
              </div>
              <div className="bg-white rounded-[12px] p-3 text-center border border-[#E2E8F0]">
                <p className="font-medium text-[#1E293B] text-xs">Отделение водного поло</p>
              </div>
              <div className="bg-white rounded-[12px] p-3 text-center border border-[#E2E8F0]">
                <p className="font-medium text-[#1E293B] text-xs">Отделение ГБК</p>
              </div>
              <div className="bg-white rounded-[12px] p-3 text-center border border-[#E2E8F0]">
                <p className="font-medium text-[#1E293B] text-xs">Отделение парусного спорта</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Officials Table */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-[#005F8C]" />
          Должностные лица
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F1F5F9]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B] whitespace-nowrap">
                    Должность
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B] whitespace-nowrap">
                    Ф.И.О.
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B]">
                    Обязанности
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                <tr>
                  <td className="px-6 py-4 text-[#1E293B] font-medium whitespace-nowrap">Директор</td>
                  <td className="px-6 py-4 text-[#1E293B] font-medium whitespace-nowrap">
                    Подгорный Алексей Викторович
                  </td>
                  <td className="px-6 py-4 text-[#64748B]">
                    Общее руководство учреждением, представление интересов, утверждение программ,
                    кадровые решения, финансово-хозяйственная деятельность
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#1E293B] font-medium whitespace-nowrap">
                    Заместитель директора по учебно-тренерской работе
                  </td>
                  <td className="px-6 py-4 text-[#1E293B] font-medium whitespace-nowrap">
                    Литвинчук Арина Александровна
                  </td>
                  <td className="px-6 py-4 text-[#64748B]">
                    Организация учебно-тренировочного процесса, методическая работа, подготовка
                    спортсменов, контроль качества образовательных программ
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#1E293B] font-medium whitespace-nowrap">
                    Заместитель директора по коммерческой работе
                  </td>
                  <td className="px-6 py-4 text-[#1E293B] font-medium whitespace-nowrap">
                    Черевко Наталья Борисовна
                  </td>
                  <td className="px-6 py-4 text-[#64748B]">
                    Организация платных образовательных услуг, договорная работа, внебюджетная
                    деятельность
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#1E293B] font-medium whitespace-nowrap">
                    Заместитель директора по административно-хозяйственной части
                  </td>
                  <td className="px-6 py-4 text-[#1E293B] font-medium whitespace-nowrap">
                    Заиграев Игорь Валерьевич
                  </td>
                  <td className="px-6 py-4 text-[#64748B]">
                    Материально-техническое обеспечение, содержание объектов, охрана труда,
                    обеспечение безопасности
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Sports Departments */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-[#005F8C]" />
          Спортивные отделения
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F1F5F9]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B]">
                    Отделение
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B]">
                    Вид спорта
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B]">
                    Контингент
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                <tr>
                  <td className="px-6 py-4 text-[#1E293B] font-medium">Отделение плавания</td>
                  <td className="px-6 py-4 text-[#64748B]">Плавание</td>
                  <td className="px-6 py-4 text-[#1E293B]">
                    1157 чел. (бюджет) + 77 чел. (СОГ)
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#1E293B] font-medium">Отделение водного поло</td>
                  <td className="px-6 py-4 text-[#64748B]">Водное поло</td>
                  <td className="px-6 py-4 text-[#1E293B]">46 чел. (СОГ)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#1E293B] font-medium">Отделение ГБК</td>
                  <td className="px-6 py-4 text-[#64748B]">Гребля на байдарках и каноэ</td>
                  <td className="px-6 py-4 text-[#1E293B]">24 чел. (бюджет) + 10 чел. (СОГ)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#1E293B] font-medium">Отделение парусного спорта</td>
                  <td className="px-6 py-4 text-[#64748B]">Парусный спорт</td>
                  <td className="px-6 py-4 text-[#1E293B]">22 чел. (бюджет) + 20 чел. (СОГ)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Collegial Bodies */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Gavel className="w-5 h-5 text-[#005F8C]" />
          Коллегиальные органы
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-4">
          <div>
            <h3 className="font-display font-bold text-[#1E293B] mb-1">Педагогический совет</h3>
            <p className="text-[#64748B] leading-relaxed">
              Коллегиальный орган, рассматривающий вопросы организации учебно-тренировочного
              процесса, методической работы, повышения квалификации педагогов, итогов спортивного
              сезона.
            </p>
          </div>
          <div className="border-t border-[#E2E8F0] pt-4">
            <h3 className="font-display font-bold text-[#1E293B] mb-1">Распорядительный совет</h3>
            <p className="text-[#64748B] leading-relaxed">
              Орган, рассматривающий вопросы организации повседневной деятельности учреждения.
            </p>
          </div>
        </div>
      </section>

      {/* Administrative Staff */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <UserCog className="w-5 h-5 text-[#005F8C]" />
          Административный персонал
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#64748B] mb-3">В состав административно-управленческого персонала входят:</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#1E293B]">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#005F8C]" />
              Специалисты по учебно-методической работе
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#005F8C]" />
              Методисты
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#005F8C]" />
              Секретариат
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#005F8C]" />
              Бухгалтерия
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#005F8C]" />
              Кадровая служба
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#005F8C]" />
              Администраторы бассейна
            </li>
          </ul>
        </div>
      </section>
    </PageLayout>
  );
}
