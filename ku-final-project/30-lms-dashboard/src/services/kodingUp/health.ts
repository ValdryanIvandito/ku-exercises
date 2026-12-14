import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type { HealthCheckResponse } from "@/types/kodingUp/Health";

export const healthCheck = async (): Promise<HealthCheckResponse> => {
  const url = `${hostUrl.v1}/healthcheck`;
  const res = await fetch(url);

  if (!res.ok) throw new Error(getHttpError(res.status));

  const json: HealthCheckResponse = await res.json();
  return json;
};
