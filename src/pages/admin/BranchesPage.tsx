import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Edit2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable, Column } from '@/components/tables/DataTable';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { branchService } from '@/services/branch.service';
import { getApiErrorMessage } from '@/services/api';
import type { Branch } from '@/types';

const branchSchema = z.object({
  name: z.string().min(2, 'Branch name is required'),
  code: z.string().min(2, 'Branch code is required'),
  address: z.string().min(4, 'Address is required'),
  phone: z.string().min(7, 'Phone is required'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
});

type BranchForm = z.infer<typeof branchSchema>;

export function BranchesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Branch | null>(null);
  const queryClient = useQueryClient();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['branches'],
    queryFn: () => branchService.getAll(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BranchForm>({ resolver: zodResolver(branchSchema) });

  const mutation = useMutation({
    mutationFn: (values: BranchForm) =>
      editing
        ? branchService.update(editing.id, values)
        : branchService.create(values),
    onSuccess: () => {
      toast.success(editing ? 'Branch updated' : 'Branch created');
      queryClient.invalidateQueries({ queryKey: ['branches'] });
      setIsModalOpen(false);
      setEditing(null);
      reset();
    },
    onError: (err) => toast.error(getApiErrorMessage(err)),
  });

  const openCreate = () => {
    setEditing(null);
    reset({ name: '', code: '', address: '', phone: '', email: '' });
    setIsModalOpen(true);
  };

  const openEdit = (branch: Branch) => {
    setEditing(branch);
    reset({
      name: branch.name,
      code: branch.code,
      address: branch.address,
      phone: branch.phone,
      email: branch.email || '',
    });
    setIsModalOpen(true);
  };

  const columns: Column<Branch>[] = [
    { key: 'code', header: 'Code', render: (b) => <span className="font-mono">{b.code}</span> },
    { key: 'name', header: 'Branch Name', render: (b) => <span className="font-medium text-slate-900">{b.name}</span> },
    { key: 'phone', header: 'Phone', render: (b) => b.phone },
    { key: 'address', header: 'Address', render: (b) => b.address },
    { key: 'status', header: 'Status', render: (b) => <StatusBadge status={b.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (b) => (
        <Button variant="ghost" size="sm" onClick={() => openEdit(b)} leftIcon={<Edit2 className="h-3.5 w-3.5" />}>
          Edit
        </Button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Branch Management"
        description="Manage diagnostic center branches and locations"
        actions={
          <Button onClick={openCreate} leftIcon={<Plus className="h-4 w-4" />}>
            Add Branch
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        keyExtractor={(b) => b.id}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editing ? 'Edit Branch' : 'Create Branch'}
      >
        <form onSubmit={handleSubmit((v) => mutation.mutate(v))} className="space-y-4">
          <Input label="Branch Name" error={errors.name?.message} {...register('name')} />
          <Input label="Branch Code" error={errors.code?.message} {...register('code')} />
          <Input label="Phone" error={errors.phone?.message} {...register('phone')} />
          <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />
          <Input label="Address" error={errors.address?.message} {...register('address')} />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={mutation.isPending}>
              {editing ? 'Save Changes' : 'Create Branch'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

