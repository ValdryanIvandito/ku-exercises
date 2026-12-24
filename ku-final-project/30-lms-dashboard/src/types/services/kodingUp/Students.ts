import type { Organization } from "./Organizations";
import type { LiveSessionAttendanceSummary } from "./LiveSessionAttendances";
import type { LiveSessionSegment } from "./LiveSessions";

export type Gender = "man" | "woman";
export type Sort = "name" | "id" | "attendance" | "";
export type Direction = "asc" | "desc";

export interface Students {
  id: string;
  organizationId: string;
  email: string;
  firstName: string;
  lastName?: string;
  gender: Gender;
  code: string | null;
  createdAt: string;
  updatedAt: string;
  organization?: Organization;
  attendanceSummary?: LiveSessionAttendanceSummary;
}

export interface StudentAttendances {
  liveSessionId: string;
  title: string;
  startAt: string;
  endAt: string;
  segments: LiveSessionSegment[];
  isRequired: boolean;
}

export interface StudentAttendancesMeta {
  total: number;
  summary: {
    presentCount: number;
    requiredCount: number;
    passThreshold: number;
  };
}

export interface UpdateCurrentStudentParams {
  firstName?: string;
  lastName?: string;
  gender?: Gender;
}

export interface GetStudentListParams {
  query?: string;
  sort?: Sort;
  direction?: Direction;
  withAttendanceSummary?: boolean;
  organizationId?: string;
  offset?: number;
  limit?: number;
}

export interface StudentParams {
  studentId: string;
}

export interface UpdateStudentParams extends StudentParams {
  firstName?: string;
  lastName?: string;
  gender?: Gender;
}

export interface GetStudentAttendanceListParams extends StudentParams {
  organizationId?: string;
  offset?: number;
  limit?: number;
}
