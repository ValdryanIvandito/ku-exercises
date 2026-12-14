import { requestFirebaseToken } from "../authentication/firebaseToken";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type { SuccessResponse, Meta } from "@/types/kodingUp/HttpResponse";
import type {
  Organization,
  OrganizationParams,
  GetOrganizationListParams,
  CreateOrganizationParams,
  UpdateOrganizationParams,
} from "@/types/kodingUp/Organizations";

// GET /v1/organizations
export const getOrganizationList = async ({
  query,
  offset = 0,
  limit = 5,
}: GetOrganizationListParams): Promise<
  SuccessResponse<Organization[], Meta>
> => {
  const { idToken } = await requestFirebaseToken();

  const params = new URLSearchParams();
  if (query) params.set("query", query);
  params.set("offset", String(offset));
  params.set("limit", String(limit));

  const url = `${hostUrl.v1}/organizations?${params}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Organization[], Meta> = await res.json();
  return body;
};

// POST /v1/organizations
export const createOrganization = async ({
  name,
}: CreateOrganizationParams): Promise<SuccessResponse<Organization>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/organizations`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Organization> = await res.json();
  return body;
};

// GET /v1/organizations/{organizationId}
export const getOrganization = async ({
  organizationId,
}: OrganizationParams): Promise<SuccessResponse<Organization>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/organizations/${organizationId}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Organization> = await res.json();
  return body;
};

// PATCH /v1/organizations/{organizationId}
export const updateOrganization = async ({
  organizationId,
  name,
}: UpdateOrganizationParams): Promise<SuccessResponse<Organization>> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/organizations/${organizationId}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Organization> = await res.json();
  return body;
};

// DELETE /v1/organizations/{organizationId}
export const deleteOrganization = async ({
  organizationId,
}: OrganizationParams): Promise<void> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/organizations/${organizationId}`;
  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));
};
