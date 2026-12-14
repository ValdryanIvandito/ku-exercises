import { requestFirebaseToken } from "../authentication/firebaseToken";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type { SuccessResponse, Meta } from "@/types/kodingUp/HttpResponse";
import type {
  Courses,
  CourseTotal,
  GetCourseListParams,
  CreateCourseParams,
  CourseParams,
  UpdateCourseParams,
} from "@/types/kodingUp/Courses";

// GET /v1/courses
export const getCourseList = async ({
  query,
  published,
  organizationId,
  offset = 0,
  limit = 5,
}: GetCourseListParams): Promise<SuccessResponse<Courses[], Meta>> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams();
  if (query) params.set("query", query);
  if (published !== undefined) params.set("published", String(published));
  if (organizationId) params.set("organizationId", organizationId);
  params.set("offset", String(offset));
  params.set("limit", String(limit));

  const url = `${hostUrl.v1}/courses?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Courses[], Meta> = await res.json();
  return body;
};

// POST /v1/courses
export const createCourse = async ({
  mentorId,
  thumbnailUrl,
  title,
  description,
  organizationIds,
}: CreateCourseParams): Promise<SuccessResponse<Courses>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      mentorId: mentorId,
      thumbnailUrl: thumbnailUrl,
      title: title,
      description: description,
      organizationIds: organizationIds,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Courses> = await res.json();
  return body;
};

// GET /v1/courses/{courseId}
export const getCourse = async ({
  courseId,
}: CourseParams): Promise<SuccessResponse<Courses>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Courses> = await res.json();
  return body;
};

// PATCH /v1/courses/{courseId}
export const updateCourse = async (
  {
    courseId,
    mentorId,
    thumbnailUrl,
    title,
    description,
    published,
    organizationIds,
  }: UpdateCourseParams,
): Promise<SuccessResponse<Courses>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      mentorId: mentorId,
      thumbnailUrl: thumbnailUrl,
      title: title,
      description: description,
      published: published,
      organizationIds: organizationIds,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Courses> = await res.json();
  return body;
};

// DELETE /v1/courses/{courseId}
export const deleteCourse = async ({
  courseId,
}: CourseParams): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}`;
  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));
};

// GET /v1/courses/{courseId}/count
export const getCourseTotal = async ({
  courseId,
}: CourseParams): Promise<SuccessResponse<CourseTotal>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/count`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<CourseTotal> = await res.json();
  return body;
};
