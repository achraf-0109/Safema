import React from 'react';
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { EmployeeLayout } from '../components/layout/EmployeeLayout';
import { HseLayout } from '../components/layout/HseLayout';
import { EmployeeDashboardPage } from '../pages/employee/EmployeeDashboardPage';
import { LeaguePage } from '../pages/employee/LeaguePage';
import { LearningDetailPage } from '../pages/employee/LearningDetailPage';
import { LearningListPage } from '../pages/employee/LearningListPage';
import { NotificationsPage } from '../pages/employee/NotificationsPage';
import { ProfilePage } from '../pages/employee/ProfilePage';
import { QrScannerPage } from '../pages/employee/QrScannerPage';
import { ReportDetailPage } from '../pages/employee/ReportDetailPage';
import { ReportNewPage } from '../pages/employee/ReportNewPage';
import { ReportsListPage } from '../pages/employee/ReportsListPage';
import { ZonesDirectoryPage } from '../pages/employee/ZonesDirectoryPage';
import { HseActionsPage } from '../pages/hse/HseActionsPage';
import { HseAnalyticsPage } from '../pages/hse/HseAnalyticsPage';
import { HseCampaignsPage } from '../pages/hse/HseCampaignsPage';
import { HseDashboardPage } from '../pages/hse/HseDashboardPage';
import { HseDepartmentsPage } from '../pages/hse/HseDepartmentsPage';
import { HseReportDetailPage } from '../pages/hse/HseReportDetailPage';
import { HseReportsPage } from '../pages/hse/HseReportsPage';
import { HseSignagePage } from '../pages/hse/HseSignagePage';
import { LandingPage } from '../pages/public/LandingPage';
import { LoginPage } from '../pages/public/LoginPage';
import { ZonePublicPage } from '../pages/public/ZonePublicPage';
import { useSafemaStore } from '../stores/useSafemaStore';
import type { UserRole } from '../types';

/**
 * Demo role-based navigation guard (UX routing only, not production security).
 */
const DemoRoleGuard: React.FC<{ requiredRole: UserRole }> = ({ requiredRole }) => {
  const session = useSafemaStore((s) => s.session);
  const location = useLocation();

  if (!session) {
    const redirect = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?redirect=${redirect}`} replace />;
  }

  if (session.role !== requiredRole) {
    return <Navigate to={session.role === 'hse' ? '/hse' : '/app'} replace />;
  }

  return <Outlet />;
};

export const AppRouter: React.FC = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/zones/:id" element={<ZonePublicPage />} />

      {/* Employee Routes */}
      <Route element={<DemoRoleGuard requiredRole="employee" />}>
        <Route path="/app" element={<EmployeeLayout />}>
          <Route index element={<EmployeeDashboardPage />} />
          <Route path="learning" element={<LearningListPage />} />
          <Route path="learning/:id" element={<LearningDetailPage />} />
          <Route path="reports" element={<ReportsListPage />} />
          <Route path="reports/new" element={<ReportNewPage />} />
          <Route path="reports/:id" element={<ReportDetailPage />} />
          <Route path="league" element={<LeaguePage />} />
          <Route path="scan" element={<QrScannerPage />} />
          <Route path="zones" element={<ZonesDirectoryPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>

      {/* HSE Manager Routes */}
      <Route element={<DemoRoleGuard requiredRole="hse" />}>
        <Route path="/hse" element={<HseLayout />}>
          <Route index element={<HseDashboardPage />} />
          <Route path="reports" element={<HseReportsPage />} />
          <Route path="reports/:id" element={<HseReportDetailPage />} />
          <Route path="actions" element={<HseActionsPage />} />
          <Route path="campaigns" element={<HseCampaignsPage />} />
          <Route path="departments" element={<HseDepartmentsPage />} />
          <Route path="signage" element={<HseSignagePage />} />
          <Route path="analytics" element={<HseAnalyticsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
