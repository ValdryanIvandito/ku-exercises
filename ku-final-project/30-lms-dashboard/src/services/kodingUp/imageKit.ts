import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/http/getHttpError";

import type { SuccessResponse } from "@/types/services/kodingUp/HttpResponse";
import type { ImageKit } from "@/types/services/kodingUp/ImageKit";

// GET /v1/imagekit/signature
export const getImageKitSignature = async (): Promise<
  SuccessResponse<ImageKit>
> => {
  const url = `${hostUrl.v1}/imagekit/signature`;
  const res = await fetch(url);

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<ImageKit> = await res.json();
  return body;
};
