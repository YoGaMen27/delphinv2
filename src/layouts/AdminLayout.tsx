import { Link, useLocation, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Settings,
  ArrowLeft,
  Bell,
} from 'lucide-react';

const navItems = [
  { label: 'Дашборд', to: '/admin', icon: LayoutDashboard },
  { label: 'Заявки', to: '/admin/applications', icon: ClipboardList },
  { label: 'Группы', to: '/admin/groups', icon: Users },
  { label: 'Настройки', to: '/admin/settings', icon: Settings },
];

export default function AdminLayout() {
  const location = useLocation();
  return (
    <div className="min-h-screen flex bg-[hsl(var(--background))]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0F2937] text-white flex flex-col shrink-0 fixed h-full">
        {/* Logo */}
        <div className="p-5 border-b border-white/10">
          <Link to="/admin" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#005F8C] to-[#00A8C6] flex items-center justify-center">
              <span className="font-display font-bold text-white text-lg">Д</span>
            </div>
            <div>
              <div className="font-display font-bold text-sm">Админ-панель</div>
              <div className="text-[10px] text-white/50">СШОР Дельфин</div>
            </div>
          </Link>
        </div>
        
        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to || location.pathname.startsWith(item.to + '/');
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        
        {/* Back to site */}
        <div className="p-3 border-t border-white/10">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            На сайт
          </Link>
        </div>
      </aside>
      
      {/* Main content */}
      <main className="flex-1 ml-64">
        {/* Topbar */}
        <header className="h-16 bg-[hsl(var(--card))] border-b border-[hsl(var(--border))] flex items-center justify-between px-6 sticky top-0 z-30">
          <h1 className="font-display font-bold text-[hsl(var(--foreground))]">
            {navItems.find(n => location.pathname === n.to || location.pathname.startsWith(n.to + '/'))?.label || 'Админ-панель'}
          </h1>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[hsl(var(--destructive))] rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center text-white font-bold text-sm">
              А
            </div>
          </div>
        </header>
        
        {/* Page content */}
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
