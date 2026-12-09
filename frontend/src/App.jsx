import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import DashboardPage from './pages/DashboardPage';
import EmployeesListPage from './pages/EmployeesListPage';
import EmployeeDetailPage from './pages/EmployeeDetailPage';
import EmployeeCreatePage from './pages/EmployeeCreatePage';
import RightToWorkPage from './pages/RightToWorkPage';
import DocumentsPage from './pages/DocumentsPage';
import ChangeOfCircumstancesPage from './pages/ChangeOfCircumstancesPage';
import RosterPage from './pages/RosterPage';
import AttendancePage from './pages/AttendancePage';
import ImportPage from './pages/ImportPage';
import HolidayPage from './pages/HolidayPage';
import AbsencePage from './pages/AbsencePage';
import AlertsPage from './pages/AlertsPage';
import ReportsPage from './pages/ReportsPage';
import RoleManagementPage from './pages/RoleManagementPage';
import AuditLogPage from './pages/AuditLogPage';
import CompaniesPage from './pages/CompaniesPage';
import UsersPage from './pages/UsersPage';
import ChangePasswordPage from './pages/ChangePasswordPage';
import HomePage from './marketing/pages/HomePage';
import FeaturesPage from './marketing/pages/FeaturesPage';
import PricingPage from './marketing/pages/PricingPage';
import AboutPage from './marketing/pages/AboutPage';
import ContactPage from './marketing/pages/ContactPage';
import PrivacyPage from './marketing/pages/PrivacyPage';
import TermsPage from './marketing/pages/TermsPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/features" element={<FeaturesPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/employees" element={<EmployeesListPage />} />
        <Route path="/employees/new" element={<EmployeeCreatePage />} />
        <Route path="/employees/:id" element={<EmployeeDetailPage />} />
        <Route path="/right-to-work" element={<RightToWorkPage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/change-of-circumstances" element={<ChangeOfCircumstancesPage />} />
        <Route path="/roster" element={<RosterPage />} />
        <Route path="/attendance" element={<AttendancePage />} />
        <Route path="/import" element={<ImportPage />} />
        <Route path="/holiday" element={<HolidayPage />} />
        <Route path="/absence" element={<AbsencePage />} />
        <Route path="/alerts" element={<AlertsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/roles" element={<RoleManagementPage />} />
        <Route path="/audit-log" element={<AuditLogPage />} />
        <Route path="/companies" element={<CompaniesPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/change-password" element={<ChangePasswordPage />} />
      </Route>
    </Routes>
  );
}
