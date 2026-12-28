import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { PublicLayout } from '@/layouts/PublicLayout';
import { AuthenticatedLayout } from '@/layouts/AuthenticatedLayout';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import { RoleBasedRoute } from '@/routes/RoleBasedRoute';
import { useAuthStore } from '@/store/auth.store';
import { authService } from '@/services/auth.service';
import { ROLE_DEFAULT_ROUTES } from '@/constants/navigation';

import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '@/pages/auth/ResetPasswordPage';
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage';
import { BranchesPage } from '@/pages/admin/BranchesPage';
import { ReceptionistDashboardPage } from '@/pages/receptionist/ReceptionistDashboardPage';
import { PatientListPage } from '@/pages/receptionist/PatientListPage';
import { PatientRegisterPage } from '@/pages/receptionist/PatientRegisterPage';
import { DoctorDashboardPage } from '@/pages/doctor/DoctorDashboardPage';
import { AppointmentsPage } from '@/pages/appointments/AppointmentsPage';
import { BookAppointmentPage } from '@/pages/appointments/BookAppointmentPage';
import { QueuePage } from '@/pages/queue/QueuePage';
import { LaboratoryDashboardPage } from '@/pages/laboratory/LaboratoryDashboardPage';
import { ReportsPage } from '@/pages/reports/ReportsPage';
import { AccountantDashboardPage } from '@/pages/accountant/AccountantDashboardPage';
import { PatientDashboardPage } from '@/pages/patient/PatientDashboardPage';
import { NotificationsPage } from '@/pages/NotificationsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ForbiddenPage } from '@/pages/ForbiddenPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 30_000,
    },
  },
});

function AuthBootstrap({ children }: { children: React.ReactNode }) {
  const { setUser, setLoading } = useAuthStore();

  useEffect(() => {
    let mounted = true;
    authService
      .getMe()
      .then((res) => {
        if (mounted && res.data) {
          setUser(res.data);
        }
      })
      .catch(() => {
        if (mounted) setUser(null);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [setUser, setLoading]);

  return <>{children}</>;
}

function RootRedirect() {
  const { user, isAuthenticated, isLoading } = useAuthStore();
  if (isLoading) return null;
  if (!isAuthenticated || !user) return <Navigate to="/login" replace />;
  return <Navigate to={ROLE_DEFAULT_ROUTES[user.role] || '/login'} replace />;
}

export function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AuthBootstrap>
            <Routes>
              <Route path="/" element={<RootRedirect />} />

              <Route element={<PublicLayout />}>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />
              </Route>

              <Route element={<ProtectedRoute />}>
                <Route element={<AuthenticatedLayout />}>
                  {/* Admin */}
                  <Route element={<RoleBasedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']} />}>
                    <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                    <Route path="/admin/branches" element={<BranchesPage />} />
                    <Route path="/admin/users" element={<AdminDashboardPage />} />
                    <Route path="/admin/patients" element={<PatientListPage />} />
                    <Route path="/admin/doctors" element={<AdminDashboardPage />} />
                    <Route path="/admin/audit-logs" element={<AdminDashboardPage />} />
                  </Route>

                  {/* Receptionist */}
                  <Route
                    element={
                      <RoleBasedRoute allowedRoles={['RECEPTIONIST', 'ADMIN', 'SUPER_ADMIN']} />
                    }
                  >
                    <Route path="/receptionist/dashboard" element={<ReceptionistDashboardPage />} />
                    <Route path="/receptionist/patients" element={<PatientListPage />} />
                    <Route path="/receptionist/patients/register" element={<PatientRegisterPage />} />
                    <Route path="/receptionist/queue" element={<QueuePage />} />
                  </Route>

                  {/* Doctor */}
                  <Route element={<RoleBasedRoute allowedRoles={['DOCTOR']} />}>
                    <Route path="/doctor/dashboard" element={<DoctorDashboardPage />} />
                    <Route path="/doctor/appointments" element={<AppointmentsPage />} />
                    <Route path="/doctor/queue" element={<QueuePage />} />
                    <Route path="/doctor/schedule" element={<DoctorDashboardPage />} />
                  </Route>

                  {/* Laboratory */}
                  <Route
                    element={
                      <RoleBasedRoute allowedRoles={['LAB_TECHNICIAN', 'ADMIN', 'SUPER_ADMIN']} />
                    }
                  >
                    <Route path="/laboratory/dashboard" element={<LaboratoryDashboardPage />} />
                    <Route path="/laboratory/orders" element={<LaboratoryDashboardPage />} />
                    <Route path="/laboratory/samples" element={<LaboratoryDashboardPage />} />
                  </Route>

                  {/* Accountant */}
                  <Route
                    element={
                      <RoleBasedRoute
                        allowedRoles={['ACCOUNTANT', 'ADMIN', 'SUPER_ADMIN', 'RECEPTIONIST']}
                      />
                    }
                  >
                    <Route path="/accountant/dashboard" element={<AccountantDashboardPage />} />
                    <Route path="/accountant/invoices" element={<AccountantDashboardPage />} />
                    <Route path="/accountant/payments" element={<AccountantDashboardPage />} />
                    <Route path="/accountant/refunds" element={<AccountantDashboardPage />} />
                  </Route>

                  {/* Patient */}
                  <Route element={<RoleBasedRoute allowedRoles={['PATIENT']} />}>
                    <Route path="/patient/dashboard" element={<PatientDashboardPage />} />
                    <Route path="/patient/appointments" element={<AppointmentsPage />} />
                    <Route path="/patient/book-appointment" element={<BookAppointmentPage />} />
                    <Route path="/patient/queue" element={<QueuePage />} />
                    <Route path="/patient/reports" element={<ReportsPage />} />
                    <Route path="/patient/payments" element={<AccountantDashboardPage />} />
                    <Route path="/patient/profile" element={<PatientDashboardPage />} />
                  </Route>

                  {/* Shared Authenticated Routes */}
                  <Route path="/appointments" element={<AppointmentsPage />} />
                  <Route path="/appointments/create" element={<BookAppointmentPage />} />
                  <Route path="/reports" element={<ReportsPage />} />
                  <Route path="/notifications" element={<NotificationsPage />} />
                </Route>
              </Route>

              <Route path="/403" element={<ForbiddenPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AuthBootstrap>
        </BrowserRouter>
        <Toaster position="top-right" />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;

