import { Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ScrollProvider } from '@/lib/scroll';
import { SeoHead } from '@/components/SeoHead';
import { InitialLoader } from '@/components/InitialLoader';
import { SiteNav } from '@/components/SiteNav';
import { SiteFooter } from '@/components/SiteFooter';
import { HomePage } from '@/pages/HomePage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { ProjectCaseStudyPage } from '@/pages/ProjectCaseStudyPage';
import { PackagesHubPage } from '@/pages/PackagesHubPage';
import { PackageDetailPage } from '@/pages/PackageDetailPage';
import { FreelancePage } from '@/pages/FreelancePage';
import { ContactPage } from '@/pages/ContactPage';

export function AppRoutes() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProvider>
        <SeoHead />
        <InitialLoader />
        <div className="flex min-h-screen flex-col bg-[#090A0D] text-[#E6E8EE]">
          <SiteNav />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/contentverse-dms" element={<ProjectCaseStudyPage slug="contentverse-dms" />} />
              <Route path="/projects/cvinsight" element={<ProjectCaseStudyPage slug="cvinsight" />} />
              <Route path="/projects/xpert-etl" element={<ProjectCaseStudyPage slug="xpert-etl" />} />
              <Route
                path="/projects/wms-kubota-escorts-tpi"
                element={<ProjectCaseStudyPage slug="wms-kubota-escorts-tpi" />}
              />
              <Route path="/projects/precot-sfda" element={<ProjectCaseStudyPage slug="precot-sfda" />} />
              <Route path="/projects/dealer-portal-pro" element={<ProjectCaseStudyPage slug="dealer-portal-pro" />} />
              <Route path="/projects/barcode-qr-erp" element={<ProjectCaseStudyPage slug="barcode-qr-erp" />} />
              {/* Backward-compatible route aliases */}
              <Route path="/projects/contentverse-etl" element={<ProjectCaseStudyPage slug="contentverse-dms" />} />
              <Route
                path="/projects/kubota-erp-mobile"
                element={<ProjectCaseStudyPage slug="wms-kubota-escorts-tpi" />}
              />
              <Route path="/packages" element={<PackagesHubPage />} />
              <Route path="/packages/atum-ui" element={<PackageDetailPage slug="atum-ui" />} />
              <Route path="/packages/atum-icons" element={<PackageDetailPage slug="atum-icons" />} />
              <Route
                path="/packages/atum-localization"
                element={<PackageDetailPage slug="atum-localization" />}
              />
              <Route path="/freelance" element={<FreelancePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <SiteFooter />
        </div>
      </ScrollProvider>
    </MotionConfig>
  );
}
