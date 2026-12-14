import { requestFirebaseToken } from "../authentication/firebaseToken";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type { SuccessResponse, Meta } from "@/types/kodingUp/HttpResponse";
import type {
  ModuleAttachments,
  GetListModuleAttachmentsParams,
  CreateModuleAttachmentParams,
  ModuleAttachmentWithIdParams,
  UpdateModuleAttachmentParams,
} from "@/types/kodingUp/ModuleAttachments";

// GET /v1/courses/{courseId}/sections/{sectionPosition}/modules/{modulePosition}/attachments
export const getModuleAttachmentsList = async ({
  courseId,
  sectionPosition,
  modulePosition,
  offset = 0,
  limit = 5,
}: GetListModuleAttachmentsParams): Promise<
  SuccessResponse<ModuleAttachments[], Meta>
> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams({
    offset: String(offset),
    limit: String(limit),
  });

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}/modules/${modulePosition}/attachments?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<ModuleAttachments[], Meta> = await res.json();
  return body;
};

// POST /v1/courses/{courseId}/sections/{sectionPosition}/modules/{modulePosition}/attachments
export const createModuleAttachment = async ({
  courseId,
  sectionPosition,
  modulePosition,
  googleDriveUrl,
}: CreateModuleAttachmentParams): Promise<
  SuccessResponse<ModuleAttachments>
> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}/modules/${modulePosition}/attachments`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ googleDriveUrl }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<ModuleAttachments> = await res.json();
  return body;
};

// GET /v1/courses/{courseId}/sections/{sectionPosition}/modules/{modulePosition}/attachments/{attachmentId}
export const getModuleAttachment = async ({
  courseId,
  sectionPosition,
  modulePosition,
  attachmentId,
}: ModuleAttachmentWithIdParams): Promise<
  SuccessResponse<ModuleAttachments>
> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}/modules/${modulePosition}/attachments/${attachmentId}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<ModuleAttachments> = await res.json();
  return body;
};

// PATCH /v1/courses/{courseId}/sections/{sectionPosition}/modules/{modulePosition}/attachments/{attachmentId}
export const updateModuleAttachment = async ({
  courseId,
  sectionPosition,
  modulePosition,
  attachmentId,
  googleDriveUrl,
}: UpdateModuleAttachmentParams): Promise<
  SuccessResponse<ModuleAttachments>
> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}/modules/${modulePosition}/attachments/${attachmentId}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ googleDriveUrl }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<ModuleAttachments> = await res.json();
  return body;
};

// DELETE /v1/courses/{courseId}/sections/{sectionPosition}/modules/{modulePosition}/attachments/{attachmentId}
export const deleteModuleAttachment = async ({
  courseId,
  sectionPosition,
  modulePosition,
  attachmentId,
}: ModuleAttachmentWithIdParams): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}/modules/${modulePosition}/attachments/${attachmentId}`;
  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));
};
