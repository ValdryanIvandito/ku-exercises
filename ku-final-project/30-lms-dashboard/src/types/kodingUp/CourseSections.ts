export interface CourseSection {
  courseId: string;
  name: string;
  position: number;
  createdAt: string;
  updatedAt: string;
}

export interface CourseSectionTotal {
  id: string;
  courseId: string;
  name: string;
  position: number;
  totalModules: number;
  totalDuration: number;
}

export interface GetCourseSectionListParams {
  courseId: string;
  offset?: number;
  limit?: number;
}

export interface CreateCourseSectionParams {
  courseId: string;
  name: string;
}

export interface CourseSectionParams {
  courseId: string;
  sectionPosition: number;
}

export interface UpdateCourseSectionParams extends CourseSectionParams {
  name: string;
}

export interface MoveCourseSectionParams extends CourseSectionParams {
  position: number;
}
