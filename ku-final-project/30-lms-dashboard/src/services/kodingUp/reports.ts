import { requestFirebaseToken } from "../authentication/firebaseToken";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type { SuccessResponse, Meta } from "@/types/kodingUp/HttpResponse";
import type {
  ReportEnglishPlacement,
  ReportParam,
  GetReportsListParams,
  CreateReportParams,
  UpdateReportParams,
} from "@/types/kodingUp/Reports";

// GET /v1/reports
export const getReportsList = async ({
  organizationId,
  studentId,
  type,
  published,
  offset = 0,
  limit = 5,
}: GetReportsListParams): Promise<
  SuccessResponse<ReportEnglishPlacement[], Meta>
> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams();
  if (organizationId) params.set("organizationId", organizationId);
  if (studentId) params.set("studentId", studentId);
  if (type) params.set("type", type);
  if (published !== undefined) params.set("published", String(published));
  params.set("offset", String(offset));
  params.set("limit", String(limit));

  const url = `${hostUrl.v1}/reports?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<ReportEnglishPlacement[], Meta> =
    await res.json();
  return body;
};

// POST /v1/reports
export const createReport = async ({
  type,
  studentId,
  mcqScore,
  writingScore,
}: CreateReportParams): Promise<SuccessResponse<ReportEnglishPlacement>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/reports`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      type,
      studentId,
      mcqScore,
      writingScore,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<ReportEnglishPlacement> = await res.json();
  return body;
};

// GET /v1/reports/{reportId}
export const getReport = async ({
  reportId,
}: ReportParam): Promise<SuccessResponse<ReportEnglishPlacement>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/reports/${reportId}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<ReportEnglishPlacement> = await res.json();
  return body;
};

// PATCH /v1/reports/{reportId}
export const updateReport = async ({
  reportId,
  studentId,
  mcqScore,
  writingScore,
  published,
}: UpdateReportParams): Promise<SuccessResponse<ReportEnglishPlacement>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/reports/${reportId}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      studentId,
      mcqScore,
      writingScore,
      published,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<ReportEnglishPlacement> = await res.json();
  return body;
};

// DELETE /v1/reports/{reportId}
export const deleteReport = async ({
  reportId,
}: ReportParam): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/reports/${reportId}`;
  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));
};
