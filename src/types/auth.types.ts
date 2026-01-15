/**
 * User roles in the BPCL application
 */
export type UserRole =
  | "TPI_Engineer"
  | "Contractor"
  | "BPCL_Engineer"
  | "Patrolman";

/**
 * User entity returned from authentication
 */
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

/**
 * Authentication state
 */
export interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
