import { z } from 'zod';

export const CreatePatientSchema = z.object({
  firstName: z.string().trim().min(1, { message: 'First name is required' }),
  lastName: z.string().trim().min(1, { message: 'Last name is required' }),
  email: z.string().email({ message: 'Invalid email address' }),
  phoneNumber: z
    .string()
    .trim()
    .min(1, { message: 'Phone number is required' })
    .max(15, { message: 'Phone number is too long' }),
  userId: z.string().min(1, { message: 'user ID is required' }),
  dateOfBirth: z.preprocess(
    (val) => (val === '' ? undefined : val),
    z.coerce.date().optional()
  ),
  nationalId: z.string().optional(),
  address: z.string().optional(),
  insuranceNumber: z.string().optional(),
  insuranceProvider: z.string().optional(),
});

export const CreateDoctorSchema = z.object({
  phoneNumber: z
    .string()
    .trim()
    .min(1, { message: 'Phone number is required' })
    .max(15, { message: 'phone number is too long' }),
  specialization: z
    .string()
    .trim()
    .min(1, { message: 'Specialization is required' })
    .max(100, { message: 'this field is too long' }),
  bio: z.string().optional(),
  isAvailable: z.boolean().optional(),
  userId: z.string().min(1, { message: 'user id is required' }),
  departmentId: z.preprocess(
    (v) => (v === '' ? undefined : v),
    z.string().optional()
  ),
});

export const CreateDepartmentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: 'Department name is required' })
    .max(50, { message: 'department name is too long' }),

  description: z
    .string()
    .trim()
    .min(1, { message: 'description is required' })
    .max(250, { message: 'description is too long' }),
});

export const CreateVisitHistorySchema = z.object({
  visitDate: z.preprocess(
    (val) => (val === '' ? undefined : val),
    z.coerce.date().optional()
  ),
  patientId: z.string().trim().cuid({ message: 'invalid patient id' }),
  doctorName: z
    .string()
    .trim()
    .min(1, { message: 'doctor name is required' })
    .max(50, { message: 'doctor name is too long' }),
  diagnosis: z
    .string()
    .trim()
    .max(200, { message: 'diagnosis is too long' })
    .optional(),
  prescription: z
    .string()
    .trim()
    .max(200, { message: 'prescription is too long' })
    .optional(),
  notes: z
    .string()
    .trim()
    .max(200, { message: 'notes are too long' })
    .optional(),
});

export const CreateServiceClinicSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: 'name service is required' })
    .max(100, { message: 'name is too long' }),
  price: z.coerce
    .number({ message: 'price must be a number' })
    .positive({ message: 'price must be greater than 0' })
    .max(99999999.99, { message: 'price is too large' }),
  description: z
    .string()
    .trim()
    .max(250, { message: 'description is too long' })
    .optional(),
  isAvailable: z.boolean().optional(),
});

export const CreateAppointmentSchema = z.object({
  appointmentDate: z.preprocess(
    (val) => (val === '' ? undefined : val),
    z.coerce.date().optional()
  ),
  status: z.enum(['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED']).optional(),
  notes: z
    .string()
    .trim()
    .max(200, { message: 'notes are too long' })
    .optional(),
  patientId: z.string().trim().cuid({ message: 'invalid patient id' }),
  doctorId: z.string().trim().cuid({ message: 'invalid doctor id' }),
  serviceId: z.string().trim().cuid({ message: 'invalid service id' }),
});

// Update Schemas
export const UpdateAppointmentSchema = CreateAppointmentSchema.omit({
  patientId: true,
  doctorId: true,
  serviceId: true,
}).partial();
export const UpdateServiceClinicSchema = CreateServiceClinicSchema.partial();
export const UpdateDepartmentSchema = CreateDepartmentSchema.partial();
export const UpdateDoctorSchema = CreateDoctorSchema.omit({
  userId: true,
}).partial();
export const UpdateVisitHistorySchema = CreateVisitHistorySchema.omit({
  patientId: true,
}).partial();
export const UpdatePatientSchema = CreatePatientSchema.omit({
  userId: true,
}).partial();

// TypeScript types
export type CreatePatientInput = z.infer<typeof CreatePatientSchema>;
export type UpdatePatientInput = z.infer<typeof UpdatePatientSchema>;
export type CreateDoctorInput = z.infer<typeof CreateDoctorSchema>;
export type UpdateDoctorInput = z.infer<typeof UpdateDoctorSchema>;
export type CreateDepartmentInput = z.infer<typeof CreateDepartmentSchema>;
export type UpdateDepartmentInput = z.infer<typeof UpdateDepartmentSchema>;
export type CreateVisitHistoryInput = z.infer<typeof CreateVisitHistorySchema>;
export type UpdateVisitHistoryInput = z.infer<typeof UpdateVisitHistorySchema>;
export type CreateServiceClinicInput = z.infer<
  typeof CreateServiceClinicSchema
>;
export type UpdateServiceClinicInput = z.infer<
  typeof UpdateServiceClinicSchema
>;
export type CreateAppointmentInput = z.infer<typeof CreateAppointmentSchema>;
export type UpdateAppointmentInput = z.infer<typeof UpdateAppointmentSchema>;
