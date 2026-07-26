import { HashRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import HomePage from '@/pages/HomePage';

// Sveden pages
import SvedenPage from '@/pages/sveden/SvedenPage';
import SvedenCommon from '@/pages/sveden/SvedenCommon';
import SvedenStructure from '@/pages/sveden/SvedenStructure';
import SvedenDocument from '@/pages/sveden/SvedenDocument';
import SvedenEducation from '@/pages/sveden/SvedenEducation';
import SvedenEduStandarts from '@/pages/sveden/SvedenEduStandarts';
import SvedenLeadership from '@/pages/sveden/SvedenLeadership';
import SvedenEmployees from '@/pages/sveden/SvedenEmployees';
import SvedenObjectsOvz from '@/pages/sveden/SvedenObjectsOvz';
import SvedenGrants from '@/pages/sveden/SvedenGrants';
import SvedenPaidEdu from '@/pages/sveden/SvedenPaidEdu';
import SvedenBudget from '@/pages/sveden/SvedenBudget';
import SvedenVacant from '@/pages/sveden/SvedenVacant';
import SvedenInter from '@/pages/sveden/SvedenInter';
import SvedenFood from '@/pages/sveden/SvedenFood';
import SvedenAnticorruption from '@/pages/sveden/SvedenAnticorruption';
import SvedenSafety from '@/pages/sveden/SvedenSafety';
import SvedenAntidoping from '@/pages/sveden/SvedenAntidoping';

// Departments pages
import DepartmentsPage from '@/pages/departments/DepartmentsPage';
import SwimmingPage from '@/pages/departments/SwimmingPage';
import WaterpoloPage from '@/pages/departments/WaterpoloPage';
import RowingPage from '@/pages/departments/RowingPage';
import SailingPage from '@/pages/departments/SailingPage';

// Services pages
import ServicesPage from '@/pages/services/ServicesPage';
import FreeSwimPage from '@/pages/services/FreeSwimPage';
import GroupsPage from '@/pages/services/GroupsPage';
import AdultSwimPage from '@/pages/services/AdultSwimPage';
import PaidGroupsPage from '@/pages/services/PaidGroupsPage';
import PassRulesPage from '@/pages/services/PassRulesPage';

// Parents pages
import ParentsPage from '@/pages/parents/ParentsPage';
import MedicalPage from '@/pages/parents/MedicalPage';
import ContractPage from '@/pages/parents/ContractPage';
import PersonalDataPage from '@/pages/parents/PersonalDataPage';
import ParentsFaqPage from '@/pages/parents/ParentsFaqPage';
import RulesPage from '@/pages/parents/RulesPage';

// Articles pages
import ArticlesPage from '@/pages/articles/ArticlesPage';
import ArticleSobratRebenka from '@/pages/articles/ArticleSobratRebenka';
import ArticleSpravki from '@/pages/articles/ArticleSpravki';
import ArticleVremya from '@/pages/articles/ArticleVremya';
import ArticlePolza from '@/pages/articles/ArticlePolza';
import ArticlePlavanieDetey from '@/pages/articles/ArticlePlavanieDetey';
import ArticleSvobodnoe from '@/pages/articles/ArticleSvobodnoe';
import ArticleVzroslye from '@/pages/articles/ArticleVzroslye';
import ArticleSshor from '@/pages/articles/ArticleSshor';

// Other pages
import SchedulePage from '@/pages/SchedulePage';
import EnrollmentPage from '@/pages/EnrollmentPage';
import CommercialSchedulePage from '@/pages/CommercialSchedulePage';
import LongevityPage from '@/pages/LongevityPage';
import LaborProtectionPage from '@/pages/LaborProtectionPage';
import SvoSupportPage from '@/pages/SvoSupportPage';
import TeamPage from '@/pages/TeamPage';
import NewsPage from '@/pages/NewsPage';
import CompetitionsPage from '@/pages/CompetitionsPage';
import AchievementsPage from '@/pages/AchievementsPage';
import ContactsPage from '@/pages/ContactsPage';
import FeedbackPage from '@/pages/FeedbackPage';
import AntiCorruptionPage from '@/pages/AntiCorruptionPage';
import PrivacyPage from '@/pages/PrivacyPage';
import MediaPage from '@/pages/MediaPage';
import OlympicReservePage from '@/pages/OlympicReservePage';
import SearchPage from '@/pages/SearchPage';
import NotFoundPage from '@/pages/NotFoundPage';

// Admin
import AdminLayout from '@/layouts/AdminLayout';
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage';
import AdminApplicationsPage from '@/pages/admin/AdminApplicationsPage';
import AdminGroupsPage from '@/pages/admin/AdminGroupsPage';
import AdminGroupDetailPage from '@/pages/admin/AdminGroupDetailPage';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />

          {/* Sveden */}
          <Route path="/sveden" element={<SvedenPage />} />
          <Route path="/sveden/common" element={<SvedenCommon />} />
          <Route path="/sveden/structure" element={<SvedenStructure />} />
          <Route path="/sveden/document" element={<SvedenDocument />} />
          <Route path="/sveden/education" element={<SvedenEducation />} />
          <Route path="/sveden/eduStandarts" element={<SvedenEduStandarts />} />
          <Route path="/sveden/leadership" element={<SvedenLeadership />} />
          <Route path="/sveden/employees" element={<SvedenEmployees />} />
          <Route path="/sveden/objects-ovz" element={<SvedenObjectsOvz />} />
          <Route path="/sveden/grants" element={<SvedenGrants />} />
          <Route path="/sveden/paid_edu" element={<SvedenPaidEdu />} />
          <Route path="/sveden/budget" element={<SvedenBudget />} />
          <Route path="/sveden/vacant" element={<SvedenVacant />} />
          <Route path="/sveden/inter" element={<SvedenInter />} />
          <Route path="/sveden/food" element={<SvedenFood />} />
          <Route path="/sveden/anticorruption" element={<SvedenAnticorruption />} />
          <Route path="/sveden/safety" element={<SvedenSafety />} />
          <Route path="/sveden/antidoping" element={<SvedenAntidoping />} />

          {/* Departments */}
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/departments/swimming" element={<SwimmingPage />} />
          <Route path="/departments/waterpolo" element={<WaterpoloPage />} />
          <Route path="/departments/rowing" element={<RowingPage />} />
          <Route path="/departments/sailing" element={<SailingPage />} />

          {/* Services */}
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/free-swim" element={<FreeSwimPage />} />
          <Route path="/services/groups" element={<GroupsPage />} />
          <Route path="/services/adult-swim" element={<AdultSwimPage />} />
          <Route path="/services/paid" element={<PaidGroupsPage />} />
          <Route path="/services/pass-rules" element={<PassRulesPage />} />

          {/* Parents */}
          <Route path="/parents" element={<ParentsPage />} />
          <Route path="/parents/medical" element={<MedicalPage />} />
          <Route path="/parents/contract" element={<ContractPage />} />
          <Route path="/parents/personal-data" element={<PersonalDataPage />} />
          <Route path="/parents/faq" element={<ParentsFaqPage />} />
          <Route path="/parents/rules" element={<RulesPage />} />

          {/* Articles */}
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/articles/kak-sobrat-rebenka-v-bassein" element={<ArticleSobratRebenka />} />
          <Route path="/articles/kakie-spravki-nuzhny-dlya-basseina" element={<ArticleSpravki />} />
          <Route path="/articles/v-kakoe-vremya-luchshe-plavat" element={<ArticleVremya />} />
          <Route path="/articles/polza-plavaniya-dlya-zdorovya" element={<ArticlePolza />} />
          <Route path="/articles/plavanie-dlya-detey" element={<ArticlePlavanieDetey />} />
          <Route path="/articles/svobodnoe-plavanie" element={<ArticleSvobodnoe />} />
          <Route path="/articles/obuchenie-plavaniyu-vzroslyh" element={<ArticleVzroslye />} />
          <Route path="/articles/sshor-delfin-shkola-plavaniya" element={<ArticleSshor />} />

          {/* Other */}
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/enrollment" element={<EnrollmentPage />} />
          <Route path="/schedule-commercial" element={<CommercialSchedulePage />} />
          <Route path="/longevity" element={<LongevityPage />} />
          <Route path="/labor-protection" element={<LaborProtectionPage />} />
          <Route path="/svo-support" element={<SvoSupportPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/competitions" element={<CompetitionsPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/anti-corruption" element={<AntiCorruptionPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/media" element={<MediaPage />} />
          <Route path="/olympic-reserve" element={<OlympicReservePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Admin panel */}
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/applications" element={<AdminApplicationsPage />} />
          <Route path="/admin/groups" element={<AdminGroupsPage />} />
          <Route path="/admin/groups/:id" element={<AdminGroupDetailPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
