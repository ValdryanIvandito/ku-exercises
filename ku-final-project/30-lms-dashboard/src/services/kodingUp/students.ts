import { requestFirebaseToken } from "../authentication/firebaseToken";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type { SuccessResponse, Meta } from "@/types/kodingUp/HttpResponse";
import type {
  Students,
  StudentAttendances,
  StudentAttendancesMeta,
  UpdateCurrentStudentParams,
  GetStudentListParams,
  StudentParams,
  UpdateStudentParams,
  GetStudentAttendanceListParams,
} from "@/types/kodingUp/Students";

// GET /v1/students/current
export const getCurrentStudent = async (): Promise<
  SuccessResponse<Students>
> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/students/current`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Students> = await res.json();
  return body;
};

// PATCH /v1/students/current
export const updateCurrentStudent = async ({
  firstName,
  lastName,
  gender,
}: UpdateCurrentStudentParams): Promise<SuccessResponse<Students>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/students/current`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      firstName,
      lastName,
      gender,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Students> = await res.json();
  return body;
};

// GET /v1/students
export const getStudentsList = async ({
  query,
  sort,
  direction,
  withAttendanceSummary,
  organizationId,
  offset = 0,
  limit = 5,
}: GetStudentListParams): Promise<SuccessResponse<Students[], Meta>> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams();
  if (query) params.set("query", query);
  if (sort) params.set("sort", sort);
  if (direction) params.set("direction", direction);
  if (withAttendanceSummary !== undefined)
    params.set("withAttendanceSummary", String(withAttendanceSummary));
  if (organizationId) params.set("organizationId", organizationId);
  params.set("offset", String(offset));
  params.set("limit", String(limit));

  const url = `${hostUrl.v1}/students?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Students[], Meta> = await res.json();
  return body;
};

// GET /v1/students/{studentId}
export const getStudent = async ({
  studentId,
}: StudentParams): Promise<SuccessResponse<Students>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/students/${studentId}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Students> = await res.json();
  return body;
};

// PATCH /v1/students/{studentId}
export const updateStudent = async ({
  studentId,
  firstName,
  lastName,
  gender,
}: UpdateStudentParams): Promise<SuccessResponse<Students>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/students/${studentId}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ firstName, lastName, gender }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Students> = await res.json();
  return body;
};

// DELETE /v1/students/{studentId}
export const deleteStudent = async ({
  studentId,
}: StudentParams): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/students/${studentId}`;
  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));
};

// GET /v1/students/{studentId}/attendances
export const getStudentAttendanceList = async ({
  studentId,
  organizationId,
  offset = 0,
  limit = 5,
}: GetStudentAttendanceListParams): Promise<
  SuccessResponse<StudentAttendances[], StudentAttendancesMeta>
> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams();
  if (organizationId) params.set("organizationId", organizationId);
  params.set("offset", String(offset));
  params.set("limit", String(limit));

  const url = `${hostUrl.v1}/students/${studentId}/attendances?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<StudentAttendances[], StudentAttendancesMeta> =
    await res.json();
  return body;
};
