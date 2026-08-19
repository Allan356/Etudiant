export type Role = 'ADMIN' | 'STUDENT';

export interface User {
  id: string | number;
  email: string;
  passwordHash: string;
  role: Role;
}

export type AuthenticatedUser = Omit<User, 'passwordHash'>;
