import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import SEO from '@/components/SEO';

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Страница не найдена" description="Запрашиваемая страница не существует. Вернуться на главную СШОР «Дельфин» Хабаровск." />
      <div className="min-h-[70vh] flex items-center justify-center px-4" style={{ background: '#F8FAFC' }}>
        <div className="text-center">
          <div className="text-8xl font-display font-black text-[#005F8C] mb-4">404</div>
        <h1 className="font-display font-bold text-2xl text-[#1E293B] mb-3">Страница не найдена</h1>
        <p className="text-[#64748B] mb-8 max-w-md mx-auto">
          К сожалению, запрашиваемая страница не существует или была удалена. 
          Проверьте адрес или вернитесь на главную страницу.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#F39C12] to-[#E84C3D] text-white font-display font-bold rounded-[16px] shadow hover:shadow-lg transition-all"
          >
            <Home className="w-5 h-5" />
            На главную
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-[#E2E8F0] text-[#64748B] font-display font-bold rounded-[16px] hover:border-[#005F8C] hover:text-[#005F8C] transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Назад
          </button>
        </div>
      </div>
      </div>
    </>
  );
}
