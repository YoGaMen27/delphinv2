import { Link } from 'react-router-dom';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { articlesNavItems } from '@/components/pages/SidebarNav';
import {
  Baby,
  Dumbbell,
  ShieldCheck,
  Brain,
  Activity,
  Waves,

  ChevronRight,
} from 'lucide-react';

const ageGroups = [
  { age: '5–7 лет', group: 'Начальная', features: 'Игровая форма, привыкание к воде, базовые навыки выживания' },
  { age: '7–9 лет', group: 'Учебно-тренировочная', features: 'Обучение технике 4 стилей, старты, повороты' },
  { age: '9–12 лет', group: 'Спортивная подготовка', features: 'Интенсивные тренировки, участие в соревнованиях' },
  { age: '12+ лет', group: 'Спортивное совершенствование', features: 'Профильная подготовка, областные и краевые соревнования' },
];

const characterTraits = [
  { trait: 'Дисциплина', desc: 'Регулярные тренировки требуют пунктуальности, ответственности и соблюдения распорядка' },
  { trait: 'Целеустремлённость', desc: 'Достижение спортивных результатов учит ставить цели и упорно идти к их достижению' },
  { trait: 'Стрессоустойчивость', desc: 'Соревнования и контрольные заплывы учат работать под давлением' },
  { trait: 'Самостоятельность', desc: 'Ребёнок учится полагаться на себя, принимать решения и нести ответственность' },
  { trait: 'Командный дух', desc: 'Эстафеты и групповые тренировки развивают навыки эффективной работы в команде' },
  { trait: 'Уважение к правилам', desc: 'Соблюдение правил в бассейне формирует уважение к установленным нормам' },
];

export default function ArticlePlavanieDetey() {
  return (
    <PageLayout
      title="Плавание для детей: почему это лучший вид спорта"
      description="Почему плавание — лучший вид спорта для детей? С какого возраста начинать, группы в СШОР «Дельфин» Хабаровск. Запишите ребенка на обучение плаванию."
      breadcrumbs={[
        { label: 'Статьи', path: '/articles' },
        { label: 'Плавание для детей' },
      ]}
      sidebar={<SidebarNav title="Статьи" items={articlesNavItems} />}
    >
      <article className="space-y-10">
        {/* Intro */}
        <p className="text-[#64748B] leading-relaxed text-lg">
          Выбор первого вида спорта для ребёнка — важное решение для каждой
          семьи, которое влияет не только на физическое развитие, но и на
          формирование характера, привычек и отношения к здоровому образу
          жизни. Плавание по праву считается одним из самых полезных, безопасных
          и доступных направлений для детей любого возраста.
        </p>

        {/* С какого возраста */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            С какого возраста начинать
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-6">
            <p className="text-[#64748B] leading-relaxed">
              В СШОР «Дельфин» группы формируются для детей{' '}
              <strong className="text-[#005F8C]">от 5 лет</strong>. К этому
              возрасту ребёнок обычно:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Достаточно осознанно воспринимает указания тренера',
                'Способен самостоятельно переодеваться и соблюдать элементарную гигиену',
                'Физически готов к нагрузкам в воде',
                'Умеет контролировать дыхание и задерживать его',
                'Способен взаимодействовать с другими детьми в группе',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-[#64748B] text-sm">
                  <Baby className="w-4 h-4 text-[#005F8C] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="font-semibold text-[#1E293B]">Группы по возрастам:</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-4 font-semibold text-[#1E293B]">Возраст</th>
                    <th className="text-left py-3 px-4 font-semibold text-[#1E293B]">Группа</th>
                    <th className="text-left py-3 px-4 font-semibold text-[#1E293B]">Особенности</th>
                  </tr>
                </thead>
                <tbody>
                  {ageGroups.map((row, i) => (
                    <tr key={i} className="border-b border-[#F0F4F8] last:border-b-0">
                      <td className="py-3 px-4 text-[#005F8C] font-bold">{row.age}</td>
                      <td className="py-3 px-4 text-[#1E293B] font-medium">{row.group}</td>
                      <td className="py-3 px-4 text-[#64748B]">{row.features}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Развитие физических качеств */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Развитие физических качеств
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-6">
            <p className="text-[#64748B] leading-relaxed">
              Плавание развивает все физические качества ребёнка комплексно и
              сбалансированно:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { title: 'Сила', desc: 'Вода в 12 раз плотнее воздуха, поэтому каждое движение в воде тренирует мышцы значительно эффективнее, чем на суше. При этом нагрузка распределена равномерно по всему телу.' },
                { title: 'Выносливость', desc: 'Ритмичное плавание на длительные дистанции развивает сердечно-сосудистую систему и общую выносливость организма.' },
                { title: 'Гибкость', desc: 'Плавные движения в воде развивают подвижность суставов и эластичность связок, что особенно важно в детском возрасте.' },
                { title: 'Координация', desc: 'Плавание требует согласованной работы рук, ног, дыхания и всего тела, что развивает координацию и пространственное ориентирование.' },
                { title: 'Скорость', desc: 'Обучение различным стилям плавания развивает быстроту реакции и умение мгновенно переключаться между режимами работы.' },
              ].map((q, i) => (
                <div key={i} className="bg-[#F1F5F9] rounded-[12px] p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Dumbbell className="w-4 h-4 text-[#005F8C]" />
                    <h3 className="font-semibold text-[#1E293B]">{q.title}</h3>
                  </div>
                  <p className="text-[#64748B] text-sm leading-relaxed">{q.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Укрепление иммунитета */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Укрепление иммунитета
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <div className="flex items-start gap-4">
              <div className="bg-[#E8F5E9] w-12 h-12 rounded-[12px] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-[#4CAF50]" />
              </div>
              <p className="text-[#64748B] leading-relaxed">
                Регулярные занятия в бассейне закаливают организм ребёнка.
                Контраст температур (вода в бассейне + воздух в помещении),
                чистая вода с оптимальной концентрацией дезинфицирующих
                средств, систематические физические нагрузки — всё это работает
                на укрепление иммунной системы. Родители воспитанников СШОР
                «Дельфин» регулярно отмечают, что их дети болеют простудными
                заболеваниями значительно реже сверстников.
              </p>
            </div>
          </div>
        </section>

        {/* Формирование характера */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Формирование характера
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <p className="text-[#64748B] leading-relaxed mb-4">
              Плавание воспитывает важнейшие личностные качества, которые
              пригодятся ребёнку во взрослой жизни:
            </p>
            <div className="space-y-4">
              {characterTraits.map((t, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="bg-[#F39C12]/20 w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                    <Brain className="w-4 h-4 text-[#FF9800]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1E293B] text-sm">{t.trait}</h3>
                    <p className="text-[#64748B] text-sm">{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Профилактика сколиоза */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Профилактика сколиоза
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-4">
            <div className="flex items-start gap-4">
              <div className="bg-[#E3F2FD] w-12 h-12 rounded-[12px] flex items-center justify-center shrink-0">
                <Activity className="w-6 h-6 text-[#2196F3]" />
              </div>
              <p className="text-[#64748B] leading-relaxed">
                Плавание — лучшая профилактика нарушений осанки и сколиоза у
                детей школьного возраста. В воде снимается нагрузка с
                позвоночника, при этом мышцы спины работают активно и
                безопасно. Особенно полезно плавание на спине, которое
                способствует естественному вытяжению позвоночника.
              </p>
            </div>
            <div className="bg-[#FFF8E1] border-l-4 border-[#F39C12] p-4 rounded">
              <p className="text-[#1E293B] text-sm">
                Педиатры и ортопеды Хабаровска рекомендуют плавание как основной
                вид спорта для детей с нарушениями осанки I–II степени. Уже
                через несколько месяцев регулярных занятий отмечается положительная
                динамика.
              </p>
            </div>
          </div>
        </section>

        {/* Безопасность на воде */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Безопасность на воде
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
            <p className="text-[#64748B] leading-relaxed mb-4">
              Умение плавать — это не только спортивное достижение, но и
              жизненно необходимый навык. Обучение плаванию в СШОР «Дельфин»
              даёт ребёнку:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Уверенность в воде в любой ситуации',
                'Навыки самоспасения в экстренной ситуации',
                'Понимание правил безопасного поведения на воде и у воды',
                'Способность оказать помощь другому человеку',
                'Правила поведения при купании в природных водоёмах',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-[#64748B] text-sm">
                  <Waves className="w-4 h-4 text-[#005F8C] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Группы */}
        <section>
          <h2 className="font-display font-bold text-2xl text-[#1E293B] mb-6">
            Группы в СШОР «Дельфин»
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 space-y-4">
            <p className="text-[#64748B] leading-relaxed">
              В спортивной школе работает несколько групп для детей разного
              возраста и уровня подготовки.
            </p>
            <div className="space-y-3">
              {[
                { title: 'Спортивное плавание', desc: 'Основное направление школы. Обучение всем стилям, подготовка к соревнованиям' },
                { title: 'Плавание на открытой воде', desc: 'Специальная подготовка для заплывов в естественных водоёмах' },
                { title: 'Акваатлетика', desc: 'Комбинация плавания и атлетических упражнений' },
              ].map((dir, i) => (
                <div key={i} className="flex items-start gap-3 bg-[#F1F5F9] rounded-[10px] p-4">
                  <ChevronRight className="w-5 h-5 text-[#005F8C] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-[#1E293B] text-sm">{dir.title}</h3>
                    <p className="text-[#64748B] text-sm">{dir.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cross-links */}
        <section className="bg-[#F1F5F9] rounded-[16px] p-6">
          <h3 className="font-display font-bold text-lg text-[#1E293B] mb-4">
            Полезные ссылки
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { to: '/services/groups', label: 'Группы обучения' },
              { to: '/services/signup', label: 'Запись на занятия' },
              { to: '/articles/kak-sobrat-rebenka-v-bassein', label: 'Как собрать ребенка в бассейн' },
              { to: '/articles/kakie-spravki-nuzhny-dlya-basseina', label: 'Какие справки нужны' },
              { to: '/articles/polza-plavaniya-dlya-zdorovya', label: 'Польза плавания' },
              { to: '/parents/rules', label: 'Правила поведения' },
            ].map((link) => (
              <Link key={link.to} to={link.to} className="text-[#005F8C] hover:underline text-sm">
                {link.label}
              </Link>
            ))}
          </div>
        </section>
      </article>
    </PageLayout>
  );
}
