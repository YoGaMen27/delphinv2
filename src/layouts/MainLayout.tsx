import { Outlet, useLocation } from 'react-router-dom';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import CookieBanner from '@/components/CookieBanner';
import { useEffect } from 'react';

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[hsl(var(--background))]">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <ScrollToTop />
      <Footer />
      <CookieBanner />
    </div>
  );
}
