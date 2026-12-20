import type { Organization } from "./Organizations";
import type { Gender } from "./Students";

export type Status = "accepted" | "revoked" | "expired" | "pending";

export interface StudentInvitation {
  id: string;
  adminId: string;
  organizationId: string;
  email: string;
  studentId?: string;
  expiresAt: string;
  acceptedAt?: string;
  revokedAt?: string;
  updatedAt: string;
  createdAt: string;
  organization?: Organization;
}

export interface StudentInvitationLink {
  link: string;
}

export interface StudentInvitationVerified {
  invitationId: string;
  email: string;
}

export interface StudentInvitationParam {
  invitationId: string;
}

export interface GetStudentInvitationsListParams {
  query?: string;
  organizationId?: string;
  status?: Status;
  offset?: number;
  limit?: number;
}

export interface CreateStudentInvitationParams {
  organizationId: number;
  email: string;
}

export interface AcceptStudentInvitationParams extends StudentInvitationParam {
  email: string;
  password: string;
  firstName: string;
  lastName?: string | null;
  gender: Gender;
  expires: number;
  signature: string;
}
