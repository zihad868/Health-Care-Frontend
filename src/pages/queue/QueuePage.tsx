import { useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { BellRing, CheckCircle, Play, SkipForward } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '@/components/common/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { DataTable, Column } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Button } from '@/components/ui/Button';
import { queueService } from '@/services/queue.service';
import { getApiErrorMessage } from '@/services/api';
import { useAuthStore } from '@/store/auth.store';
import { useSocket } from '@/hooks/useSocket';
import type { QueueItem } from '@/types';

export function QueuePage() {
  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();
  const socketRef = useSocket('queue');

  const isPatient = user?.role === 'PATIENT';

  const myQueueQuery = useQuery({
    queryKey: ['queue', 'my-status'],
    queryFn: () => queueService.getMyQueueStatus(),
    enabled: isPatient,
  });

  const staffQueueQuery = useQuery({
    queryKey: ['queue', 'list'],
    queryFn: () => queueService.getQueue(),
    enabled: !isPatient,
  });

  const { isLoading, isError, refetch } = isPatient ? myQueueQuery : staffQueueQuery;

  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    const handleQueueUpdate = () => {
      queryClient.invalidateQueries({ queryKey: ['queue'] });
    };

    socket.on('queue:updated', handleQueueUpdate);
    socket.on('connect', handleQueueUpdate);

    return () => {
      socket.off('queue:updated', handleQueueUpdate);
      socket.off('connect', handleQueueUpdate);
    };
  }, [socketRef, queryClient]);

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      queueService.updateStatus(id, status),
    onSuccess: () => {
      toast.success('Queue updated');
      queryClient.invalidateQueries({ queryKey: ['queue'] });
    },
    onError: (err) => toast.error(getApiErrorMessage(err)),
  });

  if (isPatient) {
    const myQueue = myQueueQuery.data?.data ?? null;
    return (
      <div className="mx-auto max-w-xl space-y-6">
        <PageHeader
          title="Live Queue Status"
          description="Real-time updates for your consultation token"
        />
        {myQueue ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-medium uppercase tracking-wider text-slate-500">
              Your Token
            </p>
            <p className="mt-2 text-5xl font-extrabold text-primary-600">
              #{String(myQueue.tokenNumber).padStart(2, '0')}
            </p>
            <div className="mt-4 flex justify-center">
              <StatusBadge status={myQueue.status} />
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Estimated Waiting Time:{' '}
              <span className="font-semibold text-slate-900">
                {myQueue.estimatedWaitMinutes ?? 15} Minutes
              </span>
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            You are not currently in an active queue.
          </div>
        )}
      </div>
    );
  }

  const queueItems = staffQueueQuery.data?.data ?? [];
  const waitingCount = queueItems.filter((q) => q.status === 'WAITING').length;
  const serving = queueItems.find((q) => q.status === 'IN_CONSULTATION' || q.status === 'CALLED');

  const columns: Column<QueueItem>[] = [
    {
      key: 'token',
      header: 'Token',
      render: (q) => (
        <span className="font-bold text-primary-600">
          #{String(q.tokenNumber).padStart(2, '0')}
        </span>
      ),
    },
    {
      key: 'patient',
      header: 'Patient',
      render: (q) =>
        q.patient ? `${q.patient.firstName} ${q.patient.lastName}` : q.patientId,
    },
    { key: 'status', header: 'Status', render: (q) => <StatusBadge status={q.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (q) => (
        <div className="flex flex-wrap gap-2">
          {q.status === 'WAITING' && (
            <>
              <Button
                size="sm"
                onClick={() => statusMutation.mutate({ id: q.id, status: 'CALLED' })}
                leftIcon={<BellRing className="h-3.5 w-3.5" />}
              >
                Call
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => statusMutation.mutate({ id: q.id, status: 'SKIPPED' })}
                leftIcon={<SkipForward className="h-3.5 w-3.5" />}
              >
                Skip
              </Button>
            </>
          )}
          {q.status === 'CALLED' && (
            <Button
              size="sm"
              onClick={() => statusMutation.mutate({ id: q.id, status: 'IN_CONSULTATION' })}
              leftIcon={<Play className="h-3.5 w-3.5" />}
            >
              Start
            </Button>
          )}
          {q.status === 'IN_CONSULTATION' && (
            <Button
              size="sm"
              variant="success"
              onClick={() => statusMutation.mutate({ id: q.id, status: 'COMPLETED' })}
              leftIcon={<CheckCircle className="h-3.5 w-3.5" />}
            >
              Complete
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Real-Time Queue Management"
        description="Live patient queue synchronized across reception, doctors, and patients"
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Currently Serving"
          value={serving ? `#${String(serving.tokenNumber).padStart(2, '0')}` : '—'}
          icon={<BellRing className="h-5 w-5" />}
        />
        <StatCard
          title="Total Waiting"
          value={waitingCount}
          icon={<Play className="h-5 w-5" />}
        />
        <StatCard
          title="Total Tokens Today"
          value={queueItems.length}
          icon={<CheckCircle className="h-5 w-5" />}
        />
      </div>

      <DataTable
        columns={columns}
        data={queueItems}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        keyExtractor={(q) => q.id}
      />
    </div>
  );
}

