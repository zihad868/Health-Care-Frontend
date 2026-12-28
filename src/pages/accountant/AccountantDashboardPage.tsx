import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { CreditCard, Printer } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable, Column } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { billingService } from '@/services/billing.service';
import { paymentService } from '@/services/payment.service';
import { getApiErrorMessage } from '@/services/api';
import type { Invoice, PaymentMethod } from '@/types';

export function AccountantDashboardPage() {
  const [payInvoice, setPayInvoice] = useState<Invoice | null>(null);
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<PaymentMethod>('CASH');
  const queryClient = useQueryClient();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['invoices'],
    queryFn: () => billingService.getInvoices(),
  });

  const payMutation = useMutation({
    mutationFn: () =>
      paymentService.recordPayment({
        invoiceId: payInvoice!.id,
        amount: Number(amount),
        method,
      }),
    onSuccess: () => {
      toast.success('Payment recorded');
      queryClient.invalidateQueries({ queryKey: ['invoices'] });
      setPayInvoice(null);
      setAmount('');
    },
    onError: (err) => toast.error(getApiErrorMessage(err)),
  });

  const columns: Column<Invoice>[] = [
    { key: 'invoiceNumber', header: 'Invoice #', render: (i) => <span className="font-mono">{i.invoiceNumber}</span> },
    {
      key: 'patient',
      header: 'Patient',
      render: (i) =>
        i.patient ? `${i.patient.firstName} ${i.patient.lastName}` : i.patientId,
    },
    { key: 'total', header: 'Total', render: (i) => `$${i.totalAmount.toFixed(2)}` },
    { key: 'due', header: 'Due', render: (i) => `$${i.dueAmount.toFixed(2)}` },
    { key: 'status', header: 'Status', render: (i) => <StatusBadge status={i.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (i) => (
        <div className="flex gap-2">
          {i.status !== 'PAID' && (
            <Button
              size="sm"
              onClick={() => {
                setPayInvoice(i);
                setAmount(String(i.dueAmount));
              }}
              leftIcon={<CreditCard className="h-3.5 w-3.5" />}
            >
              Record Payment
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={() => window.print()}
            leftIcon={<Printer className="h-3.5 w-3.5" />}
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
        title="Billing & Payments"
        description="Manage invoices, record payments, and print receipts"
      />

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        keyExtractor={(i) => i.id}
      />

      <Modal
        isOpen={Boolean(payInvoice)}
        onClose={() => setPayInvoice(null)}
        title={`Record Payment — ${payInvoice?.invoiceNumber || ''}`}
        size="sm"
      >
        <div className="space-y-4">
          <Input
            label="Amount"
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <Select
            label="Payment Method"
            value={method}
            onChange={(e) => setMethod(e.target.value as PaymentMethod)}
            options={[
              { label: 'Cash', value: 'CASH' },
              { label: 'Card', value: 'CARD' },
              { label: 'Bank Transfer', value: 'BANK_TRANSFER' },
              { label: 'Mobile Banking', value: 'MOBILE_BANKING' },
            ]}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setPayInvoice(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => payMutation.mutate()}
              isLoading={payMutation.isPending}
              disabled={!amount || Number(amount) <= 0}
            >
              Confirm Payment
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

