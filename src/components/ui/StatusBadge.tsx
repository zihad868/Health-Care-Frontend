import { cn } from '@/utils/cn';

const statusStyles: Record<string, string> = {
  ACTIVE: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  APPROVED: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  COMPLETED: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  PAID: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  DELIVERED: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  CONFIRMED: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  CHECKED_IN: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
  IN_CONSULTATION: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
  PROCESSING: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  CALLED: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  PENDING: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  WAITING: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  PARTIAL: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  PENDING_APPROVAL: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  CREATED: 'bg-slate-100 text-slate-700 ring-slate-600/20',
  DRAFT: 'bg-slate-100 text-slate-700 ring-slate-600/20',
  INACTIVE: 'bg-slate-100 text-slate-600 ring-slate-500/20',
  SKIPPED: 'bg-slate-100 text-slate-600 ring-slate-500/20',
  CANCELLED: 'bg-red-50 text-red-700 ring-red-600/20',
  REJECTED: 'bg-red-50 text-red-700 ring-red-600/20',
  NO_SHOW: 'bg-red-50 text-red-700 ring-red-600/20',
  UNPAID: 'bg-red-50 text-red-700 ring-red-600/20',
  SUSPENDED: 'bg-red-50 text-red-700 ring-red-600/20',
  REFUNDED: 'bg-purple-50 text-purple-700 ring-purple-600/20',
};

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const normalized = status?.toUpperCase() || 'UNKNOWN';
  const style = statusStyles[normalized] || 'bg-slate-100 text-slate-700 ring-slate-500/20';

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
        style,
        className
      )}
    >
      {normalized.replace(/_/g, ' ')}
    </span>
  );
}

