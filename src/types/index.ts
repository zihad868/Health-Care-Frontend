export type UserRole =
  | 'SUPER_ADMIN'
  | 'ADMIN'
  | 'RECEPTIONIST'
  | 'DOCTOR'
  | 'LAB_TECHNICIAN'
  | 'ACCOUNTANT'
  | 'PATIENT';

export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
export type BranchStatus = 'ACTIVE' | 'INACTIVE';
export type Gender = 'MALE' | 'FEMALE' | 'OTHER';
export type DoctorStatus = 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE';

export type AppointmentStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'CHECKED_IN'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'NO_SHOW'
  | 'RESCHEDULED';

export type QueueStatus =
  | 'WAITING'
  | 'CALLED'
  | 'IN_CONSULTATION'
  | 'COMPLETED'
  | 'SKIPPED'
  | 'CANCELLED';

export type TestOrderStatus =
  | 'CREATED'
  | 'SAMPLE_COLLECTED'
  | 'PROCESSING'
  | 'RESULT_ENTERED'
  | 'REVIEW'
  | 'APPROVED'
  | 'DELIVERED'
  | 'CANCELLED';

export type SampleStatus =
  | 'PENDING'
  | 'COLLECTED'
  | 'IN_TRANSIT'
  | 'RECEIVED'
  | 'REJECTED'
  | 'PROCESSED';

export type ReportStatus = 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'DELIVERED';

export type InvoiceStatus = 'UNPAID' | 'PARTIAL' | 'PAID' | 'REFUNDED' | 'CANCELLED';
export type PaymentMethod = 'CASH' | 'CARD' | 'BANK_TRANSFER' | 'MOBILE_BANKING';
export type RefundStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRole;
  status: UserStatus;
  branchId?: string | null;
  branch?: Branch | null;
  createdAt: string;
}

export interface Branch {
  id: string;
  name: string;
  code: string;
  address: string;
  phone: string;
  email?: string;
  status: BranchStatus;
  createdAt: string;
}

export interface Patient {
  id: string;
  patientCode?: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender;
  phone: string;
  email?: string;
  address?: string;
  bloodGroup?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  branchId?: string;
  createdAt: string;
}

export interface Doctor {
  id: string;
  userId: string;
  user?: User;
  specialization: string;
  qualification: string;
  licenseNumber?: string;
  consultationFee: number;
  status: DoctorStatus;
  branchId: string;
  branch?: Branch;
}

export interface Appointment {
  id: string;
  appointmentNumber?: string;
  patientId: string;
  patient?: Patient;
  doctorId: string;
  doctor?: Doctor;
  branchId: string;
  branch?: Branch;
  appointmentDate: string;
  startTime: string;
  endTime?: string;
  status: AppointmentStatus;
  reason?: string;
  notes?: string;
  queueNumber?: number;
  createdAt: string;
}

export interface QueueItem {
  id: string;
  tokenNumber: number;
  appointmentId?: string;
  patientId: string;
  patient?: Patient;
  doctorId: string;
  doctor?: Doctor;
  branchId: string;
  status: QueueStatus;
  estimatedWaitMinutes?: number;
  calledAt?: string;
  startedAt?: string;
  completedAt?: string;
  createdAt: string;
}

export interface LabTestOrder {
  id: string;
  orderNumber?: string;
  patientId: string;
  patient?: Patient;
  doctorId?: string;
  doctor?: Doctor;
  branchId: string;
  testName: string;
  testCode?: string;
  status: TestOrderStatus;
  sampleId?: string;
  sampleStatus?: SampleStatus;
  resultData?: Record<string, unknown>;
  notes?: string;
  assignedToId?: string;
  assignedTo?: User;
  createdAt: string;
}

export interface DiagnosticReport {
  id: string;
  reportNumber?: string;
  testOrderId: string;
  testOrder?: LabTestOrder;
  patientId: string;
  patient?: Patient;
  status: ReportStatus;
  summary?: string;
  findings?: string;
  approvedById?: string;
  approvedAt?: string;
  createdAt: string;
}

export interface InvoiceItem {
  id?: string;
  serviceId?: string;
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice?: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  patientId: string;
  patient?: Patient;
  branchId: string;
  items: InvoiceItem[];
  subtotal: number;
  discount: number;
  tax: number;
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  status: InvoiceStatus;
  createdAt: string;
}

export interface Payment {
  id: string;
  invoiceId: string;
  invoice?: Invoice;
  amount: number;
  method: PaymentMethod;
  transactionRef?: string;
  notes?: string;
  paidAt: string;
}

export interface Refund {
  id: string;
  paymentId: string;
  invoiceId: string;
  amount: number;
  reason: string;
  status: RefundStatus;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  } | null;
}

