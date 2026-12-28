import { useQuery } from '@tanstack/react-query';
import {
  Users,
  Calendar,
  CheckCircle2,
  Clock,
  Stethoscope,
  FlaskConical,
  DollarSign,
  AlertCircle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
} from 'recharts';
import { PageHeader } from '@/components/common/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorState } from '@/components/common/ErrorState';
import { dashboardService } from '@/services/dashboard.service';
import { useAuthStore } from '@/store/auth.store';

export function AdminDashboardPage() {
  const selectedBranchId = useAuthStore((s) => s.selectedBranchId);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['dashboard', 'overview', selectedBranchId],
    queryFn: () => dashboardService.getOverview(selectedBranchId),
  });

  if (isLoading) return <LoadingSpinner text="Loading dashboard metrics..." />;
  if (isError) return <ErrorState onRetry={refetch} />;

  const overview = data?.data;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Dashboard"
        description="System-wide overview of patients, appointments, laboratory, and revenue"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Patients"
          value={overview?.totalPatients ?? 0}
          icon={<Users className="h-5 w-5" />}
        />
        <StatCard
          title="Today's Appointments"
          value={overview?.todaysAppointments ?? 0}
          icon={<Calendar className="h-5 w-5" />}
        />
        <StatCard
          title="Completed Appointments"
          value={overview?.completedAppointments ?? 0}
          icon={<CheckCircle2 className="h-5 w-5" />}
        />
        <StatCard
          title="Pending Appointments"
          value={overview?.pendingAppointments ?? 0}
          icon={<Clock className="h-5 w-5" />}
        />
        <StatCard
          title="Available Doctors"
          value={overview?.availableDoctors ?? 0}
          icon={<Stethoscope className="h-5 w-5" />}
        />
        <StatCard
          title="Pending Lab Tests"
          value={overview?.pendingLabTests ?? 0}
          icon={<FlaskConical className="h-5 w-5" />}
        />
        <StatCard
          title="Total Revenue"
          value={`$${(overview?.totalRevenue ?? 0).toLocaleString()}`}
          icon={<DollarSign className="h-5 w-5" />}
        />
        <StatCard
          title="Outstanding Payments"
          value={`$${(overview?.outstandingPayments ?? 0).toLocaleString()}`}
          icon={<AlertCircle className="h-5 w-5" />}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-base font-semibold text-slate-900">Monthly Revenue</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={overview?.monthlyRevenue || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-base font-semibold text-slate-900">Appointment Trends</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={overview?.appointmentTrends || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

