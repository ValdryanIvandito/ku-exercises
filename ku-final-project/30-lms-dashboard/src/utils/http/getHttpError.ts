export const getHttpError = (statusCode: number | null | undefined): string => {
  switch (statusCode) {
    case 304:
      return `${statusCode}: Not modified (If-None-Match matched the current ETag)`;
    case 400:
      return `${statusCode}: Validation failed`;
    case 401:
      return `${statusCode}: Missing or invalid bearer token (empty body)`;
    case 403:
      return `${statusCode}: Token valid but user lacks the required role (empty body)`;
    case 404:
      return `${statusCode}: Resource not found (empty body)`;
    case 409:
      return `${statusCode}: 	
Edit conflict — the resource was modified concurrently; retry (empty body)`;
    case 422:
      return `${statusCode}: The liveSessionId names a class that has no recording`;
    case 500:
      return `${statusCode}: Internal server error`;
    default:
      return `${statusCode}: Unknown error`;
  }
};
