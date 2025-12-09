export type UserRole = 'Admin' | 'Parent' | 'Driver';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  status: 'Active' | 'Inactive';
  lastLogin?: Date;
  createdAt: Date;
}

export interface AuthUser {
  uid: string;
  email: string;
  name: string;
  role: UserRole;
  lastLogin?: Date;
}
