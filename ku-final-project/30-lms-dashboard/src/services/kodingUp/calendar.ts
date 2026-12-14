import { requestFirebaseToken } from "../authentication/firebaseToken";
import { hostUrl } from "@/config/host";
import { getHttpError } from "@/utils/getHttpError";

import type { SuccessResponse } from "@/types/kodingUp/HttpResponse";
import type {
  Calendar,
  GetCalendarSubscriptionFeedParam,
} from "@/types/kodingUp/Calendar";

// GET /v1/students/current/calendar-feed
export const getCurrentStudentCalendar = async (): Promise<
  SuccessResponse<Calendar>
> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/students/current/calendar-feed`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Calendar> = await res.json();
  return body;
};

// POST /v1/students/current/calendar-feed/regenerate
export const regenerateCurrentStudentCalendar = async (): Promise<
  SuccessResponse<Calendar>
> => {
  const { idToken } = await requestFirebaseToken();

  const url = `${hostUrl.v1}/students/current/calendar-feed/regenerate`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) throw new Error(getHttpError(res.status));

  const body: SuccessResponse<Calendar> = await res.json();
  return body;
};

// GET /v1/calendar-feeds/{token}/kodingup.ics
export const getCalendarSubscriptionFeed = async ({
  token,
}: GetCalendarSubscriptionFeedParam): Promise<string> => {
  const url = `${hostUrl.v1}/calendar-feeds/${token}/kodingup.ics`;
  const res = await fetch(url);

  if (!res.ok) throw new Error(getHttpError(res.status));

  return res.text();
};
