import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { CalendarPlus, ListOrdered, UserPlus, Users } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { Button } from '@/components/ui/Button';
import { appointmentService } from '@/services/appointment.service';
import { queueService } from '@/services/queue.service';

export function ReceptionistDashboardPage() {
  const { data: appointmentsRes } = useQuery({
    queryKey: ['appointments', 'today'],
    queryFn: () => appointmentService.getAll({ limit: 10 }),
  });

  const { data: queueRes } = useQuery({
    queryKey: ['queue', 'overview'],
    queryFn: () => queueService.getQueue(),
  });

  const waitingCount =
    queueRes?.data?.filter((q) => q.status === 'WAITING').length ?? 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Receptionist Desk"
        description="Manage patient registrations, appointments, and live queue"
        actions={
          <div className="flex gap-2">
            <Link to="/receptionist/patients/register">
              <Button variant="outline" leftIcon={<UserPlus className="h-4 w-4" />}>
                Register Patient
              </Button>
            </Link>
            <Link to="/appointments/create">
              <Button leftIcon={<CalendarPlus className="h-4 w-4" />}>
                Book Appointment
              </Button>
            </Link>
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Recent Appointments"
          value={appointmentsRes?.data?.length ?? 0}
          icon={<Users className="h-5 w-5" />}
        />
        <StatCard
          title="Patients in Queue"
          value={waitingCount}
          icon={<ListOrdered className="h-5 w-5" />}
        />
        <StatCard
          title="Active Queue Tokens"
          value={queueRes?.data?.length ?? 0}
          icon={<ListOrdered className="h-5 w-5" />}
        />
      </div>
    </div>
  );
}

