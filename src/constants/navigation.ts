import type { UserRole } from '@/types';

export interface NavItem {
  label: string;
  path: string;
  icon: string;
}

export const ROLE_DEFAULT_ROUTES: Record<UserRole, string> = {
  SUPER_ADMIN: '/admin/dashboard',
  ADMIN: '/admin/dashboard',
  RECEPTIONIST: '/receptionist/dashboard',
  DOCTOR: '/doctor/dashboard',
  LAB_TECHNICIAN: '/laboratory/dashboard',
  ACCOUNTANT: '/accountant/dashboard',
  PATIENT: '/patient/dashboard',
};

export const ROLE_NAVIGATION: Record<UserRole, NavItem[]> = {
  SUPER_ADMIN: [
    { label: 'Dashboard', path: '/admin/dashboard', icon: 'LayoutDashboard' },
    { label: 'Branches', path: '/admin/branches', icon: 'Building2' },
    { label: 'Users', path: '/admin/users', icon: 'Users' },
    { label: 'Patients', path: '/admin/patients', icon: 'UserCheck' },
    { label: 'Doctors', path: '/admin/doctors', icon: 'Stethoscope' },
    { label: 'Appointments', path: '/appointments', icon: 'Calendar' },
    { label: 'Laboratory', path: '/laboratory/dashboard', icon: 'FlaskConical' },
    { label: 'Reports', path: '/reports', icon: 'FileText' },
    { label: 'Billing', path: '/accountant/dashboard', icon: 'Receipt' },
    { label: 'Audit Logs', path: '/admin/audit-logs', icon: 'ShieldCheck' },
    { label: 'Notifications', path: '/notifications', icon: 'Bell' },
  ],
  ADMIN: [
    { label: 'Dashboard', path: '/admin/dashboard', icon: 'LayoutDashboard' },
    { label: 'Branches', path: '/admin/branches', icon: 'Building2' },
    { label: 'Users', path: '/admin/users', icon: 'Users' },
    { label: 'Patients', path: '/admin/patients', icon: 'UserCheck' },
    { label: 'Doctors', path: '/admin/doctors', icon: 'Stethoscope' },
    { label: 'Appointments', path: '/appointments', icon: 'Calendar' },
    { label: 'Laboratory', path: '/laboratory/dashboard', icon: 'FlaskConical' },
    { label: 'Reports', path: '/reports', icon: 'FileText' },
    { label: 'Billing', path: '/accountant/dashboard', icon: 'Receipt' },
    { label: 'Audit Logs', path: '/admin/audit-logs', icon: 'ShieldCheck' },
    { label: 'Notifications', path: '/notifications', icon: 'Bell' },
  ],
  RECEPTIONIST: [
    { label: 'Dashboard', path: '/receptionist/dashboard', icon: 'LayoutDashboard' },
    { label: 'Patient Registration', path: '/receptionist/patients/register', icon: 'UserPlus' },
    { label: 'Patient List', path: '/receptionist/patients', icon: 'Users' },
    { label: 'Book Appointment', path: '/appointments/create', icon: 'CalendarPlus' },
    { label: 'Appointments', path: '/appointments', icon: 'Calendar' },
    { label: 'Queue Management', path: '/receptionist/queue', icon: 'ListOrdered' },
    { label: 'Billing', path: '/accountant/dashboard', icon: 'Receipt' },
    { label: 'Notifications', path: '/notifications', icon: 'Bell' },
  ],
  DOCTOR: [
    { label: 'Dashboard', path: '/doctor/dashboard', icon: 'LayoutDashboard' },
    { label: 'My Appointments', path: '/doctor/appointments', icon: 'Calendar' },
    { label: "Today's Queue", path: '/doctor/queue', icon: 'ListOrdered' },
    { label: 'Schedule', path: '/doctor/schedule', icon: 'Clock' },
    { label: 'Diagnostic Reports', path: '/reports', icon: 'FileText' },
    { label: 'Notifications', path: '/notifications', icon: 'Bell' },
  ],
  LAB_TECHNICIAN: [
    { label: 'Dashboard', path: '/laboratory/dashboard', icon: 'LayoutDashboard' },
    { label: 'Test Orders', path: '/laboratory/orders', icon: 'FlaskConical' },
    { label: 'Sample Collection', path: '/laboratory/samples', icon: 'TestTube2' },
    { label: 'Reports', path: '/reports', icon: 'FileText' },
    { label: 'Notifications', path: '/notifications', icon: 'Bell' },
  ],
  ACCOUNTANT: [
    { label: 'Dashboard', path: '/accountant/dashboard', icon: 'LayoutDashboard' },
    { label: 'Invoices', path: '/accountant/invoices', icon: 'Receipt' },
    { label: 'Payments', path: '/accountant/payments', icon: 'CreditCard' },
    { label: 'Refunds', path: '/accountant/refunds', icon: 'RotateCcw' },
    { label: 'Notifications', path: '/notifications', icon: 'Bell' },
  ],
  PATIENT: [
    { label: 'Dashboard', path: '/patient/dashboard', icon: 'LayoutDashboard' },
    { label: 'Book Appointment', path: '/patient/book-appointment', icon: 'CalendarPlus' },
    { label: 'My Appointments', path: '/patient/appointments', icon: 'Calendar' },
    { label: 'Live Queue', path: '/patient/queue', icon: 'ListOrdered' },
    { label: 'My Reports', path: '/patient/reports', icon: 'FileText' },
    { label: 'Payments & Invoices', path: '/patient/payments', icon: 'CreditCard' },
    { label: 'Profile', path: '/patient/profile', icon: 'User' },
  ],
};

