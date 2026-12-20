export interface SuccessResponse<D, M = Meta> {
  data: D;
  meta?: M;
}

export interface Meta {
  total: number;
}

export interface MetaLink {
  link: string;
}
