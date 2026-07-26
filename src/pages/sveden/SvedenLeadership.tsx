import { Helmet } from 'react-helmet-async';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import { User, Phone, Mail, Briefcase, Building2 } from 'lucide-react';

function getInitials(fullName: string): string {
  const parts = fullName.split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return fullName.slice(0, 2).toUpperCase();
}

function Avatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' | 'lg' }) {
  const initials = getInitials(name);
  const sizeClasses = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-16 h-16 text-lg',
    lg: 'w-24 h-24 text-2xl',
  };
  return (
    <div
      className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-[hsl(var(--primary))] to-[#00A8C6] flex items-center justify-center text-white font-display font-bold shrink-0`}
    >
      {initials}
    </div>
  );
}

interface Leader {
  name: string;
  position: string;
  phone: string;
  email: string;
}

const leaders: Leader[] = [
  {
    name: 'Подгорный Алексей Викторович',
    position: 'Директор',
    phone: '8 (4212) 36-15-54',
    email: 'delfin_dir@mail.ru',
  },
  {
    name: 'Григорьева Светлана Ивановна',
    position: 'Заместитель директора по учебно-воспитательной работе',
    phone: '8 (4212) 36-20-64',
    email: 'delfinkhv@mail.ru',
  },
  {
    name: 'Михайлов Игорь Петрович',
    position: 'Заместитель директора по спортивной работе',
    phone: '8 (4212) 36-20-64',
    email: 'delfinkhv@mail.ru',
  },
];

function LeaderCard({ leader, index }: { leader: Leader; index: number }) {
  const isDirector = index === 0;

  return (
    <div
      className={`rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))] hover:shadow-[0_4px_16px_rgba(26,58,74,0.08)] transition-shadow duration-200 ${isDirector ? 'md:col-span-3 ring-1 ring-[hsl(var(--primary))]/20' : ''}`}
    >
      <div className="p-6">
        <div className={`flex items-start gap-5 ${isDirector ? 'flex-col sm:flex-row sm:items-center' : 'flex-col items-center text-center'}`}>
          <Avatar name={leader.name} size={isDirector ? 'lg' : 'md'} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
              <h3 className="font-display font-bold text-xl text-[hsl(var(--foreground))]">
                {leader.name}
              </h3>
              {isDirector && (
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-[hsl(var(--primary))] text-white">
                  Руководитель
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-1.5 justify-center sm:justify-start">
              <Briefcase className="w-4 h-4 text-[hsl(var(--primary))]" />
              <p className="text-sm text-[hsl(var(--muted-foreground))]">{leader.position}</p>
            </div>
          </div>
        </div>

        <div className={`mt-5 grid gap-3 ${isDirector ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
          <div className="flex items-center gap-3 px-4 py-3 rounded-[12px] bg-[hsl(var(--muted))]">
            <div className="w-9 h-9 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 text-[hsl(var(--primary))]" />
            </div>
            <div>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Контактный телефон</p>
              <a
                href={`tel:${leader.phone.replace(/[^0-9+]/g, '')}`}
                className="text-sm font-medium text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors"
              >
                {leader.phone}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 px-4 py-3 rounded-[12px] bg-[hsl(var(--muted))]">
            <div className="w-9 h-9 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4 text-[hsl(var(--primary))]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Электронная почта</p>
              <a
                href={`mailto:${leader.email}`}
                className="text-sm font-medium text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors truncate block"
              >
                {leader.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SvedenLeadership() {
  return (
    <PageLayout
      title="Руководство"
      description="Сведения о руководителях МАУ ДО СШОР «Дельфин» в соответствии с п.11 Приказа Минобрнауки России №1493."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Руководство' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      <Helmet>
        <title>Руководство — СШОР Дельфин</title>
      </Helmet>

      {/* Legal basis */}
      <section className="mb-8">
        <div className="rounded-[16px] border border-[hsl(var(--border))] p-5 bg-[hsl(var(--card))]">
          <div className="flex items-start gap-3">
            <Building2 className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-[hsl(var(--foreground))] font-medium">
                Сведения о руководителе и заместителях руководителя образовательной организации
              </p>
              <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">
                Пункт 11 Приказа Минобрнауки России от 14.08.2020 № 1493 «Об утверждении перечня
                сведений, подлежащих представлению федеральными государственными органами и
                органами государственной власти субъектов Российской Федерации...»
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leader Cards */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-[hsl(var(--primary))]" />
          Состав руководства
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {leaders.map((leader, i) => (
            <LeaderCard key={leader.name} leader={leader} index={i} />
          ))}
        </div>
      </section>

      {/* Contact Summary Table */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-[hsl(var(--primary))]" />
          Сводная таблица
        </h2>
        <div className="rounded-[16px] border border-[hsl(var(--border))] overflow-hidden bg-[hsl(var(--card))]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[hsl(var(--muted))]">
                  <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    ФИО
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Должность
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    Телефон
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[hsl(var(--foreground))]">
                    E-mail
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                {leaders.map((leader) => (
                  <tr key={leader.name}>
                    <td className="px-4 py-3 text-[hsl(var(--foreground))] font-medium whitespace-nowrap">
                      {leader.name}
                    </td>
                    <td className="px-4 py-3 text-[hsl(var(--muted-foreground))]">
                      {leader.position}
                    </td>
                    <td className="px-4 py-3 text-[hsl(var(--foreground))] whitespace-nowrap">
                      {leader.phone}
                    </td>
                    <td className="px-4 py-3 text-[hsl(var(--foreground))] whitespace-nowrap">
                      {leader.email}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
