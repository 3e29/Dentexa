// components/user-management/types.ts
export interface User {
  id: string;
  firstName: string;
  middlename?: string | null;
  lastName: string;
  email: string;
  role: 'DOCTOR' | 'RECEPTION';
  createdAt?: string;
  // Role-specific fields
  department?: string; // For doctors
  permissions?: number; // For receptionists
  doctorId?: number;
  receptionId?: number;
}

export type UserRole = 'DOCTOR' | 'RECEPTION';