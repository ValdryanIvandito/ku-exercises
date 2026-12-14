import { requestFirebaseToken } from "../authentication/firebaseToken";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type { Meta, SuccessResponse } from "@/types/kodingUp/HttpResponse";
import type {
  LiveSession,
  LiveSessionWithRecording,
  LiveSessionVideoModuleUsage,
  LiveSessionParam,
  GetLiveSessionsListParams,
  CreateLiveSessionParams,
  UpdateLiveSessionParams,
  GetLiveSessionRecordingsListParams,
  LiveSessionRecordingState,
} from "@/types/kodingUp/LiveSessions";

// GET /v1/live-sessions
export const getLiveSessionsList = async ({
  query,
  organizationId,
  startAtFrom,
  startAtTo,
  offset = 0,
  limit = 5,
}: GetLiveSessionsListParams): Promise<
  SuccessResponse<LiveSession[], Meta>
> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams();
  if (query) params.set("query", query);
  if (organizationId) params.set("organizationId", organizationId);
  if (startAtFrom) params.set("startAtFrom", startAtFrom);
  if (startAtTo) params.set("startAtTo", startAtTo);
  params.set("offset", String(offset));
  params.set("limit", String(limit));

  const url = `${hostUrl.v1}/live-sessions?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<LiveSession[], Meta> = await res.json();
  return body;
};

// POST /v1/live-sessions
export const createLiveSession = async ({
  organizationId,
  title,
  description,
  startAt,
  endAt,
}: CreateLiveSessionParams): Promise<SuccessResponse<LiveSession>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/live-sessions`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      organizationId,
      title,
      description,
      startAt,
      endAt,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<LiveSession> = await res.json();
  return body;
};

// GET /v1/live-sessions/{liveSessionId}
export const getLiveSession = async ({
  liveSessionId,
}: LiveSessionParam): Promise<SuccessResponse<LiveSession>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/live-sessions/${liveSessionId}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<LiveSession> = await res.json();
  return body;
};

// PATCH /v1/live-sessions/{liveSessionId}
export const updateLiveSession = async ({
  liveSessionId,
  organizationId,
  title,
  description,
  startAt,
  endAt,
}: UpdateLiveSessionParams): Promise<SuccessResponse<LiveSession>> => {
  const { idToken } = await requestFirebaseToken();

  const reqUrl = `${hostUrl.v1}/live-sessions/${liveSessionId}`;
  const res = await fetch(reqUrl, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      organizationId,
      title,
      description,
      startAt,
      endAt,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<LiveSession> = await res.json();
  return body;
};

// DELETE /v1/live-sessions/{liveSessionId}
export const deleteLiveSession = async ({
  liveSessionId,
}: LiveSessionParam): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/live-sessions/${liveSessionId}`;
  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));
};

// GET /v1/live-session-recordings
export const getLiveSessionRecordingsList = async ({
  query,
  offset = 0,
  limit = 5,
}: GetLiveSessionRecordingsListParams): Promise<
  SuccessResponse<LiveSessionWithRecording[], Meta>
> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams();
  if (query) params.set("query", query);
  params.set("offset", String(offset));
  params.set("limit", String(limit));

  const url = `${hostUrl.v1}/live-session-recordings?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<LiveSessionWithRecording[], Meta> =
    await res.json();
  return body;
};

// POST /v1/live-sessions/{liveSessionId}/recording/retry
export const retryFailedLiveSessionRecording = async ({
  liveSessionId,
}: LiveSessionParam): Promise<SuccessResponse<LiveSessionRecordingState>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/live-sessions/${liveSessionId}/recording/retry`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<LiveSessionRecordingState> = await res.json();
  return body;
};

// GET /v1/live-sessions/{liveSessionId}/video-modules
export const getLiveSessionVideoModulesList = async ({
  liveSessionId,
}: LiveSessionParam): Promise<
  SuccessResponse<LiveSessionVideoModuleUsage[]>
> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/live-sessions/${liveSessionId}/video-modules`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<LiveSessionVideoModuleUsage[]> = await res.json();
  return body;
};

// POST /v1/live-sessions/{liveSessionId}/register
export const registerLiveSessionForCurrentStudent = async ({
  liveSessionId,
}: LiveSessionParam): Promise<SuccessResponse<LiveSession>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/live-sessions/${liveSessionId}/register`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<LiveSession> = await res.json();
  return body;
};
