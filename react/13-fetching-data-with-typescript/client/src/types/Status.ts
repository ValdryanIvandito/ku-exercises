export const StatusEnum = {
  ALL: 0,
  ACTIVE: 1,
  COMPLETED: 2,
} as const;

export type Status = (typeof StatusEnum)[keyof typeof StatusEnum];
