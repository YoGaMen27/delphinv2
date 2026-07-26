import { Link } from 'react-router-dom';
import PageLayout from '@/components/pages/PageLayout';
import {
  FileText,
  ClipboardSignature,
  ShieldCheck,
  HelpCircle,
  BookOpen,
  Stethoscope,
} from 'lucide-react';
import SEO from '@/components/SEO';

const sections = [
  {
    title: 'Необходимые документы',
    description:
      'Полный список документов для начала занятий: справка 083/4-89, анализы, согласие на обработку персональных данных, договор.',
    icon: FileText,
    path: '/parents/medical',
    color: 'bg-[#005F8C]',
  },
  {
    title: 'Договор об оказании услуг',
    description:
      'Условия договора, порядок заключения, права и обязанности сторон.',
    icon: ClipboardSignature,
    path: '/parents/contract',
    color: 'bg-[#00A8C6]',
  },
  {
    title: 'Согласие на обработку ПДн',
    description:
      'Основания и цели обработки персональных данных, меры защиты, права субъектов.',
    icon: ShieldCheck,
    path: '/parents/personal-data',
    color: 'bg-[#005F8C]',
  },
  {
    title: 'Частые вопросы (FAQ)',
    description:
      'Ответы на самые частые вопросы родителей о записях, оплате, справках, занятиях и пропусках.',
    icon: HelpCircle,
    path: '/parents/faq',
    color: 'bg-[#00A8C6]',
  },
  {
    title: 'Правила поведения',
    description:
      '16 обязательных правил посещения бассейна для родителей и детей.',
    icon: BookOpen,
    path: '/parents/rules',
    color: 'bg-[#005F8C]',
  },
  {
    title: 'Медицинские требования',
    description:
      'Справки, анализы и медицинские противопоказания для занятий плаванием.',
    icon: Stethoscope,
    path: '/parents/medical',
    color: 'bg-[#00A8C6]',
  },
];

export default function ParentsPage() {
  return (
    <>
      <SEO
        title="Информация для родителей"
        description="Информация для родителей СШОР «Дельфин» Хабаровск. Документы, договор, справки, правила, FAQ."
      />
      <PageLayout
      title="Информация для родителей"
      description="Всё, что нужно знать родителям для записи ребёнка в СШОР «Дельфин»: документы, договор, правила, ответы на вопросы."
      breadcrumbs={[{ label: 'Родителям' }]}
    >
      <div className="space-y-8">
        {/* Intro card */}
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 lg:p-8">
          <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4">
            Добро пожаловать в СШОР «Дельфин»
          </h2>
          <p className="text-[#64748B] leading-relaxed mb-4">
            Здесь собрана вся необходимая информация для родителей, чьи дети
            только начинают заниматься плаванием или уже являются
            воспитанниками школы. Ознакомьтесь с разделами ниже, чтобы подготовить
            все документы, понять правила и сделать первое посещение бассейна
            комфортным для вас и вашего ребёнка.
          </p>
          <div className="bg-[#FFF8E1] border-l-4 border-[#F39C12] p-4 rounded">
            <p className="text-[#1E293B] text-sm">
              <strong>Совет:</strong> начните с раздела «Необходимые документы» —
              сбор документов занимает время, и лучше подготовить их заранее.
            </p>
          </div>
        </div>

        {/* Section cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Link
                key={section.path + section.title}
                to={section.path}
                className="group bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6 transition-all duration-300 hover:shadow-[0_8px_24px_rgba(26,58,74,0.12)] hover:-translate-y-1"
              >
                <div
                  className={`${section.color} w-12 h-12 rounded-[12px] flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#1E293B] mb-2 group-hover:text-[#005F8C] transition-colors">
                  {section.title}
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  {section.description}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Quick contact */}
        <div className="bg-gradient-to-br from-[#005F8C]/5 to-[#00A8C6]/5 rounded-[16px] border border-[#005F8C]/20 p-6 lg:p-8 text-center">
          <h3 className="font-display font-bold text-xl text-[#1E293B] mb-2">
            Остались вопросы?
          </h3>
          <p className="text-[#64748B] mb-4">
            Свяжитесь с администрацией бассейна — мы поможем разобраться во
            всех деталях.
          </p>
          <Link
            to="/contacts"
            className="inline-flex items-center gap-2 bg-[#005F8C] text-white px-6 py-3 rounded-[12px] font-medium hover:bg-[#005F8C] transition-colors"
          >
            Перейти в контакты
          </Link>
        </div>
      </div>
    </PageLayout>
    </>
  );
}
