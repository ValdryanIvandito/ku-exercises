import type { Organization } from "./Organizations";

export type AssignmentStatusType = "ongoing" | "completed";

export interface Assignments {
  id: string;
  organizationId: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  availableAt: string;
  dueAt: string;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  organization?: Organization;
}

export interface AssignmentsParam {
  assignmentId: string;
}

export interface GetAssignmentsListParams {
  query?: string;
  organizationId?: string;
  published?: boolean;
  status?: AssignmentStatusType;
  availableAtFrom?: string;
  availableAtTo?: string;
  offset?: number;
  limit?: number;
}

export interface CreateAssignmentParams {
  organizationId: number;
  title: string;
  shortDescription: string;
  longDescription: string;
  availableAt: string;
  dueAt: string;
}

export interface UpdateAssignmentParams extends AssignmentsParam {
  organizationId?: number;
  title?: string;
  shortDescription?: string;
  longDescription?: string;
  availableAt?: string;
  dueAt?: string;
  published?: boolean;
}
