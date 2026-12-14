export interface HttpResponse<T> {
  data: T[];
  meta: Record<string, unknown>;
}
