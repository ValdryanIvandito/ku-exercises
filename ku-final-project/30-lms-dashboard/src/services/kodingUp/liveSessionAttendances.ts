import { requestFirebaseToken } from "../authentication/firebaseToken";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type { Meta, SuccessResponse } from "@/types/kodingUp/HttpResponse";
import type {
  LiveSessionAttendance,
  LiveSessionAttendanceWithIdParams,
  GetLiveSessionAttendancesListParams,
  CreateLiveSessionAttendanceParams,
  UpdateLiveSessionAttendanceParams,
} from "@/types/kodingUp/LiveSessionAttendances";

// GET /v1/live-sessions/{liveSessionId}/attendances
export const getLiveSessionAttendancesList = async ({
  liveSessionId,
  offset = 0,
  limit = 5,
}: GetLiveSessionAttendancesListParams): Promise<
  SuccessResponse<LiveSessionAttendance[], Meta>
> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams({
    offset: String(offset),
    limit: String(limit),
  });

  const url = `${hostUrl.v1}/live-sessions/${liveSessionId}/attendances?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<LiveSessionAttendance[], Meta> = await res.json();
  return body;
};

// POST /v1/live-sessions/{liveSessionId}/attendances
export const createLiveSessionAttendance = async ({
  liveSessionId,
  studentId,
  firstJoinedAt,
  lastLeftAt,
  duration,
}: CreateLiveSessionAttendanceParams): Promise<
  SuccessResponse<LiveSessionAttendance>
> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/live-sessions/${liveSessionId}/attendances`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ studentId, firstJoinedAt, lastLeftAt, duration }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<LiveSessionAttendance> = await res.json();
  return body;
};

// GET /v1/live-sessions/{liveSessionId}/attendances/{attendanceId}
export const getLiveSessionAttendance = async ({
  liveSessionId,
  attendanceId,
}: LiveSessionAttendanceWithIdParams): Promise<
  SuccessResponse<LiveSessionAttendance>
> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/live-sessions/${liveSessionId}/attendances/${attendanceId}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<LiveSessionAttendance> = await res.json();
  return body;
};

// PATCH /v1/live-sessions/{liveSessionId}/attendances/{attendanceId}
export const updateLiveSessionAttendance = async ({
  liveSessionId,
  attendanceId,
  studentId,
  firstJoinedAt,
  lastLeftAt,
  duration,
}: UpdateLiveSessionAttendanceParams): Promise<
  SuccessResponse<LiveSessionAttendance>
> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/live-sessions/${liveSessionId}/attendances/${attendanceId}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      studentId,
      firstJoinedAt,
      lastLeftAt,
      duration,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<LiveSessionAttendance> = await res.json();
  return body;
};

// DELETE /v1/live-sessions/{liveSessionId}/attendances/{attendanceId}
export const deleteLiveSessionAttendance = async ({
  liveSessionId,
  attendanceId,
}: LiveSessionAttendanceWithIdParams): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/live-sessions/${liveSessionId}/attendances/${attendanceId}`;
  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));
};
