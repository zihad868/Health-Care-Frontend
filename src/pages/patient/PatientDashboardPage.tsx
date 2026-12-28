import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Calendar, CalendarPlus, FileText, ListOrdered } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { Button } from '@/components/ui/Button';
import { appointmentService } from '@/services/appointment.service';
import { reportService } from '@/services/report.service';
import { useAuthStore } from '@/store/auth.store';

export function PatientDashboardPage() {
  const user = useAuthStore((s) => s.user);

  const { data: appointmentsRes } = useQuery({
    queryKey: ['appointments', 'patient'],
    queryFn: () => appointmentService.getAll({ limit: 5 }),
  });

  const { data: reportsRes } = useQuery({
    queryKey: ['reports', 'patient'],
    queryFn: () => reportService.getAll({ limit: 5 }),
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome, ${user?.firstName || 'Patient'}`}
        description="Manage your appointments, live queue status, and diagnostic reports"
        actions={
          <Link to="/patient/book-appointment">
            <Button leftIcon={<CalendarPlus className="h-4 w-4" />}>
              Book Appointment
            </Button>
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="My Appointments"
          value={appointmentsRes?.data?.length ?? 0}
          icon={<Calendar className="h-5 w-5" />}
        />
        <StatCard
          title="Diagnostic Reports"
          value={reportsRes?.data?.length ?? 0}
          icon={<FileText className="h-5 w-5" />}
        />
        <Link to="/patient/queue" className="block">
          <StatCard
            title="Live Queue"
            value="Track Token"
            icon={<ListOrdered className="h-5 w-5" />}
          />
        </Link>
      </div>
    </div>
  );
}

