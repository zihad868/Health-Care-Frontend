import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { FlaskConical, TestTube2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable, Column } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { laboratoryService } from '@/services/laboratory.service';
import { getApiErrorMessage } from '@/services/api';
import type { LabTestOrder } from '@/types';

export function LaboratoryDashboardPage() {
  const [selectedOrder, setSelectedOrder] = useState<LabTestOrder | null>(null);
  const [sampleId, setSampleId] = useState('');
  const [resultOrder, setResultOrder] = useState<LabTestOrder | null>(null);
  const [notes, setNotes] = useState('');
  const queryClient = useQueryClient();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['laboratory', 'orders'],
    queryFn: () => laboratoryService.getOrders(),
  });

  const collectMutation = useMutation({
    mutationFn: () =>
      laboratoryService.collectSample(selectedOrder!.id, sampleId),
    onSuccess: () => {
      toast.success('Sample collected');
      queryClient.invalidateQueries({ queryKey: ['laboratory'] });
      setSelectedOrder(null);
      setSampleId('');
    },
    onError: (err) => toast.error(getApiErrorMessage(err)),
  });

  const resultMutation = useMutation({
    mutationFn: () =>
      laboratoryService.submitResults(resultOrder!.id, {
        resultData: { summary: notes },
        notes,
        isDraft: false,
      }),
    onSuccess: () => {
      toast.success('Test results submitted for review');
      queryClient.invalidateQueries({ queryKey: ['laboratory'] });
      setResultOrder(null);
      setNotes('');
    },
    onError: (err) => toast.error(getApiErrorMessage(err)),
  });

  const columns: Column<LabTestOrder>[] = [
    { key: 'testName', header: 'Test Name', render: (o) => <span className="font-medium text-slate-900">{o.testName}</span> },
    {
      key: 'patient',
      header: 'Patient',
      render: (o) =>
        o.patient ? `${o.patient.firstName} ${o.patient.lastName}` : o.patientId,
    },
    { key: 'status', header: 'Status', render: (o) => <StatusBadge status={o.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (o) => (
        <div className="flex gap-2">
          {o.status === 'CREATED' && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => setSelectedOrder(o)}
              leftIcon={<TestTube2 className="h-3.5 w-3.5" />}
            >
              Collect Sample
            </Button>
          )}
          {(o.status === 'SAMPLE_COLLECTED' || o.status === 'PROCESSING') && (
            <Button
              size="sm"
              onClick={() => setResultOrder(o)}
              leftIcon={<FlaskConical className="h-3.5 w-3.5" />}
            >
              Enter Results
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Laboratory Management"
        description="Manage test orders, sample collection, and result entry"
      />

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        keyExtractor={(o) => o.id}
      />

      <Modal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title="Register Sample Collection"
        size="sm"
      >
        <div className="space-y-4">
          <Input
            label="Sample ID / Barcode"
            placeholder="SMP-2026-001"
            value={sampleId}
            onChange={(e) => setSampleId(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setSelectedOrder(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => collectMutation.mutate()}
              isLoading={collectMutation.isPending}
              disabled={!sampleId}
            >
              Confirm Collection
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={Boolean(resultOrder)}
        onClose={() => setResultOrder(null)}
        title="Enter Test Results"
      >
        <div className="space-y-4">
          <Input
            label="Findings / Result Summary"
            placeholder="Enter test observations and values"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setResultOrder(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => resultMutation.mutate()}
              isLoading={resultMutation.isPending}
              disabled={!notes}
            >
              Submit for Review
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

