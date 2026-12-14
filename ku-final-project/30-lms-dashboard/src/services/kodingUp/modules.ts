import { requestFirebaseToken } from "../authentication/firebaseToken";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type { SuccessResponse, Meta } from "@/types/kodingUp/HttpResponse";
import type {
  Modules,
  ModuleParamsWithPosition,
  GetListModulesParams,
  CreateModuleParams,
  UpdateModuleParams,
  MoveModuleParams,
} from "@/types/kodingUp/Modules";

// GET /v1/courses/{courseId}/sections/{sectionPosition}/modules
export const getListModules = async ({
  courseId,
  sectionPosition,
  offset = 0,
  limit = 5,
}: GetListModulesParams): Promise<SuccessResponse<Modules[], Meta>> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams({
    offset: String(offset),
    limit: String(limit),
  });

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}/modules?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Modules[], Meta> = await res.json();
  return body;
};

// POST /v1/courses/{courseId}/sections/{sectionPosition}/modules
export const createModule = async ({
  courseId,
  sectionPosition,
  title,
  description,
  type,
  source,
  assetUrl,
  liveSessionId,
}: CreateModuleParams): Promise<SuccessResponse<Modules>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}/modules`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      description,
      type,
      source,
      assetUrl,
      liveSessionId,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Modules> = await res.json();
  return body;
};

// GET /v1/courses/{courseId}/sections/{sectionPosition}/modules/{modulePosition}
export const getModule = async ({
  courseId,
  sectionPosition,
  modulePosition,
}: ModuleParamsWithPosition): Promise<SuccessResponse<Modules>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}/modules/${modulePosition}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Modules> = await res.json();
  return body;
};

// PATCH /v1/courses/{courseId}/sections/{sectionPosition}/modules/{modulePosition}
export const updateModule = async ({
  courseId,
  sectionPosition,
  modulePosition,
  title,
  description,
  source,
  assetUrl,
  liveSessionId,
}: UpdateModuleParams): Promise<SuccessResponse<Modules>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}/modules/${modulePosition}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      description,
      source,
      assetUrl,
      liveSessionId,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Modules> = await res.json();
  return body;
};

// DELETE /v1/courses/{courseId}/sections/{sectionPosition}/modules/{modulePosition}
export const deleteModule = async ({
  courseId,
  sectionPosition,
  modulePosition,
}: ModuleParamsWithPosition): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}/modules/${modulePosition}`;
  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));
};

// POST /v1/courses/{courseId}/sections/{sectionPosition}/modules/{modulePosition}/move
export const moveModule = async ({
  courseId,
  sectionPosition,
  modulePosition,
  position,
}: MoveModuleParams): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/courses/${courseId}/sections/${sectionPosition}/modules/${modulePosition}/move`;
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
