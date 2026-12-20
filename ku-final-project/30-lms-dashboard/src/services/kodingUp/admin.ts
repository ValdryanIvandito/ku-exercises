import { getTokenId } from "../firebaseAuth/getTokenId";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/http/getHttpError";

import type { SuccessResponse } from "@/types/services/kodingUp/HttpResponse";
import type {
  Admin,
  UpdateCurrentAdminBody,
} from "@/types/services/kodingUp/Admin";

// GET /v1/admins/current
export const getCurrentAdmin = async (): Promise<SuccessResponse<Admin>> => {
  const idToken = await getTokenId();

  const url = `${hostUrl.v1}/admins/current`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Admin> = await res.json();
  return body;
};

// PATCH /v1/admins/current
export const updateCurrentAdmin = async ({
  firstName,
  lastName,
}: UpdateCurrentAdminBody): Promise<SuccessResponse<Admin>> => {
  // const idToken = await getTokenId();
  const idToken = await getTokenId();

  const url = `${hostUrl.v1}/admins/current`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      firstName,
      lastName,
    }),
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Admin> = await res.json();
  return body;
};
