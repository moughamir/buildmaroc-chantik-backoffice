import { Routes, Route, Navigate } from 'react-router';
import AdminLayout from '@/layouts/AdminLayout';
import { RequireAuth } from '@/auth/RequireAuth';
import LoginPage from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { OrganizationsPage } from '@/pages/OrganizationsPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { UsersPage } from '@/pages/UsersPage';
import { WebhooksPage } from '@/pages/WebhooksPage';
import { AuditPage } from '@/pages/AuditPage';
import { HealthPage } from '@/pages/HealthPage';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<RequireAuth />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/organizations" element={<OrganizationsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/webhooks" element={<WebhooksPage />} />
          <Route path="/audit" element={<AuditPage />} />
          <Route path="/health" element={<HealthPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Route>
    </Routes>
  );
}
