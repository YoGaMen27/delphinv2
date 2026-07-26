import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Play, ChevronRight, Image, Video } from 'lucide-react';
import SEO from '@/components/SEO';

const photoGradients = [
  'from-[#005F8C] to-[#00A8C6]',
  'from-[#00A8C6] to-[#005F8C]',
  'from-[#005F8C] to-[#00838F]',
  'from-[#00A8C6] to-[#26A69A]',
  'from-[#00838F] to-[#006064]',
  'from-[#26A69A] to-[#00897B]',
  'from-[#005F8C] to-[#0097A7]',
  'from-[#4DB6AC] to-[#009688]',
  'from-[#80CBC4] to-[#4DB6AC]',
];

const videoGradients = [
  'from-[#005F8C] to-[#00A8C6]',
  'from-[#00A8C6] to-[#005F8C]',
  'from-[#005F8C] to-[#00838F]',
  'from-[#00A8C6] to-[#26A69A]',
];

const videoTitles = [
  'Тренировка по плаванию — сборная СШОР «Дельфин»',
  'Соревнования по водному поло — финал 2024',
  'Гребля на байдарках — летний лагерь',
  'Мастер-класс по парусному спорту',
];

export default function MediaPage() {
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <SEO
        title="Медиагалерея"
        description="Фото и видео СШОР «Дельфин» Хабаровск. Галерея тренировок, соревнований и мероприятий."
      />

      {/* Breadcrumbs */}
      <div className="bg-[#F1F5F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-[#64748B] hover:text-[#005F8C] transition-colors">
              Главная
            </Link>
            <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
            <span className="text-[#1E293B]">Медиагалерея</span>
          </nav>
        </div>
      </div>

      {/* Hero header */}
      <div className="bg-gradient-to-br from-[#005F8C] to-[#00A8C6] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <h1 className="font-display font-black text-3xl lg:text-4xl mb-3">Медиагалерея</h1>
          <p className="text-white/85 text-lg max-w-2xl">
            Фотографии и видео с тренировок, соревнований и мероприятий СШОР «Дельфин»
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white rounded-2xl shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-1.5">
            <button
              onClick={() => setActiveTab('photos')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'photos'
                  ? 'bg-[#005F8C] text-white shadow-md'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              }`}
            >
              <Image className="w-5 h-5" />
              Фото
            </button>
            <button
              onClick={() => setActiveTab('videos')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'videos'
                  ? 'bg-[#005F8C] text-white shadow-md'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              }`}
            >
              <Video className="w-5 h-5" />
              Видео
            </button>
          </div>
        </div>

        {/* Photo Grid */}
        {activeTab === 'photos' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photoGradients.map((gradient, i) => (
              <div
                key={i}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(26,58,74,0.08)] cursor-pointer hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradient} flex items-center justify-center group-hover:scale-105 transition-transform duration-500`}
                >
                  <Camera className="w-12 h-12 text-white/60 group-hover:text-white/90 group-hover:scale-110 transition-all duration-300" />
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="inline-block bg-white/90 text-[#1E293B] text-sm font-medium px-3 py-1.5 rounded-lg backdrop-blur-sm">
                    Альбом «Тренировки» — фото {i + 1}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Video Grid */}
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {videoGradients.map((gradient, i) => (
              <div
                key={i}
                className="group rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(26,58,74,0.08)] cursor-pointer hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div
                  className={`relative aspect-video bg-gradient-to-br ${gradient} flex items-center justify-center group-hover:scale-105 transition-transform duration-500`}
                >
                  <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/50 group-hover:scale-110 transition-all duration-300">
                    <Play className="w-7 h-7 text-white ml-1" />
                  </div>
                </div>
                <div className="p-5 bg-white">
                  <h3 className="font-semibold text-[#1E293B] group-hover:text-[#005F8C] transition-colors">
                    {videoTitles[i]}
                  </h3>
                  <p className="text-sm text-[#64748B] mt-1">
                    СШОР «Дельфин» • {['12', '8', '15', '6'][i]} марта 2024
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
