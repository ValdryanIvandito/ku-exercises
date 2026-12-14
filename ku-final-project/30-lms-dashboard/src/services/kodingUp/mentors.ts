import { requestFirebaseToken } from "../authentication/firebaseToken";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type { SuccessResponse } from "@/types/kodingUp/HttpResponse";
import type {
  Mentors,
  GetMentorListParams,
  CreateMentorParams,
  MentorParams,
  UpdateMentorParams,
} from "@/types/kodingUp/Mentors";

// GET /v1/mentors
export const getMentorList = async ({
  offset = 0,
  limit = 5,
}: GetMentorListParams): Promise<SuccessResponse<Mentors[]>> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams({
    offset: String(offset),
    limit: String(limit),
  });

  const url = `${hostUrl.v1}/mentors?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Mentors[]> = await res.json();
  return body;
};

// POST /v1/mentors
export const createMentor = async ({
  firstName,
  lastName,
  title,
  companyLogoUrl,
  shortDescription,
  longDescription,
  avatarUrl,
  expertises,
}: CreateMentorParams): Promise<SuccessResponse<Mentors>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/mentors`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      firstName,
      lastName,
      title,
      companyLogoUrl,
      shortDescription,
      longDescription,
      avatarUrl,
      expertises,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Mentors> = await res.json();
  return body;
};

// GET /v1/mentors/{mentorId}
export const getMentor = async ({
  mentorId,
}: MentorParams): Promise<SuccessResponse<Mentors>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/mentors/${mentorId}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Mentors> = await res.json();
  return body;
};

// PATCH /v1/mentors/{mentorId}
export const updateMentor = async ({
  mentorId,
  firstName,
  lastName,
  title,
  companyLogoUrl,
  shortDescription,
  longDescription,
  avatarUrl,
  expertises,
}: UpdateMentorParams): Promise<SuccessResponse<Mentors>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/mentors/${mentorId}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      firstName,
      lastName,
      title,
      companyLogoUrl,
      shortDescription,
      longDescription,
      avatarUrl,
      expertises,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Mentors> = await res.json();
  return body;
};

// DELETE /v1/mentors/{mentorId}
export const deleteMentor = async ({
  mentorId,
}: MentorParams): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/mentors/${mentorId}`;
  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));
};
