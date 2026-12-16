/**
 * Provider-agnostic authentication & role-based access control (RBAC) interface.
 */

import type { UserProfile, UserRole } from "@/types";

export interface AuthSession {
  userId: string;
  email: string;
  role: UserRole;
  profile: UserProfile | null;
}

export interface AuthGuard {
  getCurrentSession(): Promise<AuthSession | null>;
  requireCustomer(): Promise<AuthSession>;
  requireAdmin(): Promise<AuthSession>;
}
