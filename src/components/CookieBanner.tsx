import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X } from 'lucide-react';

const COOKIE_CONSENT_KEY = 'delfin-cookie-consent';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
    setVisible(false);
    setTimeout(() => setDismissed(true), 400);
  };

  const handleDismiss = () => {
    setVisible(false);
    setTimeout(() => setDismissed(true), 400);
  };

  if (dismissed) return null;

  return (
    <div
      role="dialog"
      aria-label="Уведомление об использовании файлов cookie"
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all [transition-duration:400ms] ease-out ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="mx-4 mb-4 sm:mx-6 lg:mx-8">
        <div
          className="max-w-[1280px] mx-auto bg-[hsl(var(--card))] text-[hsl(var(--card-foreground))] border border-[hsl(var(--border))] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.15)] px-5 py-4 sm:px-6 sm:py-5"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Icon and text */}
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <Cookie
                className="w-5 h-5 text-[hsl(var(--primary))] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-[hsl(var(--card-foreground))]">
                Мы используем файлы cookie для улучшения работы сайта.
                Продолжая использовать сайт, вы соглашаетесь с использованием cookie.
                Вы можете управлять cookie в настройках браузера.{" "}
                <Link
                  to="/privacy"
                  className="underline text-[hsl(var(--primary))] hover:text-[hsl(var(--primary))]/80 transition-colors font-medium"
                  onClick={handleDismiss}
                >
                  Подробнее
                </Link>
              </p>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2 shrink-0 self-stretch sm:self-auto">
              <button
                onClick={handleAccept}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#27AE60] hover:bg-[#219A52] active:bg-[#1E8A4A] transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--primary))]"
                aria-label="Принять использование файлов cookie"
              >
                Принять
              </button>
              <button
                onClick={handleDismiss}
                className="inline-flex items-center justify-center p-2.5 rounded-xl text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--primary))]"
                aria-label="Закрыть уведомление"
                title="Закрыть"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
