import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { CheckCircle2, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable, Column } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Button } from '@/components/ui/Button';
import { reportService } from '@/services/report.service';
import { getApiErrorMessage } from '@/services/api';
import { useAuthStore } from '@/store/auth.store';
import type { DiagnosticReport } from '@/types';

export function ReportsPage() {
  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();
  const canApprove =
    user?.role === 'DOCTOR' || user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['reports'],
    queryFn: () => reportService.getAll(),
  });

  const approveMutation = useMutation({
    mutationFn: (id: string) => reportService.approve(id),
    onSuccess: () => {
      toast.success('Report approved');
      queryClient.invalidateQueries({ queryKey: ['reports'] });
    },
    onError: (err) => toast.error(getApiErrorMessage(err)),
  });

  const columns: Column<DiagnosticReport>[] = [
    {
      key: 'reportNumber',
      header: 'Report #',
      render: (r) => <span className="font-mono">{r.reportNumber || r.id.slice(0, 8)}</span>,
    },
    {
      key: 'patient',
      header: 'Patient',
      render: (r) =>
        r.patient ? `${r.patient.firstName} ${r.patient.lastName}` : r.patientId,
    },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (r) => (
        <div className="flex gap-2">
          {canApprove && r.status === 'PENDING_APPROVAL' && (
            <Button
              size="sm"
              variant="success"
              onClick={() => approveMutation.mutate(r.id)}
              leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
            >
              Approve
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={() => window.print()}
            leftIcon={<FileText className="h-3.5 w-3.5" />}
          >
            Print
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Diagnostic Reports"
        description="View, review, and approve diagnostic test reports"
      />

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        keyExtractor={(r) => r.id}
      />
    </div>
  );
}

