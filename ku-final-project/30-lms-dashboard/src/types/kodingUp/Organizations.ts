export interface Organization {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrganizationParams {
  organizationId: string;
}

export interface GetOrganizationListParams {
  query?: string;
  offset?: number;
  limit?: number;
}

export interface CreateOrganizationParams {
  name: string;
}

export interface UpdateOrganizationParams extends OrganizationParams {
  name: string;
}

export interface OrganizationCourses {
  id: string;
  courseId: string;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  organization?: Organization;
}
