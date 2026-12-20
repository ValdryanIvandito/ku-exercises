export interface LiveSessionAttendance {
  id: string;
  studentId: string;
  liveSessionId: string;
  firstJoinedAt: string;
  lastLeftAt: string;
  duration: number;
  createdAt: string;
  updatedAt: string;
}

export interface LiveSessionAttendanceSummary {
  presentCount: number;
  requiredCount: number;
  passThreshold: number;
}

export interface LiveSessionAttendanceParam {
  liveSessionId: string;
}

export interface LiveSessionAttendanceWithIdParams extends LiveSessionAttendanceParam {
  attendanceId: string;
}

export interface GetLiveSessionAttendancesListParams extends LiveSessionAttendanceParam {
  offset?: number;
  limit?: number;
}

export interface CreateLiveSessionAttendanceParams extends LiveSessionAttendanceParam {
  studentId: number;
  firstJoinedAt: string;
  lastLeftAt: string;
  duration: number;
}

export interface UpdateLiveSessionAttendanceParams extends LiveSessionAttendanceWithIdParams {
  studentId?: number;
  firstJoinedAt?: string;
  lastLeftAt?: string;
  duration?: number;
}
 