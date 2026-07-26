import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ChevronRight, Home } from 'lucide-react';
import BubbleCanvas from '@/components/canvas/BubbleCanvas';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface PageLayoutProps {
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  children: React.ReactNode;
  sidebar?: React.ReactNode;
}

export default function PageLayout({ title, description, breadcrumbs, children, sidebar }: PageLayoutProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
      {/* Breadcrumbs */}
      <div className="bg-[hsl(var(--muted))] border-b border-[hsl(var(--border))]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm flex-wrap">
            <Link to="/" className="flex items-center gap-1 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] transition-colors">
              <Home className="w-4 h-4" />
              <span>Главная</span>
            </Link>
            {breadcrumbs.map((crumb, i) => (
              <div key={i} className="flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-[hsl(var(--muted-foreground))]" />
                {crumb.path ? (
                  <Link to={crumb.path} className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[hsl(var(--foreground))]">{crumb.label}</span>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Page Header */}
      <div className="relative bg-gradient-to-br from-[#005F8C] to-[#00A8C6] text-white overflow-hidden">
        <BubbleCanvas className="absolute inset-0 z-0" />
        {/* Floating bubbles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/10 animate-float"
              style={{
                width: `${20 + Math.random() * 40}px`,
                height: `${20 + Math.random() * 40}px`,
                left: `${Math.random() * 100}%`,
                bottom: '-50px',
                animationDelay: `${i * 2}s`,
                animationDuration: `${8 + Math.random() * 6}s`,
              }}
            />
          ))}
        </div>
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 z-20">
          <h1 className="font-display font-black text-3xl lg:text-4xl mb-3">{title}</h1>
          {description && <p className="text-white/85 text-lg max-w-2xl">{description}</p>}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            {children}
          </div>

          {/* Sidebar */}
          {sidebar && (
            <aside className="w-full lg:w-72 xl:w-80 shrink-0">
              <div className="lg:sticky lg:top-24">
                {sidebar}
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
