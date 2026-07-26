import { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Eye } from 'lucide-react';
import { useTheme } from './ThemeProvider';

type Theme = 'light' | 'dark' | 'accessibility';

const themeConfig: Record<Theme, { label: string; icon: React.ReactNode }> = {
  light: {
    label: 'Светлая',
    icon: <Sun className="w-4 h-4" />,
  },
  dark: {
    label: 'Тёмная',
    icon: <Moon className="w-4 h-4" />,
  },
  accessibility: {
    label: 'Для слабовидящих',
    icon: <Eye className="w-4 h-4" />,
  },
};

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const current = themeConfig[theme];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-[10px] text-sm font-medium transition-all duration-200 text-[#5A6B7F] hover:text-[hsl(var(--primary))] hover:bg-[hsl(var(--muted))]"
        aria-label="Переключить тему оформления: светлая, тёмная или версия для слабовидящих"
        aria-expanded={open}
        aria-haspopup="menu"
        role="button"
      >
        {current.icon}
        <span className="hidden xl:inline">{current.label}</span>
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-1 bg-[hsl(var(--card))] rounded-[16px] shadow-[0_8px_32px_rgba(15,41,55,0.15)] border border-[hsl(var(--border))] py-2 min-w-[200px] z-50"
          role="menu"
          aria-label="Выбор темы"
        >
          {(Object.keys(themeConfig) as Theme[]).map((t) => (
            <button
              key={t}
              role="menuitem"
              onClick={() => {
                setTheme(t);
                setOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                theme === t
                  ? 'text-[hsl(var(--primary))] bg-[hsl(var(--primary))]/8 font-medium'
                  : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] hover:bg-[hsl(var(--muted))]'
              }`}
            >
              {themeConfig[t].icon}
              {themeConfig[t].label}
              {theme === t && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[hsl(var(--primary))]" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
