import type { OrganizationCourses } from "./Organizations";
import type { Mentors } from "./Mentors";

export interface Courses {
  id: string;
  mentorId: string;
  thumbnailUrl: string;
  title: string;
  description: string;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  mentor?: Mentors;
  organizationCourses?: OrganizationCourses[];
  organizationIds?: string[];
}

export interface CourseTotal {
  id: string;
  title: string;
  totalModules: number;
  totalDuration: number;
}

export interface GetCourseListParams {
  query?: string;
  published?: boolean;
  organizationId?: string;
  offset?: number;
  limit?: number;
}

export interface CourseParams {
  courseId: string;
}

export interface UpdateCourseParams extends CourseParams {
  mentorId?: number;
  thumbnailUrl?: string;
  title?: string;
  description?: string;
  published?: boolean;
  organizationIds?: number[];
}

export interface CreateCourseParams {
  mentorId: number;
  thumbnailUrl: string;
  title: string;
  description: string;
  organizationIds: number[];
}
