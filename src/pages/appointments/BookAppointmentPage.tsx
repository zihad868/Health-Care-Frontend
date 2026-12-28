import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { PageHeader } from '@/components/common/PageHeader';
import { Select } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { branchService } from '@/services/branch.service';
import { doctorService } from '@/services/doctor.service';
import { patientService } from '@/services/patient.service';
import { appointmentService } from '@/services/appointment.service';
import { getApiErrorMessage } from '@/services/api';
import { useAuthStore } from '@/store/auth.store';

export function BookAppointmentPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const isPatient = user?.role === 'PATIENT';

  const [patientId, setPatientId] = useState('');
  const [branchId, setBranchId] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [reason, setReason] = useState('');

  const { data: branchesRes } = useQuery({
    queryKey: ['branches'],
    queryFn: () => branchService.getAll(),
  });

  const { data: doctorsRes } = useQuery({
    queryKey: ['doctors', branchId],
    queryFn: () => doctorService.getAll(branchId ? { branchId } : undefined),
  });

  const { data: patientsRes } = useQuery({
    queryKey: ['patients', 'select'],
    queryFn: () => patientService.getAll({ limit: 100 }),
    enabled: !isPatient,
  });

  const { data: slotsRes, isLoading: slotsLoading } = useQuery({
    queryKey: ['available-slots', doctorId, branchId, date],
    queryFn: () => appointmentService.getAvailableSlots({ doctorId, branchId, date }),
    enabled: Boolean(doctorId && branchId && date),
  });

  const bookMutation = useMutation({
    mutationFn: () =>
      appointmentService.create({
        ...(isPatient ? {} : { patientId }),
        branchId,
        doctorId,
        appointmentDate: date,
        startTime: selectedSlot,
        reason,
      }),
    onSuccess: () => {
      toast.success('Appointment booked successfully');
      navigate(isPatient ? '/patient/appointments' : '/appointments');
    },
    onError: (err) => toast.error(getApiErrorMessage(err)),
  });

  const slots = slotsRes?.data || [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) {
      toast.error('Please select an available time slot');
      return;
    }
    bookMutation.mutate();
  };

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader
        title="Book Appointment"
        description="Select branch, doctor, date, and an available time slot"
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        {!isPatient && (
          <Select
            label="Patient"
            required
            placeholder="Select patient"
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            options={
              patientsRes?.data?.map((p) => ({
                label: `${p.firstName} ${p.lastName} (${p.phone})`,
                value: p.id,
              })) || []
            }
          />
        )}

        <Select
          label="Branch"
          required
          placeholder="Select branch"
          value={branchId}
          onChange={(e) => {
            setBranchId(e.target.value);
            setDoctorId('');
            setSelectedSlot('');
          }}
          options={
            branchesRes?.data?.map((b) => ({
              label: b.name,
              value: b.id,
            })) || []
          }
        />

        <Select
          label="Doctor"
          required
          placeholder="Select doctor"
          value={doctorId}
          onChange={(e) => {
            setDoctorId(e.target.value);
            setSelectedSlot('');
          }}
          options={
            doctorsRes?.data?.map((d) => ({
              label: d.user
                ? `Dr. ${d.user.firstName} ${d.user.lastName} (${d.specialization})`
                : d.specialization,
              value: d.id,
            })) || []
          }
        />

        <Input
          label="Appointment Date"
          type="date"
          required
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setSelectedSlot('');
          }}
        />

        {doctorId && branchId && date && (
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Available Time Slots <span className="text-red-500">*</span>
            </label>
            {slotsLoading ? (
              <p className="text-sm text-slate-500">Loading available slots...</p>
            ) : slots.length === 0 ? (
              <p className="text-sm text-amber-600">
                No available slots for the selected date.
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${selectedSlot === slot
                        ? 'border-primary-600 bg-primary-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <Input
          label="Reason for Visit"
          placeholder="Brief description of symptoms or checkup"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button
            type="submit"
            isLoading={bookMutation.isPending}
            disabled={!selectedSlot}
          >
            Confirm Booking
          </Button>
        </div>
      </form>
    </div>
  );
}

