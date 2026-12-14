import { requestFirebaseToken } from "../authentication/firebaseToken";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type { SuccessResponse, Meta } from "@/types/kodingUp/HttpResponse";
import type {
  CourseSection,
  CourseSectionTotal,
  GetCourseSectionListParams,
  CreateCourseSectionParams,
  CourseSectionParams,
  UpdateCourseSectionParams,
  MoveCourseSectionParams,
} from "@/types/kodingUp/CourseSections";

// GET /v1/courses/{courseId}/sections
export const getCourseSectionList = async ({
  courseId,
  offset = 0,
  limit = 5,
}: GetCourseSectionListParams): Promise<
  SuccessResponse<CourseSection[], Meta>
> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams({
    offset: String(offset),
    limit: String(limit),
  });

  const url = `${hostUrl.v1}/courses/${courseId}/sections?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<CourseSection[], Meta> = await res.json();
  return body;
};

// POST /v1/courses/{courseId}/sections
export const createCourseSection = async ({
  courseId,
  name,
}: CreateCourseSectionParams): Promise<SuccessResponse<CourseSection>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<CourseSection> = await res.json();
  return body;
};

// GET /v1/courses/{courseId}/sections/{sectionPosition}
export const getCourseSection = async ({
  courseId,
  sectionPosition,
}: CourseSectionParams): Promise<SuccessResponse<CourseSection>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<CourseSection> = await res.json();
  return body;
};

// PATCH /v1/courses/{courseId}/sections/{sectionPosition}
export const updateCourseSection = async ({
  courseId,
  sectionPosition,
  name,
}: UpdateCourseSectionParams): Promise<SuccessResponse<CourseSection>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<CourseSection> = await res.json();
  return body;
};

// DELETE /v1/courses/{courseId}/sections/{sectionPosition}
export const deleteCourseSection = async ({
  courseId,
  sectionPosition,
}: CourseSectionParams): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}`;
  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));
};

// GET /v1/courses/{courseId}/sections/{sectionPosition}/count
export const getCourseSectionTotal = async ({
  courseId,
  sectionPosition,
}: CourseSectionParams): Promise<SuccessResponse<CourseSectionTotal>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}/count`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<CourseSectionTotal> = await res.json();
  return body;
};

// POST /v1/courses/{courseId}/sections/{sectionPosition}/move
export const moveCourseSection = async ({
  courseId,
  sectionPosition,
  position,
}: MoveCourseSectionParams): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}/move`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ position }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));
};
