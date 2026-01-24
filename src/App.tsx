import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/hooks/useAuth';
import { MainLayout } from '@/components/layout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { LoginPage } from '@/pages/auth';
import { DashboardPage } from '@/pages/dashboard';
import { InternsPage } from '@/pages/interns';
import { RequestsPage } from '@/pages/requests';
import { DiscussionsPage } from '@/pages/discussions';
import { StipendsPage } from '@/pages/stipends';
import { PayrollPage } from '@/pages/payroll';
import AttendanceCalendar from '@/pages/attendance/AttendanceCalendar';
import AttendanceOverview from '@/pages/attendance/AttendanceOverview';
import { AccountsPage } from '@/pages/accounts';

// Settings page (Admin only)
function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">System configuration and admin settings</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border p-6">
          <h3 className="font-semibold mb-2">User Management</h3>
          <p className="text-sm text-muted-foreground">Manage user accounts and permissions</p>
        </div>
        <div className="rounded-lg border p-6">
          <h3 className="font-semibold mb-2">Audit Logs</h3>
          <p className="text-sm text-muted-foreground">View system activity and changes</p>
        </div>
        <div className="rounded-lg border p-6">
          <h3 className="font-semibold mb-2">System Configuration</h3>
          <p className="text-sm text-muted-foreground">Configure system-wide settings</p>
        </div>
        <div className="rounded-lg border p-6">
          <h3 className="font-semibold mb-2">Backup & Export</h3>
          <p className="text-sm text-muted-foreground">Export data and manage backups</p>
        </div>
      </div>
    </div>
  );
}

// Profile page
function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Profile</h1>
        <p className="text-muted-foreground">View and update your profile information</p>
      </div>
      <div className="rounded-lg border p-6">
        <p className="text-muted-foreground">Profile page - Coming soon</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="profile" element={<ProfilePage />} />

            <Route
              path="interns"
              element={
                <ProtectedRoute allowedRoles={['HR', 'MANAGER', 'ADMIN']}>
                  <InternsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="requests"
              element={
                <ProtectedRoute allowedRoles={['INTERN', 'HR', 'MANAGER', 'ADMIN']}>
                  <RequestsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="discussions"
              element={
                <ProtectedRoute allowedRoles={['INTERN', 'HR', 'MANAGER', 'ADMIN']}>
                  <DiscussionsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="stipends"
              element={
                <ProtectedRoute allowedRoles={['HR', 'ADMIN']}>
                  <StipendsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="payroll"
              element={
                <ProtectedRoute allowedRoles={['INTERN', 'HR', 'FINANCE', 'ADMIN']}>
                  <PayrollPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="attendance"
              element={
                <ProtectedRoute allowedRoles={['INTERN', 'HR', 'MANAGER', 'ADMIN']}>
                  <AttendanceCalendar />
                </ProtectedRoute>
              }
            />

            <Route
              path="attendance/overview"
              element={
                <ProtectedRoute allowedRoles={['HR', 'MANAGER', 'ADMIN']}>
                  <AttendanceOverview />
                </ProtectedRoute>
              }
            />

            <Route
              path="accounts"
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <AccountsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="settings"
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Catch all - redirect to dashboard */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
