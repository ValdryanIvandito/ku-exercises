import { requestFirebaseToken } from "../authentication/firebaseToken";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type { SuccessResponse, Meta } from "@/types/kodingUp/HttpResponse";
import type {
  AssignmentSubmissions,
  AssignmentSubmissionParam,
  AssignmentSubmissionWithIdParams,
  GetAssignmentSubmissionsListParams,
} from "@/types/kodingUp/AssignmentSubmissions";

// GET /v1/assignments/{assignmentId}/submission
export const getCurrentAssignmentSubmission = async ({
  assignmentId,
}: AssignmentSubmissionParam): Promise<
  SuccessResponse<AssignmentSubmissions>
> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/assignments/${assignmentId}/submission`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<AssignmentSubmissions> = await res.json();
  return body;
};

// GET /v1/assignments/{assignmentId}/submissions
export const getAssignmentSubmissionsList = async ({
  assignmentId,
  offset = 0,
  limit = 5,
}: GetAssignmentSubmissionsListParams): Promise<
  SuccessResponse<AssignmentSubmissions[], Meta>
> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams({
    offset: String(offset),
    limit: String(limit),
  });

  const url = `${hostUrl.v1}/assignments/${assignmentId}/submissions?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<AssignmentSubmissions[], Meta> = await res.json();
  return body;
};

// GET /v1/assignments/{assignmentId}/submissions/{submissionId}
export const getAssignmentSubmission = async ({
  assignmentId,
  submissionId,
}: AssignmentSubmissionWithIdParams): Promise<
  SuccessResponse<AssignmentSubmissions>
> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/assignments/${assignmentId}/submissions/${submissionId}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<AssignmentSubmissions> = await res.json();
  return body;
};

// DELETE /v1/assignments/{assignmentId}/submissions/{submissionId}
export const deleteAssignmentSubmission = async ({
  assignmentId,
  submissionId,
}: AssignmentSubmissionWithIdParams): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/assignments/${assignmentId}/submissions/${submissionId}`;
  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));
};
