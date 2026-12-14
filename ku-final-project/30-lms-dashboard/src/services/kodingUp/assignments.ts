import { requestFirebaseToken } from "../authentication/firebaseToken";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type { SuccessResponse, Meta } from "@/types/kodingUp/HttpResponse";
import type {
  Assignments,
  AssignmentsParam,
  GetAssignmentsListParams,
  CreateAssignmentParams,
  UpdateAssignmentParams,
} from "@/types/kodingUp/Assignments";

// GET /v1/assignments
export const getAssignmentsList = async ({
  query,
  organizationId,
  published,
  status,
  availableAtFrom,
  availableAtTo,
  offset = 0,
  limit = 5,
}: GetAssignmentsListParams): Promise<SuccessResponse<Assignments[], Meta>> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams();
  if (query) params.set("query", query);
  if (organizationId) params.set("organizationId", organizationId);
  if (published !== undefined) params.set("published", String(published));
  if (status) params.set("status", status);
  if (availableAtFrom) params.set("availableAtFrom", availableAtFrom);
  if (availableAtTo) params.set("availableAtTo", availableAtTo);
  params.set("offset", String(offset));
  params.set("limit", String(limit));

  const url = `${hostUrl.v1}/assignments?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Assignments[], Meta> = await res.json();
  return body;
};

// POST /v1/assignments
export const createAssignment = async ({
  organizationId,
  title,
  shortDescription,
  longDescription,
  availableAt,
  dueAt,
}: CreateAssignmentParams): Promise<SuccessResponse<Assignments>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/assignments`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      organizationId,
      title,
      shortDescription,
      longDescription,
      availableAt,
      dueAt,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Assignments> = await res.json();
  return body;
};

// GET /v1/assignments/{assignmentId}
export const getAssignment = async ({
  assignmentId,
}: AssignmentsParam): Promise<SuccessResponse<Assignments>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/assignments/${assignmentId}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Assignments> = await res.json();
  return body;
};

// PATCH /v1/assignments/{assignmentId}
export const updateAssignment = async ({
  assignmentId,
  organizationId,
  title,
  shortDescription,
  longDescription,
  availableAt,
  dueAt,
  published,
}: UpdateAssignmentParams): Promise<SuccessResponse<Assignments>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/assignments/${assignmentId}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      organizationId,
      title,
      shortDescription,
      longDescription,
      availableAt,
      dueAt,
      published,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Assignments> = await res.json();
  return body;
};

// DELETE /v1/assignments/{assignmentId}
export const deleteAssignment = async ({
  assignmentId,
}: AssignmentsParam): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/assignments/${assignmentId}`;
  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));
};
