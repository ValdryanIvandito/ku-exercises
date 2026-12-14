import { requestFirebaseToken } from "../authentication/firebaseToken";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type {
  SuccessResponse,
  Meta,
  MetaLink,
} from "@/types/kodingUp/HttpResponse";
import type { Students } from "@/types/kodingUp/Students";
import type {
  StudentInvitation,
  StudentInvitationLink,
  StudentInvitationParam,
  StudentInvitationVerified,
  GetStudentInvitationsListParams,
  CreateStudentInvitationParams,
  AcceptStudentInvitationParams,
} from "@/types/kodingUp/StudentInvitations";

// GET /v1/student-invitations
export const getStudentInvitationsList = async ({
  query,
  organizationId,
  status,
  offset = 0,
  limit = 5,
}: GetStudentInvitationsListParams): Promise<
  SuccessResponse<StudentInvitation[], Meta>
> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams();
  if (query) params.set("query", query);
  if (organizationId) params.set("organizationId", organizationId);
  if (status) params.set("status", status);
  params.set("offset", String(offset));
  params.set("limit", String(limit));

  const url = `${hostUrl.v1}/student-invitations?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<StudentInvitation[], Meta> = await res.json();
  return body;
};

// POST /v1/student-invitations
export const createStudentInvitation = async ({
  organizationId,
  email,
}: CreateStudentInvitationParams): Promise<
  SuccessResponse<StudentInvitation, MetaLink>
> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/student-invitations`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      organizationId,
      email,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<StudentInvitation, MetaLink> = await res.json();
  return body;
};

// GET /v1/student-invitations/{invitationId}
export const getStudentInvitation = async ({
  invitationId,
}: StudentInvitationParam): Promise<SuccessResponse<StudentInvitation>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/student-invitations/${invitationId}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<StudentInvitation> = await res.json();
  return body;
};

// GET /v1/student-invitations/{invitationId}/regenerate
export const regenerateStudentInvitationLink = async ({
  invitationId,
}: StudentInvitationParam): Promise<SuccessResponse<StudentInvitationLink>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/student-invitations/${invitationId}/regenerate`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<StudentInvitationLink> = await res.json();
  return body;
};

// POST /v1/student-invitations/{invitationId}/revoke
export const revokeStudentInvitation = async ({
  invitationId,
}: StudentInvitationParam): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/student-invitations/${invitationId}/revoke`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));
};

// POST /v1/student-invitations/{invitationId}/accept
export const acceptStudentInvitation = async ({
  invitationId,
  email,
  password,
  firstName,
  lastName,
  gender,
  expires,
  signature,
}: AcceptStudentInvitationParams): Promise<SuccessResponse<Students>> => {
  const url = `${hostUrl.v1}/student-invitations/${invitationId}/accept`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      password,
      firstName,
      lastName,
      gender,
      expires,
      signature,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Students> = await res.json();
  return body;
};

// GET /v1/student-invitations/{invitationId}/verify
export const verifyStudentInvitation = async ({
  invitationId,
}: StudentInvitationParam): Promise<
  SuccessResponse<StudentInvitationVerified>
> => {
  const url = `${hostUrl.v1}/student-invitations/${invitationId}/verify`;
  const res = await fetch(url);

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<StudentInvitationVerified> = await res.json();
  return body;
};
