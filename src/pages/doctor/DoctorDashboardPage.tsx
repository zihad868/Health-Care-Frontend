import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Calendar, CheckCircle2, Clock, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '@/components/common/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { DataTable, Column } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Button } from '@/components/ui/Button';
import { appointmentService } from '@/services/appointment.service';
import { getApiErrorMessage } from '@/services/api';
import type { Appointment } from '@/types';

export function DoctorDashboardPage() {
  const queryClient = useQueryClient();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['appointments', 'doctor'],
    queryFn: () => appointmentService.getAll({ limit: 20 }),
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      appointmentService.updateStatus(id, status),
    onSuccess: () => {
      toast.success('Appointment status updated');
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
    onError: (err) => toast.error(getApiErrorMessage(err)),
  });

  const appointments = data?.data || [];
  const completedCount = appointments.filter((a) => a.status === 'COMPLETED').length;
  const waitingCount = appointments.filter(
    (a) => a.status === 'CHECKED_IN' || a.status === 'CONFIRMED'
  ).length;

  const columns: Column<Appointment>[] = [
    {
      key: 'patient',
      header: 'Patient',
      render: (a) =>
        a.patient ? `${a.patient.firstName} ${a.patient.lastName}` : a.patientId,
    },
    { key: 'time', header: 'Time', render: (a) => a.startTime },
    { key: 'status', header: 'Status', render: (a) => <StatusBadge status={a.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (a) => (
        <div className="flex gap-2">
          {a.status === 'CHECKED_IN' && (
            <Button
              size="sm"
              variant="success"
              onClick={() => statusMutation.mutate({ id: a.id, status: 'COMPLETED' })}
            >
              Complete
            </Button>
          )}
          {(a.status === 'CONFIRMED' || a.status === 'PENDING') && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => statusMutation.mutate({ id: a.id, status: 'NO_SHOW' })}
            >
              No Show
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Doctor Dashboard"
        description="Manage your consultations, queue, and diagnostic reports"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Today's Appointments"
          value={appointments.length}
          icon={<Calendar className="h-5 w-5" />}
        />
        <StatCard
          title="Waiting Patients"
          value={waitingCount}
          icon={<Clock className="h-5 w-5" />}
        />
        <StatCard
          title="Completed Consultations"
          value={completedCount}
          icon={<CheckCircle2 className="h-5 w-5" />}
        />
        <StatCard
          title="Pending Report Reviews"
          value={0}
          icon={<FileText className="h-5 w-5" />}
        />
      </div>

      <DataTable
        columns={columns}
        data={appointments}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        keyExtractor={(a) => a.id}
      />
    </div>
  );
}

