import PageLayout from '@/components/pages/PageLayout';
import { Award, GraduationCap, Mail, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TeamPage() {
  return (
    <PageLayout title="Team" description="Coaches" breadcrumbs={[{ label: 'Team' }]}>
      <div className="mb-8">
        <h2 className="font-bold text-lg text-[#1E293B] mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-[#F39C12]" />Leadership
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { i: 'AV', n: 'Podgorny A.V.', r: 'Director', c: 'Leadership', e: 'AGPI (1996)', ph: '8(4212)36-15-54' },
            { i: 'SV', n: 'Ostroushko S.V.', r: 'Deputy Director', c: 'Leadership', e: 'HGAFK (2007)', ph: '8(4212)36-20-64' },
          ].map((p, idx) => (
            <div key={idx} className="bg-white rounded-[16px] shadow p-5">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#005F8C] to-[#00A8C6] flex items-center justify-center text-white font-bold shrink-0">{p.i}</div>
                <div>
                  <span className="inline-block px-2 py-0.5 bg-[#E1F5FE] text-[#005F8C] text-[10px] rounded-full font-bold mb-1">{p.c}</span>
                  <h3 className="font-bold text-sm text-[#1E293B]">{p.n}</h3>
                  <p className="text-xs text-[#005F8C]">{p.r}</p>
                  <p className="text-xs text-[#64748B] mt-1">{p.e}</p>
                  <p className="text-xs text-[#64748B] mt-1">{p.ph}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h2 className="font-bold text-lg text-[#1E293B] mb-4 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-[#005F8C]" />Coaches
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { i: 'SV', n: 'Ostroushko S.V.', d: 'Swimming', a: '3 MS trained' },
            { i: 'NS', n: 'Sherstyuk N.S.', d: 'Swimming', a: 'NOG specialist' },
            { i: 'AA', n: 'Egorchev A.A.', d: 'Water Polo', a: 'Regional team' },
            { i: 'VB', n: 'Stepin V.B.', d: 'Rowing', a: 'Trained I.Shtyl' },
            { i: 'AP', n: 'Goman A.P.', d: 'Sailing', a: 'Only sailing coach' },
          ].map((p, idx) => (
            <div key={idx} className="bg-white rounded-[16px] shadow p-5 hover:-translate-y-1 hover:shadow-lg transition-all">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#005F8C] to-[#00A8C6] flex items-center justify-center text-white font-bold shrink-0">{p.i}</div>
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 bg-[#E1F5FE] text-[#005F8C] text-[10px] rounded-full font-bold mb-1">Top</span>
                  <h3 className="font-bold text-sm text-[#1E293B]">{p.n}</h3>
                  <p className="text-xs text-[#005F8C]">{p.d}</p>
                  <p className="text-xs text-[#64748B] flex items-center gap-1 mt-1">
                    <Award className="w-3 h-3 text-[#F39C12]" />{p.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#005F8C] to-[#00A8C6] rounded-[20px] p-6 text-white text-center">
        <h3 className="font-bold text-lg mb-2">Join our team!</h3>
        <p className="text-white/80 text-sm mb-4">We welcome qualified specialists</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="mailto:delfinkhv@mail.ru" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-[#005F8C] font-bold rounded-[16px] text-sm hover:bg-[#F8FAFC] transition-all">
            <Mail className="w-4 h-4" />Send Resume
          </a>
          <Link to="/contacts" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border-2 border-white text-white font-bold rounded-[16px] text-sm hover:bg-white hover:text-[#005F8C] transition-all">
            <ArrowLeft className="w-4 h-4" />Contacts
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
