export type TaskObject = {
  id: number;
  name: string;
  isActive: boolean;
  createdAt: number;
  updatedAt: number | null;
};

export type NewTaskObject = {
  id: number;
  name: string;
  isActive: boolean;
};

export type EditedTaskObject = {
  id: number;
  name?: string;
  isActive?: boolean;
};
