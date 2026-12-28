import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { CalendarPlus, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '@/components/common/PageHeader';
import { SearchBar } from '@/components/common/SearchBar';
import { Select } from '@/components/ui/Select';
import { DataTable, Column } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Button } from '@/components/ui/Button';
import { ConfirmationDialog } from '@/components/common/ConfirmationDialog';
import { appointmentService } from '@/services/appointment.service';
import { getApiErrorMessage } from '@/services/api';
import type { Appointment } from '@/types';

export function AppointmentsPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [cancelTarget, setCancelTarget] = useState<Appointment | null>(null);
  const queryClient = useQueryClient();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['appointments', search, status, page],
    queryFn: () =>
      appointmentService.getAll({
        search: search || undefined,
        status: status || undefined,
        page,
        limit: 10,
      }),
  });

  const cancelMutation = useMutation({
    mutationFn: (id: string) => appointmentService.cancel(id, 'Cancelled by user'),
    onSuccess: () => {
      toast.success('Appointment cancelled');
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      setCancelTarget(null);
    },
    onError: (err) => toast.error(getApiErrorMessage(err)),
  });

  const columns: Column<Appointment>[] = [
    {
      key: 'patient',
      header: 'Patient',
      render: (a) =>
        a.patient ? `${a.patient.firstName} ${a.patient.lastName}` : a.patientId,
    },
    {
      key: 'doctor',
      header: 'Doctor',
      render: (a) =>
        a.doctor?.user
          ? `Dr. ${a.doctor.user.firstName} ${a.doctor.user.lastName}`
          : a.doctorId,
    },
    {
      key: 'date',
      header: 'Date & Time',
      render: (a) => `${a.appointmentDate?.slice(0, 10)} ${a.startTime}`,
    },
    {
      key: 'status',
      header: 'Status',
      render: (a) => <StatusBadge status={a.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (a) =>
        a.status !== 'CANCELLED' && a.status !== 'COMPLETED' ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCancelTarget(a)}
            leftIcon={<XCircle className="h-4 w-4 text-red-500" />}
          >
            Cancel
          </Button>
        ) : (
          <span className="text-xs text-slate-400">—</span>
        ),
    },
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        title="Appointments"
        description="View and manage scheduled appointments"
        actions={
          <Link to="/appointments/create">
            <Button leftIcon={<CalendarPlus className="h-4 w-4" />}>
              Book Appointment
            </Button>
          </Link>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <SearchBar
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="Search patient..."
        />
        <div className="w-48">
          <Select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            placeholder="All Statuses"
            options={[
              { label: 'Pending', value: 'PENDING' },
              { label: 'Confirmed', value: 'CONFIRMED' },
              { label: 'Checked In', value: 'CHECKED_IN' },
              { label: 'Completed', value: 'COMPLETED' },
              { label: 'Cancelled', value: 'CANCELLED' },
              { label: 'No Show', value: 'NO_SHOW' },
            ]}
          />
        </div>
      </div>

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        page={page}
        totalPages={data?.meta?.totalPages || 1}
        onPageChange={setPage}
        keyExtractor={(a) => a.id}
      />

      <ConfirmationDialog
        isOpen={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        onConfirm={() => cancelTarget && cancelMutation.mutate(cancelTarget.id)}
        title="Cancel Appointment"
        message="Are you sure you want to cancel this appointment? This action cannot be undone."
        confirmText="Yes, Cancel"
        isLoading={cancelMutation.isPending}
      />
    </div>
  );
}

