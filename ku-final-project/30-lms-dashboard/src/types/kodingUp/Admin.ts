export interface Admin {
  id: string;
  email: string;
  firstName: string;
  lastName?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateCurrentAdminBody {
  firstName?: string;
  lastName?: string;
}
