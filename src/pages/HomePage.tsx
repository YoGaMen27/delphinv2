import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import Hero from '@/sections/Hero';
import HomeQuickLinks from '@/sections/HomeQuickLinks';
import HomeAbout from '@/sections/HomeAbout';
import Departments from '@/sections/Departments';
import HomeAnnouncements from '@/sections/HomeAnnouncements';
import News from '@/sections/News';
import Stats from '@/sections/Stats';
import HomeUsefulLinks from '@/sections/HomeUsefulLinks';
import HomeLongevity from '@/sections/HomeLongevity';
import CTA from '@/sections/CTA';
import GovLinksSection from '@/sections/GovLinksSection';
import SEO from '@/components/SEO';

export default function HomePage() {
  return (
    <>
      <SEO title="Главная" description="СШОР «Дельфин» — спортивная школа олимпийского резерва в Хабаровске. Плавание, водное поло, гребля, парусный спорт. Обучение с 3 лет. Запись на занятия." />
      <Hero />

      {/* Антикоррупционный баннер */}
      <section className="bg-gradient-to-r from-[#005F8C] to-[#00A8C6]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to="/anti-corruption"
            className="flex items-center justify-center gap-3 text-white hover:opacity-90 transition-opacity"
          >
            <Shield className="w-5 h-5 shrink-0" />
            <span className="text-sm font-medium">
              Противодействие коррупции — ознакомьтесь с информацией
            </span>
            <span className="text-sm font-bold underline underline-offset-2">Подробнее →</span>
          </Link>
        </div>
      </section>

      <HomeQuickLinks />
      <HomeLongevity />
      <HomeAbout />
      <Departments />
      <HomeAnnouncements />
      <News />
      <Stats />
      <HomeUsefulLinks />
      <GovLinksSection />
      <CTA />
    </>
  );
}
