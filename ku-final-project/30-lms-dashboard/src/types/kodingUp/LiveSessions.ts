import type { Organization } from "./Organizations";

export type ProviderType = "zoom";

export type RecordingStatus =
  | "pending"
  | "ready"
  | "downloading"
  | "uploading"
  | "processing"
  | "completed"
  | "failed";

export interface LiveSession {
  id: string;
  organizationId: string;
  title: string;
  description: string;
  provider: ProviderType;
  startAt: string;
  endAt: string;
  createdAt: string;
  updatedAt: string;
  organization?: Organization;
  zoomJoinUrl?: string;
}

export interface LiveSessionRecordingState {
  status: RecordingStatus;
  statusChangedAt: string;
  lastError: string | null;
}

export interface LiveSessionWithRecording {
  id: string;
  title: string;
  description: string;
  startAt: string;
  endAt: string;
  organization: Organization;
  recording: LiveSessionRecordingState;
}

export interface LiveSessionVideoModuleUsage {
  courseId: string;
  courseTitle: string;
  sectionPosition: number;
  sectionName: string;
  modulePosition: number;
  moduleTitle: string;
}

export interface LiveSessionSegment {
  joinedAt: string;
  leftAt: string;
}

export interface LiveSessionParam {
  liveSessionId: string;
}

export interface GetLiveSessionsListParams {
  query?: string;
  organizationId?: string;
  startAtFrom?: string;
  startAtTo?: string;
  offset?: number;
  limit?: number;
}

export interface CreateLiveSessionParams {
  organizationId: number;
  title: string;
  description: string;
  startAt: string;
  endAt: string;
}

export interface UpdateLiveSessionParams extends LiveSessionParam {
  organizationId?: number;
  title?: string;
  description?: string;
  startAt?: string;
  endAt?: string;
}

export interface GetLiveSessionRecordingsListParams {
  query?: string;
  offset?: number;
  limit?: number;
}
