import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { UserPlus } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { SearchBar } from '@/components/common/SearchBar';
import { DataTable, Column } from '@/components/tables/DataTable';
import { Button } from '@/components/ui/Button';
import { patientService } from '@/services/patient.service';
import type { Patient } from '@/types';

export function PatientListPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['patients', search, page],
    queryFn: () => patientService.getAll({ search: search || undefined, page, limit: 10 }),
  });

  const columns: Column<Patient>[] = [
    {
      key: 'name',
      header: 'Patient Name',
      render: (p) => (
        <span className="font-medium text-slate-900">
          {p.firstName} {p.lastName}
        </span>
      ),
    },
    { key: 'gender', header: 'Gender', render: (p) => p.gender },
    { key: 'phone', header: 'Phone', render: (p) => p.phone },
    { key: 'email', header: 'Email', render: (p) => p.email || '—' },
    { key: 'bloodGroup', header: 'Blood Group', render: (p) => p.bloodGroup || '—' },
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        title="Patients"
        description="Search and manage registered patients"
        actions={
          <Link to="/receptionist/patients/register">
            <Button leftIcon={<UserPlus className="h-4 w-4" />}>Register Patient</Button>
          </Link>
        }
      />

      <SearchBar
        value={search}
        onChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        placeholder="Search by name or phone..."
      />

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        page={page}
        totalPages={data?.meta?.totalPages || 1}
        onPageChange={setPage}
        keyExtractor={(p) => p.id}
      />
    </div>
  );
}

